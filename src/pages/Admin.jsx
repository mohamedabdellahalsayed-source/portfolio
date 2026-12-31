import { useEffect, useState } from "react";
import Login from "../components/Login";
import { supabase } from "../supabase";

const sections = {
  projects: {
    label: "My Projects",
    fields: [
      ["title", "Project name (English)"],
      ["title_ar", "اسم المشروع"],
      ["description", "Description (English)"],
      ["description_ar", "وصف المشروع"],
      ["tech", "Technologies (React, Tailwind)"],
      ["live_url", "Live URL"],
      ["github_url", "GitHub URL"],
    ],
  },
  designs: {
    label: "My Designs",
    fields: [
      ["title", "Design name (English)"],
      ["title_ar", "اسم التصميم"],
    ],
  },
  certificates: {
    label: "My Certificates",
    fields: [
      ["title", "Course name (English)"],
      ["title_ar", "اسم الكورس"],
      ["issuer", "Issuer (English)"],
      ["issuer_ar", "الجهة المانحة"],
      ["date_label", "Date (July 2026)"],
      ["date_label_ar", "التاريخ (يوليو 2026)"],
    ],
  },
};

const imageSrc = (url) =>
  url?.startsWith("http") ? url : `${import.meta.env.BASE_URL}${url}`;

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/5 p-3 outline-none focus:border-violet-400";

function Admin() {
  const [session, setSession] = useState(null);
  const [items, setItems] = useState([]);
  const [active, setActive] = useState("projects");
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) load();
  }, [session]);

  async function load() {
    const { data, error } = await supabase
      .from("portfolio_items")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) return alert(error.message);
    setItems(data);
  }

  async function removeImage(url) {
    if (!url?.includes("/project-images/")) return;
    await supabase.storage.from("project-images").remove([url.split("/").pop()]);
  }

  async function save(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    const file = data.get("image");
    const row = { section: form.section };
    sections[form.section].fields.forEach(([name]) => (row[name] = data.get(name)));
    setSaving(true);

    if (file.size) {
      const fileName = `${Date.now()}.${file.name.split(".").pop()}`;
      const bucket = supabase.storage.from("project-images");
      const { error } = await bucket.upload(fileName, file);
      if (error) {
        setSaving(false);
        return alert(error.message);
      }
      row.image_url = bucket.getPublicUrl(fileName).data.publicUrl;
    }

    const table = supabase.from("portfolio_items");
    const { error } = form.item
      ? await table.update(row).eq("id", form.item.id)
      : await table.insert(row);
    setSaving(false);
    if (error) return alert(error.message);

    if (file.size && form.item) await removeImage(form.item.image_url);
    setActive(form.section);
    setForm(null);
    load();
  }

  async function remove(item) {
    if (!window.confirm(`Delete "${item.title}"?`)) return;
    const { error } = await supabase.from("portfolio_items").delete().eq("id", item.id);
    if (error) return alert(error.message);
    await removeImage(item.image_url);
    load();
  }

  if (!session) return <Login />;

  const count = (key) => items.filter((i) => i.section === key).length;
  const visible = items.filter(
    (i) =>
      i.section === active &&
      `${i.title} ${i.title_ar || ""}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div dir="ltr" className="min-h-screen bg-[#120a24] text-white md:flex">
      <aside className="flex flex-col gap-2 border-white/10 bg-[#1b1035] p-5 md:sticky md:top-0 md:h-screen md:w-64 md:border-r">
        <h1 className="mb-4 text-2xl font-bold">
          Dash<span className="text-violet-400">board</span>
        </h1>
        {Object.entries(sections).map(([key, s]) => (
          <button key={key} onClick={() => setActive(key)}
            className={`flex justify-between rounded-xl px-4 py-3 text-left transition ${
              active === key ? "bg-violet-500 font-bold" : "text-white/70 hover:bg-white/5"
            }`}>
            {s.label}
            <span className="rounded-full bg-black/25 px-2 text-sm">{count(key)}</span>
          </button>
        ))}
        <div className="mt-4 flex justify-between text-sm md:mt-auto">
          <a href="#" className="text-white/60 hover:text-white">View site</a>
          <button onClick={() => supabase.auth.signOut()} className="text-red-400">
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-bold">{sections[active].label}</h2>
          <div className="flex gap-3">
            <input className={inputClass} placeholder="Search..." value={search}
              onChange={(e) => setSearch(e.target.value)} />
            <button onClick={() => setForm({ section: active })}
              className="whitespace-nowrap rounded-xl bg-violet-500 px-5 font-bold hover:bg-violet-600">
              + Add new
            </button>
          </div>
        </div>

        {visible.length === 0 && <p className="text-white/50">No items found.</p>}

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((item) => (
            <article key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 hover:border-violet-400">
              <img src={imageSrc(item.image_url)} alt={item.title}
                className="aspect-video w-full bg-black/30 object-contain" />
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-bold">{item.title}</h3>
                <p dir="rtl" className="text-right text-sm text-violet-200">{item.title_ar}</p>
                <p className="mt-1 line-clamp-2 text-sm text-white/60">
                  {item.description || item.issuer}
                </p>
                <p className="mt-2 text-xs text-violet-300">{item.tech || item.date_label}</p>
                <div className="mt-auto flex gap-2 pt-4 text-sm">
                  <button onClick={() => setForm({ section: item.section, item })}
                    className="flex-1 rounded-lg bg-white/10 py-2 hover:bg-white/20">
                    Edit
                  </button>
                  <button onClick={() => remove(item)}
                    className="flex-1 rounded-lg bg-red-500/15 py-2 text-red-300 hover:bg-red-500/30">
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {form && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 p-4">
          <div className="mx-auto max-w-lg rounded-2xl border border-white/10 bg-[#1b1035] p-6">
            <h3 className="mb-4 text-xl font-bold">{form.item ? "Edit item" : "Add new"}</h3>

            {!form.item && (
              <div className="mb-4 grid grid-cols-3 gap-2 text-sm">
                {Object.entries(sections).map(([key, s]) => (
                  <button key={key} type="button" onClick={() => setForm({ section: key })}
                    className={`rounded-lg p-2 ${form.section === key ? "bg-violet-500 font-bold" : "bg-white/10"}`}>
                    {s.label}
                  </button>
                ))}
              </div>
            )}

            <form key={form.section} onSubmit={save} className="flex flex-col gap-3">
              {sections[form.section].fields.map(([name, placeholder]) => {
                const props = {
                  name,
                  placeholder,
                  dir: name.endsWith("_ar") ? "rtl" : "ltr",
                  className: inputClass,
                  defaultValue: form.item?.[name] || "",
                };

                return name.startsWith("description") ? (
                  <textarea key={name} {...props} rows="3" required={name === "description"} />
                ) : (
                  <input key={name} {...props}
                    type={name.endsWith("_url") ? "url" : "text"}
                    required={name === "title"} />
                );
              })}
              <label className="text-sm text-white/60">
                {form.item ? "New image (optional)" : "Image"}
                <input name="image" type="file" accept="image/*"
                  className={`${inputClass} mt-1`} required={!form.item} />
              </label>
              <div className="flex gap-3">
                <button type="button" onClick={() => setForm(null)}
                  className="flex-1 rounded-xl bg-white/10 p-3">Cancel</button>
                <button disabled={saving}
                  className="flex-1 rounded-xl bg-violet-500 p-3 font-bold disabled:opacity-50">
                  {saving ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;