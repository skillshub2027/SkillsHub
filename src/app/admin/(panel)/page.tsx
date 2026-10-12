import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { specs } from "@/admin/specs";
import { sectionList } from "@/content/sections";
import { requireAdmin } from "@/lib/admin-auth";
import { isCustomised } from "@/lib/store";

export const metadata = { title: "Overview" };

export default async function AdminHome() {
  await requireAdmin();
  return (
    <div className="pt-8 md:pt-12">
      <h1 className="font-display text-[2rem] font-semibold tracking-[-0.025em]">Edit the website</h1>
      <p className="mt-2 max-w-[60ch] text-charcoal">
        Choose a section. Each one holds all the text, lists and photos for that part of the site. Changes appear on the
        website as soon as you save.
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sectionList.map((section, index) => {
          const edited = isCustomised(section.key);
          return (
            <li key={section.key}>
              <Link
                href={`/admin/${section.slug}`}
                className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-[var(--shadow-card)] transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-azure/40 hover:shadow-[var(--shadow-lift)]"
              >
                <span className="flex items-start justify-between">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-sky font-display text-[1.125rem] font-semibold text-azure-dark">
                    {index + 1}
                  </span>
                  <ArrowUpRight aria-hidden className="size-5 text-mute transition-[color,rotate] duration-300 group-hover:rotate-45 group-hover:text-azure-deep" />
                </span>
                <span className="mt-5 font-display text-[1.375rem] font-semibold tracking-[-0.02em]">{section.label}</span>
                <span className="mt-1.5 text-[0.875rem] text-charcoal">{specs[section.key].map((panel) => panel.label).join(", ")}</span>
                <span className="mt-auto pt-5">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-[0.75rem] font-semibold ${edited ? "bg-ok/10 text-ok" : "bg-chalk-deep text-mute"}`}>
                    {edited ? "Edited" : "Original content"}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 rounded-3xl border border-line bg-white p-6 text-[0.9375rem] text-charcoal">
        <h2 className="font-display text-[1.125rem] font-semibold text-ink">Good to know</h2>
        <ul className="mt-3 list-disc space-y-2 ps-5">
          <li>Nothing changes on the site until you press <strong>Save changes</strong> in a section.</li>
          <li>To replace a photo, open the field and choose <strong>Replace photo</strong>, then save.</li>
          <li>Entries marked <strong>Sample</strong> show a “Demo” label on the site. Untick “This is sample content” once they are real.</li>
          <li>Each section has a <strong>Reset</strong> option at the bottom that restores its original content.</li>
        </ul>
      </div>
    </div>
  );
}
