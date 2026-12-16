"use client";

import { ArrowRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { NEWS_PAGE_DATA } from "@/data/news";

function ArticleModal({ article, onClose }) {
  const titleId = useId();

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-secondary/65 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[10px] bg-background shadow-2xl sm:rounded-[6px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 bg-surface px-5 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em]">
            <span className="rounded-[4px] bg-primary px-2.5 py-0.5 text-on-primary">
              {article.category}
            </span>
            <span className="text-heading/70">
              {article.date} • {article.readTime}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dispatch"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-section text-heading transition-colors hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5 p-5 sm:p-7">
          <div className="relative aspect-video w-full overflow-hidden rounded-[6px] bg-section">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              sizes="(max-width: 768px) 95vw, 640px"
              className="object-cover"
            />
          </div>

          <div>
            {article.desk ? (
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                {article.desk}
              </p>
            ) : null}
            <h3
              id={titleId}
              className="mt-1.5 font-heading text-2xl font-bold leading-snug text-heading sm:text-3xl"
            >
              {article.title}
            </h3>
          </div>

          <p className="font-body text-sm leading-relaxed text-heading/85 sm:text-base">
            <EnomotiaText text={article.details} />
          </p>

          {article.highlights?.length ? (
            <div className="rounded-[6px] bg-section p-4 sm:p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                Key Points
              </p>
              <ul className="mt-2.5 space-y-2 text-xs font-medium text-heading sm:text-sm">
                {article.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span className="font-bold text-primary" aria-hidden="true">
                      +
                    </span>
                    <span>
                      <EnomotiaText text={highlight} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <Link
              href={article.ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>{article.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-section px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-heading transition-colors hover:bg-surface"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NewsFeed() {
  const { articles, categories, pressDesk } = NEWS_PAGE_DATA;
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [activeArticle, setActiveArticle] = useState(null);
  const tabRefs = useRef([]);

  const visibleArticles =
    selectedCategory === "ALL"
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % categories.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + categories.length) % categories.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = categories.length - 1;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    setSelectedCategory(categories[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      className="pt-4 pb-16 sm:pt-6 sm:pb-20"
      aria-label="Club Dispatches Archive"
    >
      <div className="mx-auto w-full max-w-[var(--container-max)] space-y-6 px-[var(--section-padding-x)]">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              02 / Dispatches
            </span>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-heading md:text-3xl">
              Club Archive
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter club news"
            className="flex flex-wrap gap-1.5 rounded-[6px] bg-section p-1"
          >
            {categories.map((category, idx) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  ref={(node) => {
                    tabRefs.current[idx] = node;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelectedCategory(category)}
                  onKeyDown={(event) => handleTabKeyDown(event, idx)}
                  className={`cursor-pointer rounded-[4px] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-3.5 ${
                    active
                      ? "bg-primary text-on-primary"
                      : "text-heading/70 hover:bg-surface hover:text-heading"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Magazine Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="group flex h-full cursor-pointer flex-col justify-between rounded-[6px] bg-section p-4 transition-colors hover:bg-surface sm:p-5"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden rounded-[6px] bg-surface">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 768px) 92vw, (max-width: 1024px) 45vw, 380px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="rounded-[4px] bg-background px-2.5 py-0.5 font-bold uppercase tracking-[0.14em] text-primary">
                    {article.category}
                  </span>
                  <span className="font-semibold uppercase tracking-[0.1em] text-heading/65">
                    {article.date} • {article.readTime}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-heading transition-colors group-hover:text-primary">
                  {article.title}
                </h3>

                <p className="mt-2 line-clamp-3 font-body text-xs leading-relaxed text-heading/75 sm:text-sm">
                  <EnomotiaText text={article.excerpt} />
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold text-heading/65">
                  {article.desk}
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveArticle(article);
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] bg-background px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-primary transition-colors group-hover:bg-primary group-hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>Read</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Compact Press Desk Strip */}
        {pressDesk ? (
          <div className="flex flex-col items-start justify-between gap-4 rounded-[6px] bg-primary p-6 text-on-primary sm:flex-row sm:items-center sm:p-8">
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                {pressDesk.eyebrow}
              </p>
              <h3 className="font-heading text-lg font-bold text-on-primary sm:text-xl">
                {pressDesk.title}
              </h3>
              <p className="text-xs text-on-primary/80 sm:text-sm">
                {pressDesk.channel} • {pressDesk.cadence}
              </p>
            </div>

            <Link
              href={pressDesk.ctaHref}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-background px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:bg-section focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
            >
              <span>{pressDesk.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        ) : null}
      </div>

      {activeArticle ? (
        <ArticleModal
          article={activeArticle}
          onClose={() => setActiveArticle(null)}
        />
      ) : null}
    </section>
  );
}
