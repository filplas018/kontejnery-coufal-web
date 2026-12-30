import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

// Šířka obsahu celého webu – sekce jsou přes celou šířku, obsah v kontejneru. Uvnitř se zarovnává na
// 12 sloupců s mezerou gap-x-8; hero a pruh s výhodami drží stejné svislice (split-grid v globals.css).
export function Container({ children, className = "" }: Props) {
  return <div className={`mx-auto w-full max-w-site px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}
