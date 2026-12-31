const fs = require('fs')

const out = {}
function edit(path, marker, edits) {
  let code = fs.readFileSync(path, 'utf8').replace(/\r\n/g, '\n')
  if (code.includes(marker)) return
  for (const [find, replace, optional] of edits) {
    const found = typeof find === 'string' ? code.includes(find) : code.search(find) !== -1
    if (!found && !optional) throw new Error(`Not found in ${path}: ${find}`)
    code = code.replace(find, replace)
  }
  out[path] = code
}

edit('src/components/Navbar.jsx', "useSection('header')", [
  ["const hero = useSection('hero')", "$&\n  const header = useSection('header')"],
  ['{hero.first_name} <span', '{header.logo_first || hero.first_name} <span'],
  ['>{hero.last_name}</span>', '>{header.logo_last || hero.last_name}</span>'],
  [/>(\s*)CV(\s*)<\/button>/g, ">$1{header.cv_label || 'CV'}$2</button>"],
  ['px-8 py-3 rounded-full text-lg font-bold', 'px-6 py-2 rounded-full text-base font-bold', true],
])

edit('src/components/Hero.jsx', 'sec.work_button', [
  ["{t('View My Work')}", "{sec.work_button || t('View My Work')}"],
  ["{t('Contact Me')}", "{sec.contact_button || t('Contact Me')}"],
])

edit('src/components/About.jsx', 'sec.availability', [
  ["{t('Available for opportunities')} — {t('Based in Egypt')}, {t('working worldwide')}.",
    "{sec.availability || `${t('Available for opportunities')} — ${t('Based in Egypt')}, ${t('working worldwide')}.`}"],
  ["{t('Contact Me')}", "{sec.button || t('Contact Me')}"],
  ['↗', '↗\uFE0E', true],
])

edit('src/pages/Admin.jsx', 'logo_first', [
  ['const schemas = {',
    '$&\n  header: [["logo_first", "Logo first word", "bi"], ["logo_last", "Logo second word", "bi"],\n    ["cv_label", "CV button text", "bi"]],'],
  ['["image_url", "Photo (transparent PNG)", "file"],',
    '["work_button", "First button text", "bi"], ["contact_button", "Second button text", "bi"],\n    $&'],
  ['["years", "Years learning"],',
    '$&\n    ["availability", "Availability text", "biarea"], ["button", "Button text", "bi"],'],
  ['section.kind !== "hero" && section.kind !== "footer"', '!["hero", "footer", "header"].includes(section.kind)'],
  ['sections.filter((s) => s.kind !== "footer")', 'sections.filter((s) => !["footer", "header"].includes(s.kind))'],
])

for (const [path, code] of Object.entries(out)) fs.writeFileSync(path, code)

if (!fs.readFileSync('src/index.css', 'utf8').includes('.all-page')) {
  fs.appendFileSync('src/index.css', '\n.all-page section { padding-top: 2rem; }\n')
}
console.log('Done')