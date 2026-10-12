"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { t } from "@/i18n";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="on-dark surface-night">
      <div className="shell flex min-h-[40rem] flex-col justify-center pb-24 pt-40">
        <h1 className="t-h1 max-w-[16ch]">This page could not be loaded.</h1>
        <p className="t-lead mt-6 max-w-[48ch] text-white/75">
          Something went wrong on our side. Try loading the page again; if it keeps happening, the rest of the site is still
          available.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" onClick={reset}>
            {t.actions.tryAgain}
          </Button>
          <ButtonLink href="/" size="lg" variant="outline-light">
            {t.actions.backHome}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
