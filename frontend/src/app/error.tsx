"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

import { BUTTON_BASE } from "@/components/ButtonLink";
import { Hero } from "@/components/Hero";

// Chyby zachycené error boundary nejsou „nezachycené“ – do Sentry je posíláme ručně.
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <Hero title="Něco se pokazilo" text="Omlouváme se, stránku se nepodařilo načíst. Zkuste to prosím znovu.">
      <button type="button" onClick={reset} className={`${BUTTON_BASE} bg-brand text-on-brand outline-white hover:bg-white`}>
        Zkusit znovu
      </button>
    </Hero>
  );
}
