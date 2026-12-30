import { useState } from "react";

const emptyProject = {
  title: "",
  description: "",
  tech: "",
  liveUrl: "",
  githubUrl: "",
};

const inputClass =
  "w-full rounded-lg bg-white/10 border border-white/20 p-3 text-white outline-none focus:border-violet-400";

function ProjectForm({ onAdd }) {
  const [project, setProject] = useState(emptyProject);
  const [image, setImage] = useState(null);
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setProject({ ...project, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    setSaving(true);

    const saved = await onAdd(project, image);

    if (saved) {
      setProject(emptyProject);
      setImage(null);
      form.reset();
    }
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <h2 className="text-xl font-bold">Add Project</h2>

      <input className={inputClass} name="title" placeholder="Project name"
        value={project.title} onChange={handleChange} required />

      <textarea className={inputClass} name="description" placeholder="Description"
        rows="4" value={project.description} onChange={handleChange} required />

      <input className={inputClass} name="tech" placeholder="Technologies (React, Tailwind)"
        value={project.tech} onChange={handleChange} />

      <input className={inputClass} name="liveUrl" type="url" placeholder="Live URL"
        value={project.liveUrl} onChange={handleChange} />

      <input className={inputClass} name="githubUrl" type="url" placeholder="GitHub URL"
        value={project.githubUrl} onChange={handleChange} />

      <input className={inputClass} type="file" accept="image/*"
        onChange={(e) => setImage(e.target.files[0])} required />

      <button type="submit" disabled={saving}
        className="rounded-lg bg-violet-500 p-3 font-bold hover:bg-violet-600 disabled:opacity-50">
        {saving ? "Saving..." : "Add Project"}
      </button>
    </form>
  );
}

export default ProjectForm;