import { NextResponse } from "next/server";
import { checkAndSave, sectionBySlug } from "@/admin/save";
import { isSameOrigin, isSignedIn } from "@/lib/admin-auth";
import { resetSection } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 2_000_000;

interface Context {
  params: Promise<{ section: string }>;
}

async function guard(request: Request, context: Context) {
  if (!isSameOrigin(request)) return { error: NextResponse.json({ ok: false, problems: ["Request refused."] }, { status: 403 }) };
  if (!(await isSignedIn())) {
    return { error: NextResponse.json({ ok: false, problems: ["Your session has ended. Sign in again."] }, { status: 401 }) };
  }
  const section = sectionBySlug((await context.params).section);
  if (!section) return { error: NextResponse.json({ ok: false, problems: ["Unknown section."] }, { status: 404 }) };
  return { section };
}

/** Save a section. */
export async function PUT(request: Request, context: Context) {
  const { section, error } = await guard(request, context);
  if (error) return error;

  const body = await request.text();
  if (body.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, problems: ["That is too much content to save in one go."] }, { status: 413 });
  }

  let input: unknown;
  try {
    input = JSON.parse(body);
  } catch {
    return NextResponse.json({ ok: false, problems: ["The content could not be read."] }, { status: 400 });
  }

  try {
    const result = checkAndSave(section.key, input);
    return NextResponse.json(result, { status: result.ok ? 200 : 422 });
  } catch (failure) {
    console.error("[admin] Saving failed:", failure);
    return NextResponse.json(
      { ok: false, problems: ["The server could not write the content. Nothing was changed."] },
      { status: 500 },
    );
  }
}

/** Reset a section to its original content. */
export async function DELETE(request: Request, context: Context) {
  const { section, error } = await guard(request, context);
  if (error) return error;
  try {
    resetSection(section.key);
    return NextResponse.json({ ok: true });
  } catch (failure) {
    console.error("[admin] Reset failed:", failure);
    return NextResponse.json({ ok: false, problems: ["The server could not reset the section."] }, { status: 500 });
  }
}
