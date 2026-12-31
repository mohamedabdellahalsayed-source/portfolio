const input = "w-full rounded-xl border border-white/10 bg-white/5 p-3 outline-none focus:border-violet-400";

function SkillGroups({ value, old, onChange }) {
  const groups = value || [{ title: "Frontend", title_ar: "الواجهة الأمامية", items: old || [] }];

  const setGroup = (i, patch) =>
    onChange(groups.map((g, n) => (n === i ? { ...g, ...patch } : g)));

  return (
    <div className="space-y-5">
      {groups.map((group, i) => {
        const items = group.items || [];
        const setSkill = (n, key, text) =>
          setGroup(i, { items: items.map((s, x) => (x === n ? { ...s, [key]: text } : s)) });

        return (
          <div key={i} className="space-y-3 rounded-2xl border border-white/15 p-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <input className={input} placeholder="Group name (Design)" value={group.title || ""}
                onChange={(e) => setGroup(i, { title: e.target.value })} />
              <input className={input} dir="rtl" placeholder="اسم المجموعة" value={group.title_ar || ""}
                onChange={(e) => setGroup(i, { title_ar: e.target.value })} />
            </div>

            {items.map((skill, n) => (
              <div key={n} className="flex gap-2">
                <input className={input} placeholder="Skill name" value={skill.name || ""}
                  onChange={(e) => setSkill(n, "name", e.target.value)} />
                <input className={input} placeholder="Icon (optional)" value={skill.icon || ""}
                  onChange={(e) => setSkill(n, "icon", e.target.value)} />
                <button type="button" className="px-3 text-red-300"
                  onClick={() => setGroup(i, { items: items.filter((_, x) => x !== n) })}>✕</button>
              </div>
            ))}

            <div className="flex justify-between">
              <button type="button" className="text-violet-300"
                onClick={() => setGroup(i, { items: [...items, {}] })}>+ Add skill</button>
              <button type="button" className="text-red-300"
                onClick={() => window.confirm("Delete this group?") && onChange(groups.filter((_, n) => n !== i))}>
                Delete group
              </button>
            </div>
          </div>
        );
      })}

      <button type="button" className="w-full rounded-xl border border-dashed border-violet-400 py-3 text-violet-300"
        onClick={() => onChange([...groups, { title: "", items: [] }])}>
        + Add group
      </button>
    </div>
  );
}

export default SkillGroups;