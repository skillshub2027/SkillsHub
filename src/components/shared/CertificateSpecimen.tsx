import Image from "next/image";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

interface CertificateSpecimenProps {
  /** Program printed on the specimen. */
  programTitle?: string;
  className?: string;
}

/**
 * A specimen of the completion certificate, drawn from `site.certificate`.
 * It is a picture for sighted visitors; the facts it shows are also given in
 * the surrounding text, so it is hidden from assistive technology.
 */
export function CertificateSpecimen({ programTitle = "Program title", className }: CertificateSpecimenProps) {
  const { certificate } = site;
  return (
    <div
      aria-hidden
      className={cn(
        "@container relative aspect-[1.414/1] w-full select-none overflow-hidden bg-white shadow-[0_30px_60px_-30px_rgba(69,69,69,0.45)]",
        className,
      )}
    >
      {/* The shield, enlarged and faint, as a watermark. */}
      <Image
        src="/brand/mark.png"
        alt=""
        width={696}
        height={800}
        sizes="300px"
        className="absolute -end-[8%] top-1/2 h-[120%] w-auto -translate-y-1/2 opacity-[0.05]"
      />
      <div className="absolute inset-[3.2cqw] border border-ink/25" />
      <div className="absolute inset-x-[3.2cqw] top-[3.2cqw] h-[1.1cqw] bg-azure" />

      <div className="relative flex h-full flex-col px-[8cqw] pb-[6cqw] pt-[8.5cqw] text-ink">
        <div className="flex items-start justify-between gap-[4cqw]">
          <Image src="/brand/logo-horizontal.png" alt="" width={1080} height={300} sizes="220px" className="h-[7.5cqw] w-auto" />
          <span className="rounded-full border border-dashed border-ink/50 px-[1.4cqw] py-[0.4cqw] text-[1.9cqw] font-semibold text-charcoal">
            Specimen
          </span>
        </div>

        <p className="font-display mt-[6cqw] text-[5.4cqw] font-semibold leading-none tracking-[-0.025em]">
          {certificate.title}
        </p>
        <p className="mt-[3.2cqw] text-[2.1cqw] text-mute">Awarded to</p>
        <p className="mt-[0.8cqw] border-b border-ink/30 pb-[1cqw] text-[3.4cqw] font-medium leading-tight">Learner name</p>
        <p className="mt-[2.2cqw] text-[2.1cqw] text-mute">for completing</p>
        <p className="font-display mt-[0.6cqw] text-[2.9cqw] font-semibold leading-tight text-azure-deep">{programTitle}</p>
        <p className="mt-[2cqw] max-w-[62cqw] text-[1.75cqw] leading-snug text-charcoal">{certificate.statement}</p>

        <div className="mt-auto flex items-end justify-between gap-[4cqw]">
          {certificate.signatories.map((signatory, index) => (
            <div key={`${signatory.role}-${index}`} className="w-[24cqw]">
              <div className="h-[4cqw] border-b border-ink/40" />
              <p className="mt-[0.8cqw] text-[1.75cqw] font-medium leading-tight">{signatory.name}</p>
              <p className="text-[1.6cqw] leading-tight text-mute">{signatory.role}</p>
            </div>
          ))}
          <div className="text-end">
            <p className="text-[1.6cqw] leading-tight text-mute">Date of award</p>
            <p className="text-[1.75cqw] font-medium leading-tight">Day Month Year</p>
          </div>
        </div>
      </div>
    </div>
  );
}
