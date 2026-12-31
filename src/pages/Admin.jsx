import SkillGroups from "../components/SkillGroups";
import { useEffect, useState } from "react";
import Login from "../components/Login";
import { supabase } from "../supabase";

// [المفتاح، العنوان، النوع، خانات القائمة]
const pageFields = [["title", "Title", "bi"], ["subtitle", "Subtitle", "biarea"]];

const schemas = {
  header: [["logo_first", "Logo first word", "bi"], ["logo_last", "Logo second word", "bi"],
    ["cv_label", "CV button text", "bi"]],
  hero: [
    ["first_name", "First name", "bi"], ["last_name", "Last name", "bi"],
    ["subtitle", "Subtitle", "biarea"],
    ["work_button", "First button text", "bi"], ["contact_button", "Second button text", "bi"],
    ["image_url", "Photo (transparent PNG)", "file"],
    ["effect_url", "Hover effect photo", "file"],
    ["github", "GitHub URL"], ["linkedin", "LinkedIn URL"], ["facebook", "Facebook URL"],
  ],
  about: [
    ["title", "Title", "bi"], ["role", "Job title", "bi"],
    ["bio", "About you (1)", "biarea"], ["bio2", "About you (2)", "biarea"],
    ["years", "Years learning"],
    ["availability", "Availability text", "biarea"], ["button", "Button text", "bi"],
    ["services", "Services", "list", ["name", "name_ar"]],
  ],
  skills: [...pageFields, ["groups", "Skill groups", "groups"]],
  projects: pageFields,
  designs: pageFields,
  certificates: pageFields,
  contact: [
    ...pageFields,
    ["email", "Email"], ["phone", "Phone"], ["whatsapp_url", "WhatsApp link"],
    ["linkedin_url", "LinkedIn link"], ["linkedin_name", "LinkedIn name"],
    ["cv_url", "CV (PDF)", "file"],
  ],
  footer: [["name", "Name", "bi"], ["rights", "Rights text", "bi"]],
  custom: [
    ["title", "Title", "bi"], ["text", "Text", "biarea"],
    ["image_url", "Image", "file"],
    ["button_label", "Button text", "bi"], ["button_url", "Button link"],
  ],
};

const itemSchemas = {
  projects: [["title", "Name", "bi"], ["description", "Description", "biarea"],
    ["tech", "Technologies"], ["live_url", "Live URL"], ["github_url", "GitHub URL"]],
  designs: [["title", "Name", "bi"]],
  certificates: [["title", "Course", "bi"], ["issuer", "Issuer", "bi"], ["date_label", "Date", "bi"]],
};

const input = "w-full rounded-xl border border-white/10 bg-white/5 p-3 outline-none focus:border-violet-400";
const card = "rounded-2xl border border-white/10 bg-white/5 p-5";
const primary = "rounded-xl bg-violet-500 px-5 py-3 font-bold hover:bg-violet-600 disabled:opacity-50";

const src = (url) => (url?.startsWith("http") ? url : `${import.meta.env.BASE_URL}${url}`);
const nameOf = (s) => s.nav_label || s.data.title || s.key.charAt(0).toUpperCase() + s.key.slice(1);

async function upload(file) {
  const fileName = `${Date.now()}.${file.name.split(".").pop()}`;
  const bucket = supabase.storage.from("project-images");
  const { error } = await bucket.upload(fileName, file);
  if (error) {
    alert(error.message);
    return null;
  }
  return bucket.getPublicUrl(fileName).data.publicUrl;
}

function Fields({ fields, values, onChange }) {
  const text = (key, label, area, rtl) => {
    const props = {
      className: input,
      dir: rtl ? "rtl" : "ltr",
      placeholder: label,
      value: values[key] || "",
      onChange: (e) => onChange(key, e.target.value),
    };
    return (
      <label key={key} className="block text-sm text-white/60">
        {label}
        {area ? <textarea rows="3" {...props} /> : <input {...props} />}
      </label>
    );
  };

  return fields.map(([key, label, type, columns]) => {
    if (type === "bi" || type === "biarea") {
      return (
        <div key={key} className="grid gap-3 lg:grid-cols-2">
          {text(key, `${label} (English)`, type === "biarea")}
          {text(`${key}_ar`, `${label} (عربي)`, type === "biarea", true)}
        </div>
      );
    }

    if (type === "file") {
      const value = values[key];
      return (
        <div key={key} className="text-sm text-white/60">
          {label}
          {value && (
            <a href={src(value)} target="_blank" rel="noreferrer" className="ml-3 text-violet-300">
              View current
            </a>
          )}
          <input type="file" className={input}
            accept={key === "cv_url" ? ".pdf" : "image/*"}
            onChange={async (e) => {
              const file = e.target.files[0];
              if (!file) return;
              const url = await upload(file);
              if (url) onChange(key, url);
            }} />
        </div>
      );
    }

    if (type === "groups") {
      return <SkillGroups key={key} value={values[key]} old={values.items}
        onChange={(v) => onChange(key, v)} />;
    }

    if (type === "list") {
      const rows = values[key] || [];
      const change = (i, column, value) =>
        onChange(key, rows.map((r, n) => (n === i ? { ...r, [column]: value } : r)));
      return (
        <div key={key} className="space-y-2">
          <p className="font-bold">{label}</p>
          {rows.map((row, i) => (
            <div key={i} className="flex gap-2">
              {columns.map((c) => (
                <input key={c} className={input} placeholder={c} value={row[c] || ""}
                  dir={c.endsWith("_ar") ? "rtl" : "ltr"}
                  onChange={(e) => change(i, c, e.target.value)} />
              ))}
              <button type="button" className="px-3 text-red-300"
                onClick={() => onChange(key, rows.filter((_, n) => n !== i))}>✕</button>
            </div>
          ))}
          <button type="button" className="text-violet-300"
            onClick={() => onChange(key, [...rows, {}])}>+ Add</button>
        </div>
      );
    }

    return text(key, label);
  });
}

