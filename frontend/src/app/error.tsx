"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

import { BUTTON_BASE } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";

// Chyby zachycené error boundary nejsou „nezachycené“ – do Sentry je posíláme ručně.
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <>
      <Hero title="Něco se pokazilo" text="Omlouváme se, stránku se nepodařilo načíst. Zkuste to prosím znovu." size="compact" />
      <Container className="py-20">
        <button
          type="button"
          onClick={reset}
          className={`${BUTTON_BASE} bg-brand-500 text-on-brand hover:bg-brand-600`}
        >
          Zkusit znovu
        </button>
      </Container>
    </>
  );
}
