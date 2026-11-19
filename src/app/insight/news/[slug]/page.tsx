
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Clock3, Newspaper } from "lucide-react";

type NewsArticle = {
  title: string;
  category: string;
  excerpt: string;
  content: string;
  authorName: string;
  coverImageUrl?: string | null;
  publishedAt?: string | null;
  readTimeMinutes: number;
};

function formatDate(value?: string | null) {
  return value
    ? new Date(value).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "";
}

export default function NewsArticlePage() {
  const { slug } = useParams<{ slug: string }>();

  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let active = true;

    setLoading(true);
    setArticle(null);
    setMissing(false);

    fetch(`/api/news/${encodeURIComponent(slug)}`, {
      cache: "no-store",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("News article not found");
        }
        return response.json();
      })
      .then((result) => {
        if (!active) return;

        if (result.success && result.data) {
          setArticle(result.data);
        } else {
          setMissing(true);
        }
      })
      .catch(() => {
        if (active) setMissing(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen animate-pulse bg-[#f6f7f2] p-6 pt-32">
        <div className="mx-auto h-[420px] max-w-5xl rounded-[2rem] bg-slate-200" />
      </main>
    );
  }

  if (missing || !article) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6f7f2] px-6 text-center">
        <div>
          <Newspaper className="mx-auto h-12 w-12 text-amber-500" />
          <h1 className="mt-5 text-3xl font-black">
            News article not found
          </h1>
          <p className="mt-3 text-slate-500">
            This article may be unavailable or has not been published.
          </p>
          <Link
            href="/insight/news"
            className="mt-6 inline-flex items-center gap-2 font-bold text-amber-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to news
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f6f7f2] text-slate-950">
      <div className="mx-auto max-w-5xl px-6 pb-24 pt-28 md:px-12">
        <Link
          href="/insight/news"
          className="mb-12 inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-amber-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to news
        </Link>

        <header className="max-w-4xl">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[.22em] text-amber-700">
            <Newspaper className="h-4 w-4" />
            {article.category}
          </p>

          <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-.05em] md:text-7xl">
            {article.title}
          </h1>

          <p className="mt-7 max-w-2xl text-xl leading-9 text-slate-600">
            {article.excerpt}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-500">
            <span className="font-semibold text-slate-900">
              {article.authorName}
            </span>

            {article.publishedAt && (
              <>
                <span className="h-1 w-1 rounded-full bg-amber-400" />
                <span>{formatDate(article.publishedAt)}</span>
              </>
            )}

            <span className="flex items-center gap-1">
              <Clock3 className="h-4 w-4" />
              {article.readTimeMinutes} min read
            </span>
          </div>
        </header>

        <div
          className="mt-12 min-h-[280px] rounded-[2rem] bg-[#102a43] bg-cover bg-center md:min-h-[420px]"
          style={
            article.coverImageUrl
              ? {
                  backgroundImage: `linear-gradient(90deg, rgba(16,42,67,.35), rgba(16,42,67,.05)), url("${article.coverImageUrl}")`,
                }
              : undefined
          }
        />

        <article className="prose prose-slate mx-auto mt-14 max-w-3xl whitespace-pre-wrap text-lg leading-9">
          {article.content}
        </article>

        <div className="mx-auto mt-16 max-w-3xl border-t border-slate-200 pt-8">
          <Link
            href="/insight/news"
            className="inline-flex items-center gap-2 font-bold text-amber-700 hover:text-amber-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Explore more news
          </Link>
        </div>
      </div>
    </main>
  );
}
