"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Pencil, Plus, Search, Trash2, X } from "lucide-react";

type Post = { id: string; title: string; slug: string; excerpt: string; content: string; category: string; tags: string[]; authorName: string; coverImageUrl?: string | null; isPublished: boolean; publishedAt?: string | null; readTimeMinutes: number; updatedAt: string };
type Form = Omit<Post, "id" | "updatedAt" | "publishedAt">;
const emptyForm: Form = { title: "", slug: "", excerpt: "", content: "", category: "Perspectives", tags: [], authorName: "EasyMaster Team", coverImageUrl: "", isPublished: false, readTimeMinutes: 5 };

function formatDate(value: string) { return new Date(value).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }); }

export default function AdminInsightsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const router = useRouter();
  const [form, setForm] = useState<Form>(emptyForm);
  const [editing, setEditing] = useState<Post | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);

  function handleUnauthorized() {
    router.replace("/login?next=/admin/insights");
  }

  async function load() {
    const response = await fetch("/api/admin/blog", { cache: "no-store", credentials: "include" });
    if (response.status === 401) {
      handleUnauthorized();
      return;
    }
    const result = await response.json();
    if (result.success) setPosts(result.data);
  }
  useEffect(() => {
    let active = true;
    fetch("/api/admin/blog", { cache: "no-store", credentials: "include" })
      .then((response) => {
        if (response.status === 401) {
          router.replace("/login?next=/admin/insights");
          return null;
        }
        return response.json();
      })
      .then((result) => { if (active && result?.success) setPosts(result.data); })
      .catch(() => undefined);
    return () => { active = false; };
  }, [router]);

  function openNew() { setEditing(null); setForm(emptyForm); setShowForm(true); }
  function openEdit(post: Post) { setEditing(post); setForm({ ...post, tags: post.tags ?? [] }); setShowForm(true); }
  function update<K extends keyof Form>(key: K, value: Form[K]) { setForm((current) => ({ ...current, [key]: value })); }

  async function submit(event: FormEvent) {
    event.preventDefault(); setSaving(true);
    const endpoint = editing ? `/api/admin/blog/${editing.id}` : "/api/admin/blog";
    const response = await fetch(endpoint, { method: editing ? "PUT" : "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, tags: form.tags }) });
    const result = await response.json();
    if (response.status === 401) { handleUnauthorized(); } else if (response.ok && result.success) { setShowForm(false); await load(); } else alert(result.message || "Could not save post.");
    setSaving(false);
  }

  async function remove(post: Post) { if (!window.confirm(`Delete “${post.title}”?`)) return; const response = await fetch(`/api/admin/blog/${post.id}`, { method: "DELETE", credentials: "include" }); if (response.status === 401) { handleUnauthorized(); return; } await load(); }
  const visible = posts.filter((post) => `${post.title} ${post.category}`.toLowerCase().includes(search.toLowerCase()));

  return <div className="min-h-screen bg-slate-50 p-6 md:p-10"><div className="mx-auto max-w-7xl"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-amber-600">Website management</p><h1 className="mt-2 text-4xl font-black tracking-tight text-slate-900">Insights</h1><p className="mt-2 text-slate-500">Publish thoughtful stories to the EasyMaster Journal.</p></div><button onClick={openNew} className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-amber-600"><Plus className="h-4 w-4" /> New story</button></div>
    <div className="mt-8 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm"><Search className="h-5 w-5 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} className="w-full bg-transparent outline-none" placeholder="Search stories" /><span className="text-sm text-slate-400">{visible.length} total</span></div>
    <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="hidden grid-cols-[1fr_150px_130px_110px] gap-4 border-b border-slate-100 bg-slate-50 px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-500 md:grid"><span>Story</span><span>Category</span><span>Updated</span><span>Status</span></div>{visible.length ? visible.map((post) => <div key={post.id} className="grid gap-4 border-b border-slate-100 px-6 py-5 last:border-0 md:grid-cols-[1fr_150px_130px_110px] md:items-center"><div><h2 className="font-bold text-slate-900">{post.title}</h2><p className="mt-1 line-clamp-1 text-sm text-slate-500">{post.excerpt}</p></div><span className="text-sm text-slate-600">{post.category}</span><span className="text-sm text-slate-500">{formatDate(post.updatedAt)}</span><div className="flex items-center justify-between gap-3 md:justify-start"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${post.isPublished ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{post.isPublished ? "Published" : "Draft"}</span><button title="Edit story" onClick={() => openEdit(post)} className="text-slate-500 hover:text-amber-600"><Pencil className="h-4 w-4" /></button><button title="Delete story" onClick={() => remove(post)} className="text-slate-500 hover:text-red-600"><Trash2 className="h-4 w-4" /></button></div></div>) : <div className="px-6 py-20 text-center"><FileText className="mx-auto h-10 w-10 text-slate-300" /><p className="mt-4 font-bold text-slate-700">No stories found</p><p className="mt-1 text-sm text-slate-500">Create your first journal entry to get started.</p></div>}</div></div>
    {showForm && <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 md:items-center md:p-6"><form onSubmit={submit} className="max-h-[95vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl md:rounded-3xl md:p-8"><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-widest text-amber-600">{editing ? "Edit story" : "New story"}</p><h2 className="mt-1 text-2xl font-black">{editing ? "Refine your story" : "Write a new story"}</h2></div><button type="button" title="Close form" onClick={() => setShowForm(false)}><X /></button></div><div className="mt-7 grid gap-5 md:grid-cols-2"><label className="md:col-span-2">Title<input required value={form.title} onChange={(event) => update("title", event.target.value)} className="admin-input" placeholder="A clear, memorable headline" /></label><label>Slug<input value={form.slug} onChange={(event) => update("slug", event.target.value)} className="admin-input" placeholder="Leave blank to use title" /></label><label>Category<input required value={form.category} onChange={(event) => update("category", event.target.value)} className="admin-input" /></label><label className="md:col-span-2">Excerpt<textarea required rows={3} value={form.excerpt} onChange={(event) => update("excerpt", event.target.value)} className="admin-input" placeholder="The short introduction readers see first" /></label><label className="md:col-span-2">Content<textarea required rows={10} value={form.content} onChange={(event) => update("content", event.target.value)} className="admin-input" placeholder="Write the full story. Separate paragraphs with a blank line." /></label><label>Author<input value={form.authorName} onChange={(event) => update("authorName", event.target.value)} className="admin-input" /></label><label>Read time (minutes)<input type="number" min="1" value={form.readTimeMinutes} onChange={(event) => update("readTimeMinutes", Number(event.target.value))} className="admin-input" /></label><label>Tags<input value={form.tags.join(", ")} onChange={(event) => update("tags", event.target.value.split(",").map((tag) => tag.trim()).filter(Boolean))} className="admin-input" placeholder="design, strategy, growth" /></label><label>Cover image URL<input value={form.coverImageUrl ?? ""} onChange={(event) => update("coverImageUrl", event.target.value)} className="admin-input" placeholder="https://res.cloudinary.com/..." /></label></div><label className="mt-6 flex items-center gap-3 text-sm font-bold"><input type="checkbox" checked={form.isPublished} onChange={(event) => update("isPublished", event.target.checked)} className="h-4 w-4 accent-amber-500" /> Publish this story</label><div className="mt-8 flex justify-end gap-3"><button type="button" onClick={() => setShowForm(false)} className="rounded-xl px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-100">Cancel</button><button disabled={saving} className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white disabled:opacity-50">{saving ? "Saving..." : editing ? "Save changes" : "Create story"}</button></div></form></div>}
    <style jsx>{`label { display: block; font-size: .875rem; font-weight: 700; color: #334155; } .admin-input { display: block; width: 100%; margin-top: .5rem; border: 1px solid #cbd5e1; border-radius: .75rem; padding: .75rem .875rem; font-weight: 400; outline: none; } .admin-input:focus { border-color: #f59e0b; box-shadow: 0 0 0 3px rgba(245,158,11,.15); }`}</style>
  </div>;
}