import { randomBytes } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import sharp from "sharp";
import { isSameOrigin, isSignedIn } from "@/lib/admin-auth";
import { UPLOAD_DIR } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 12 * 1024 * 1024;
const MAX_EDGE = 2200;

const refuse = (message: string, status: number) => NextResponse.json({ ok: false, message }, { status });

/**
 * Accepts one photo, and stores a cleaned copy: decoded and re-encoded as
 * JPEG (so only a real image can get through), rotated upright, scaled down
 * to a sensible size and stripped of location and camera data.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return refuse("Request refused.", 403);
  if (!(await isSignedIn())) return refuse("Your session has ended. Sign in again.", 401);

  let file: FormDataEntryValue | null;
  try {
    file = (await request.formData()).get("file");
  } catch {
    return refuse("The upload could not be read.", 400);
  }
  if (!(file instanceof File)) return refuse("Choose a photo to upload.", 400);
  if (file.size > MAX_BYTES) return refuse("That photo is larger than 12 MB. Choose a smaller one.", 413);

  let output: Buffer;
  try {
    output = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 60_000_000 })
      .rotate()
      .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true })
      .flatten({ background: "#ffffff" })
      .jpeg({ quality: 84, mozjpeg: true })
      .toBuffer();
  } catch {
    return refuse("That file is not a photo this site can use. Upload a JPEG, PNG or WebP.", 415);
  }

  const name = `${Date.now().toString(36)}-${randomBytes(5).toString("hex")}.jpg`;
  try {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOAD_DIR, name), output);
  } catch (failure) {
    console.error("[admin] Could not store an upload:", failure);
    return refuse("The server could not store the photo.", 500);
  }

  return NextResponse.json({ ok: true, src: `/media/${name}` });
}
