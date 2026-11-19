"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Clock3, Search, Sparkles } from "lucide-react";

type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  tags: string[];
  authorName: string;
  coverImageUrl?: string | null;
  publishedAt?: string | null;
  readTimeMinutes: number;
};

function formatDate(value?: string | null) {
  return value
    ? new Date(value).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
    : "Draft";
}

function Cover({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <div
      className={`${featured ? "min-h-[300px] md:min-h-[440px]" : "h-56"} relative overflow-hidden rounded-[2rem] bg-slate-900`}
      style={post.coverImageUrl ? { backgroundImage: `url(${post.coverImageUrl})`, backgroundPosition: "center", backgroundSize: "cover" } : undefined}
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(8,20,40,.9),rgba(8,20,40,.12)_70%)]" />
      <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[.18em] text-white backdrop-blur">
        {post.category}
      </div>
      {!post.coverImageUrl && <Sparkles className="absolute bottom-7 right-7 h-16 w-16 text-amber-300/60" />}
    </div>
  );
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/blog", { cache: "no-store" })
      .then((response) => response.json())
      .then((result) => setPosts(result.success ? result.data : []))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => ["All", ...Array.from(new Set(posts.map((post) => post.category)))], [posts]);
  const filtered = posts.filter((post) => {
    const matchesCategory = category === "All" || post.category === category;
    const term = search.toLowerCase();
    return matchesCategory && (!term || `${post.title} ${post.excerpt} ${post.tags.join(" ")}`.toLowerCase().includes(term));
  });
  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <main className="min-h-screen bg-[#f6f7f2] text-slate-950">
      <section className="relative overflow-hidden bg-[#102a43] px-6 pb-20 pt-28 text-white md:px-12 lg:px-20">
        <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border-[44px] border-amber-300/20" />
        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[.28em] text-amber-300"><span className="h-px w-8 bg-amber-300" /> EasyMaster Journal</p>
          <h1 className="max-w-3xl text-5xl font-black tracking-[-.05em] md:text-7xl">Ideas for building work that matters.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">Practical perspectives on digital products, creative growth, and the systems that help ambitious teams move forward.</p>
          <div className="mt-10 flex max-w-2xl flex-col gap-3 sm:flex-row">
            <label className="flex flex-1 items-center gap-3 rounded-2xl bg-white px-4 py-3 text-slate-500 shadow-xl"><Search className="h-5 w-5" /><input value={search} onChange={(event) => setSearch(event.target.value)} className="w-full bg-transparent text-sm outline-none" placeholder="Search the journal" /></label>
            <div className="flex gap-2 overflow-x-auto rounded-2xl bg-white/10 p-1.5 backdrop-blur">
              {categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition ${category === item ? "bg-amber-300 text-slate-950" : "text-white hover:bg-white/10"}`}>{item}</button>)}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:px-12 lg:px-20">
        {loading ? <div className="h-80 animate-pulse rounded-[2rem] bg-slate-200" /> : featured ? <>
          <div className="mb-8 flex items-end justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-[.2em] text-amber-600">Featured story</p><h2 className="mt-2 text-3xl font-black tracking-tight">Fresh thinking, from our team</h2></div><span className="hidden text-sm text-slate-500 md:block">{posts.length} {posts.length === 1 ? "story" : "stories"}</span></div>
          <Link href={`/insight/blog/${featured.slug}`} className="group grid gap-8 rounded-[2rem] bg-white p-3 shadow-[0_20px_60px_rgba(16,42,67,.08)] md:grid-cols-[1.05fr_.95fr] md:p-5">
            <Cover post={featured} featured />
            <div className="flex flex-col justify-center p-4 md:p-8"><div className="flex items-center gap-3 text-sm text-slate-500"><span>{formatDate(featured.publishedAt)}</span><span className="h-1 w-1 rounded-full bg-amber-400" /><span className="flex items-center gap-1"><Clock3 className="h-4 w-4" /> {featured.readTimeMinutes} min read</span></div><h3 className="mt-5 text-3xl font-black leading-tight tracking-[-.03em] md:text-5xl">{featured.title}</h3><p className="mt-5 text-lg leading-8 text-slate-600">{featured.excerpt}</p><span className="mt-8 flex items-center gap-2 font-bold text-slate-950">Read the story <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></span></div>
          </Link>
          {rest.length > 0 && <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">{rest.map((post) => <Link key={post.id} href={`/insight/blog/${post.slug}`} className="group"><Cover post={post} /><div className="pt-5"><div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-amber-700"><span>{post.category}</span><span className="text-slate-400">{formatDate(post.publishedAt)}</span></div><h3 className="mt-3 text-2xl font-black leading-tight tracking-tight group-hover:text-amber-700">{post.title}</h3><p className="mt-3 line-clamp-2 leading-7 text-slate-600">{post.excerpt}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold">Continue reading <ArrowUpRight className="h-4 w-4" /></span></div></Link>)}</div>}
        </> : <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white px-6 py-24 text-center"><h2 className="text-2xl font-black">No stories yet</h2><p className="mt-3 text-slate-500">We are preparing the first edition of the EasyMaster Journal.</p></div>}
      </section>
    </main>
  );
}