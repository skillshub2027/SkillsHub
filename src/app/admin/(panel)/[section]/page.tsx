import { notFound } from "next/navigation";
import { currentRefs, sectionBySlug } from "@/admin/save";
import { SectionEditor } from "@/admin/SectionEditor";
import { requireAdmin } from "@/lib/admin-auth";
import { getSection, isCustomised } from "@/lib/store";

interface PageProps {
  params: Promise<{ section: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  return { title: sectionBySlug((await params).section)?.label ?? "Section" };
}

export default async function AdminSectionPage({ params }: PageProps) {
  await requireAdmin();
  const section = sectionBySlug((await params).section);
  if (!section) notFound();

  return (
    <SectionEditor
      // A fresh editor per section, so one section's unsaved state never leaks into another.
      key={section.key}
      sectionKey={section.key}
      slug={section.slug}
      label={section.label}
      path={section.path}
      initial={getSection(section.key)}
      refs={currentRefs()}
      customised={isCustomised(section.key)}
    />
  );
}
