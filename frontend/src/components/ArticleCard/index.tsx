import Image from "next/image";
import Link from "next/link";

import type { ArticleSummary } from "@/lib/directus/articles";
import { formatDate } from "@/lib/format-date";

type Props = {
  article: ArticleSummary;
};

export function ArticleCard({ article }: Props) {
  const href = `/blog/${article.slug}`;
  return (
    <article className="group flex h-full flex-col bg-surface">
      {article.coverUrl && (
        <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-video overflow-hidden bg-ink-soft">
          <Image
            src={article.coverUrl}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </Link>
      )}
      <div className="flex-1 p-7">
        {article.published_at && (
          <time dateTime={article.published_at} className="font-semibold text-ink/75">
            {formatDate(article.published_at)}
          </time>
        )}
        <h3 className="display-heading mt-2 text-4xl">
          <Link href={href} className="decoration-brand decoration-4 underline-offset-4 hover:underline">
            {article.title}
          </Link>
        </h3>
        {article.perex && <p className="mt-3 leading-relaxed text-ink/75">{article.perex}</p>}
      </div>
    </article>
  );
}