function SectionEditor({ section, reload, onDeleted }) {
  const [draft, setDraft] = useState(section);
  const [saving, setSaving] = useState(false);

  const setData = (key, value) =>
    setDraft((d) => ({ ...d, data: { ...d.data, [key]: value } }));
  const setColor = (key, value) =>
    setDraft((d) => ({ ...d, colors: { ...d.colors, [key]: value } }));

  async function save() {
    setSaving(true);
    const { data, colors, visible, nav_label, nav_label_ar } = draft;
    const { error } = await supabase
      .from("site_sections")
      .update({ data, colors, visible, nav_label, nav_label_ar })
      .eq("key", section.key);
    setSaving(false);
    if (error) return alert(error.message);
    alert("Saved");
    reload();
  }

  async function removeSection() {
    if (!window.confirm("Delete this section?")) return;
    const { error } = await supabase.from("site_sections").delete().eq("key", section.key);
    if (error) return alert(error.message);
    onDeleted();
  }

  return (
    <div className="space-y-6">
      <div className={`${card} space-y-4`}>
        <h3 className="text-lg font-bold">Content</h3>
        {!["hero", "footer", "header"].includes(section.kind) && (
          <Fields fields={[["nav_label", "Menu name"], ["nav_label_ar", "Menu name (عربي)"]]}
            values={draft} onChange={(k, v) => setDraft((d) => ({ ...d, [k]: v }))} />
        )}
        <Fields fields={schemas[section.kind]} values={draft.data} onChange={setData} />
      </div>

      <div className={card}>
        <h3 className="mb-3 text-lg font-bold">Colors</h3>
        <div className="flex flex-wrap gap-6">
          {[["bg", "Background"], ["text", "Text"], ["accent", "Buttons"]].map(([key, label]) => (
            <label key={key} className="flex items-center gap-2 text-sm">
              {label}
              <input type="color" value={draft.colors[key] || "#7f77dd"}
                onChange={(e) => setColor(key, e.target.value)}
                className="h-10 w-12 cursor-pointer bg-transparent" />
              <button type="button" onClick={() => setColor(key, "")}
                className={draft.colors[key] ? "text-violet-300" : "text-white/30"}>
                {draft.colors[key] ? "Reset" : "Default"}
              </button>
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <button onClick={save} disabled={saving} className={primary}>
          {saving ? "Saving..." : "Save changes"}
        </button>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={draft.visible}
            onChange={(e) => setDraft((d) => ({ ...d, visible: e.target.checked }))} />
          Show on site
        </label>
        {section.kind === "custom" && (
          <button onClick={removeSection} className="ml-auto text-red-300">Delete section</button>
        )}
      </div>
    </div>
  );
}

function Items({ section }) {
  const [items, setItems] = useState([]);
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    const { data, error } = await supabase.from("portfolio_items").select("*")
      .eq("section", section).order("created_at", { ascending: false });
    if (error) return alert(error.message);
    setItems(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function save(e) {
    e.preventDefault();
    if (!draft.title || !draft.image_url) return alert("Name and image are required");
    setSaving(true);
    const { id, created_at, ...row } = draft;
    const table = supabase.from("portfolio_items");
    const { error } = id ? await table.update(row).eq("id", id) : await table.insert(row);
    setSaving(false);
    if (error) return alert(error.message);
    setDraft(null);
    load();
  }

  async function remove(item) {
    if (!window.confirm(`Delete "${item.title}"?`)) return;
    const { error } = await supabase.from("portfolio_items").delete().eq("id", item.id);
    if (error) return alert(error.message);
    load();
  }

  return (
    <div className="mt-10">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xl font-bold">Items ({items.length})</h3>
        <button onClick={() => setDraft({ section })} className={primary}>+ Add new</button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <img src={src(item.image_url)} alt={item.title} className="aspect-video w-full bg-black/30 object-contain" />
            <div className="p-4">
              <h4 className="font-bold">{item.title}</h4>
              <p dir="rtl" className="text-right text-sm text-violet-200">{item.title_ar}</p>
              <div className="mt-3 flex gap-2 text-sm">
                <button onClick={() => setDraft(item)} className="flex-1 rounded-lg bg-white/10 py-2">Edit</button>
                <button onClick={() => remove(item)} className="flex-1 rounded-lg bg-red-500/15 py-2 text-red-300">Delete</button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {draft && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 p-4">
          <form onSubmit={save} className="mx-auto max-w-3xl space-y-4 rounded-2xl bg-[#1b1035] p-6">
            <Fields fields={[...itemSchemas[section], ["image_url", "Image", "file"]]}
              values={draft} onChange={(k, v) => setDraft((d) => ({ ...d, [k]: v }))} />
            <div className="flex gap-3">
              <button type="button" onClick={() => setDraft(null)} className="flex-1 rounded-xl bg-white/10 p-3">Cancel</button>
              <button disabled={saving} className={`flex-1 ${primary}`}>Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function NewSection({ sections, close, done }) {
  const places = sections.filter((s) => !["footer", "header"].includes(s.kind));
  const [name, setName] = useState("");
  const [nameAr, setNameAr] = useState("");
  const [after, setAfter] = useState(places[places.length - 1].key);

  async function create(e) {
    e.preventDefault();
    const row = {
      key: `custom-${Date.now()}`, kind: "custom", position: 0,
      nav_label: name, nav_label_ar: nameAr,
      data: { title: name, title_ar: nameAr },
    };
    const { error } = await supabase.from("site_sections").insert(row);
    if (error) return alert(error.message);

    const order = [...sections];
    order.splice(order.findIndex((s) => s.key === after) + 1, 0, row);
    for (const [i, s] of order.entries()) {
      const { error } = await supabase.from("site_sections")
        .update({ position: (i + 1) * 10 }).eq("key", s.key);
      if (error) return alert(error.message);
    }
    done(row.key);
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 p-4">
      <form onSubmit={create} className="mx-auto max-w-md space-y-3 rounded-2xl bg-[#1b1035] p-6">
        <h3 className="text-xl font-bold">New section</h3>
        <input className={input} placeholder="Name (English)" value={name}
          onChange={(e) => setName(e.target.value)} required />
        <input className={input} dir="rtl" placeholder="اسم القسم" value={nameAr}
          onChange={(e) => setNameAr(e.target.value)} />
        <label className="block text-sm text-white/60">
          Place it after
          <select className={`${input} bg-[#120a24]`} value={after} onChange={(e) => setAfter(e.target.value)}>
            {places.map((s, i) => (
              <option key={s.key} value={s.key}>
                {nameOf(s)}{places[i + 1] ? ` (before ${nameOf(places[i + 1])})` : ""}
              </option>
            ))}
          </select>
        </label>
        <div className="flex gap-3">
          <button type="button" onClick={close} className="flex-1 rounded-xl bg-white/10 p-3">Cancel</button>
          <button className={`flex-1 ${primary}`}>Create</button>
        </div>
      </form>
    </div>
  );
}

function Admin() {
  const [session, setSession] = useState(null);
  const [sections, setSections] = useState([]);
  const [active, setActive] = useState("hero");
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  async function load() {
    const { data, error } = await supabase.from("site_sections").select("*").order("position");
    if (error) return alert(error.message);
    setSections(data);
  }

  useEffect(() => {
    if (session) load();
  }, [session]);

  if (!session) return <Login />;

  const current = sections.find((s) => s.key === active);

  return (
    <div dir="ltr" className="min-h-screen bg-[#120a24] text-white md:flex">
      <aside className="flex flex-col gap-1 overflow-y-auto bg-[#1b1035] p-5 md:sticky md:top-0 md:h-screen md:w-64">
        <h1 className="mb-4 text-2xl font-bold">Dash<span className="text-violet-400">board</span></h1>
        {sections.map((s) => (
          <button key={s.key} onClick={() => setActive(s.key)}
            className={`rounded-xl px-4 py-2.5 text-left ${
              active === s.key ? "bg-violet-500 font-bold" : "text-white/70 hover:bg-white/5"
            } ${s.visible ? "" : "opacity-40"}`}>
            {nameOf(s)}
          </button>
        ))}
        <button onClick={() => setAdding(true)}
          className="mt-3 rounded-xl border border-dashed border-violet-400 py-2.5 text-violet-300">
          + New section
        </button>
        <div className="mt-4 flex justify-between text-sm md:mt-auto">
          <a href="#" className="text-white/60">View site</a>
          <button onClick={() => supabase.auth.signOut()} className="text-red-400">Logout</button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-10">
        {current && (
          <>
            <h2 className="mb-6 text-3xl font-bold">{nameOf(current)}</h2>
            <SectionEditor key={current.key} section={current} reload={load}
              onDeleted={() => { setActive("hero"); load(); }} />
            {itemSchemas[current.kind] && <Items key={`items-${current.kind}`} section={current.kind} />}
          </>
        )}
      </main>

      {adding && (
        <NewSection sections={sections} close={() => setAdding(false)}
          done={(key) => { setAdding(false); setActive(key); load(); }} />
      )}
    </div>
  );
}

export default Admin;