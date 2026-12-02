"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Clock3 } from "lucide-react";

type BlogPost = { title: string; category: string; excerpt: string; content: string; authorName: string; coverImageUrl?: string | null; publishedAt?: string | null; readTimeMinutes: number };

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    if (!slug) return;
    fetch(`/api/blog/${slug}`, { cache: "no-store" }).then((response) => response.json()).then((result) => result.success ? setPost(result.data) : setMissing(true)).catch(() => setMissing(true));
  }, [slug]);

  if (missing) return <main className="flex min-h-screen items-center justify-center bg-[#f6f7f2] px-6 text-center"><div><h1 className="text-3xl font-black">Story not found</h1><Link href="/insight/blog" className="mt-5 inline-block font-bold text-amber-700">Back to journal</Link></div></main>;
  if (!post) return <main className="min-h-screen animate-pulse bg-[#f6f7f2] p-6 pt-32"><div className="mx-auto h-[420px] max-w-5xl rounded-[2rem] bg-slate-200" /></main>;

  return <main className="min-h-screen bg-[#f6f7f2] text-slate-950"><div className="mx-auto max-w-5xl px-6 pb-24 pt-28 md:px-12"><Link href="/insight/blog" className="mb-12 inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-amber-700"><ArrowLeft className="h-4 w-4" /> Back to journal</Link><header className="max-w-4xl"><p className="text-sm font-bold uppercase tracking-[.22em] text-amber-700">{post.category}</p><h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-.05em] md:text-7xl">{post.title}</h1><p className="mt-7 max-w-2xl text-xl leading-9 text-slate-600">{post.excerpt}</p><div className="mt-8 flex items-center gap-4 text-sm text-slate-500"><span className="font-semibold text-slate-900">{post.authorName}</span><span className="h-1 w-1 rounded-full bg-amber-400" /><span>{post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" }) : ""}</span><span className="flex items-center gap-1"><Clock3 className="h-4 w-4" /> {post.readTimeMinutes} min read</span></div></header><div className="mt-12 min-h-[280px] rounded-[2rem] bg-[#102a43] bg-cover bg-center" style={post.coverImageUrl ? { backgroundImage: `linear-gradient(90deg,rgba(16,42,67,.45),rgba(16,42,67,.05)), url(${post.coverImageUrl})` } : undefined} /><article className="prose prose-slate mx-auto mt-14 max-w-3xl whitespace-pre-wrap text-lg leading-9">{post.content}</article></div></main>;
}