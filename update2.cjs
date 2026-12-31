const fs = require('fs')

const out = {}
function edit(name, edits, imports = "import { useSection } from '../site'\n") {
  const path = `src/components/${name}.jsx`
  let code = fs.readFileSync(path, 'utf8').replace(/\r\n/g, '\n')
  for (const [find, text] of edits) {
    const found = typeof find === 'string' ? code.includes(find) : find.test(code)
    if (!found) throw new Error(`Not found in ${name}: ${find}`)
    code = typeof find === 'string' ? code.split(find).join(text) : code.replace(find, () => text)
  }
  out[path] = imports + code
}
const after = (line, extra) => [line, `${line}\n  ${extra}`]
const useT = 'const { t } = useLanguage()'
const section = (key) => after(useT, `const sec = useSection('${key}')`)
const linkedin = '"https://www.linkedin.com/in/mohamed-abdellah-416925432"'
const whatsapp = '"https://wa.me/201039092343"'
const logo = 'Mohamed <span className="text-[#7F77DD]">Abdellah</span>'

edit('Hero', [
  after('const { t, language } = useLanguage()', "const sec = useSection('hero')"),
  ["{language === 'ar' ? 'محمد' : 'Mohamed'}", '{sec.first_name}'],
  ["{language === 'ar' ? 'عبداللاه' : 'Abdellah'}", '{sec.last_name}'],
  [/\{t\('Frontend Developer & [^']*'\)\}/, '{sec.subtitle}'],
  ['"https://github.com/mohamedabdellahalsayed-source"', '{sec.github}'],
  [linkedin, '{sec.linkedin}'],
  ['"https://www.facebook.com/share/19Mw9of6oh/"', '{sec.facebook}'],
])

edit('HeroPhoto', [
  after('const base = import.meta.env.BASE_URL',
    "const hero = useSection('hero')\n  const photo = asset(hero.image_url || 'me.png')\n  const effect = asset(hero.effect_url || 'me-effect.png')"),
  ['`${base}me-effect.png`', 'effect'],
  ['${base}me.png', '${photo}'],
], "import { useSection, asset } from '../site'\n")

edit('About', [
  [/const services = \[[^\]]*\]\n/, ''],
  after(useT, "const sec = useSection('about')\n  const hero = useSection('hero')\n  const services = (sec.services || []).map((x) => x.name)\n  const projectCount = useItems('projects').length\n  const designCount = useItems('designs').length\n  const certificateCount = useItems('certificates').length"),
  ["value: '1+'", 'value: sec.years'],
  ["value: '6'", 'value: projectCount'],
  ["value: '9'", 'value: designCount'],
  ["value: '2'", 'value: certificateCount'],
  ["{t('About Me')}", '{sec.title}'],
  ['>Mohamed Abdellah</h3>', '>{hero.first_name} {hero.last_name}</h3>'],
  ["{t('Creative Digital Specialist')}", '{sec.role}'],
  [/\{t\(\s*"Student[\s\S]*?"\s*\)\}/, '{sec.bio}'],
  [/\{t\(\s*"I've built[\s\S]*?"\s*\)\}/, '{sec.bio2}'],
], "import { useSection } from '../site'\nimport { useItems } from '../useItems'\n")

edit('Skills', [
  [/const skillGroups = \[[\s\S]*?\n\]\n/, ''],
  after(useT, "const sec = useSection('skills')\n  const skillGroups = [{ title: 'Frontend', skills: sec.items || [] }]"),
  ["{t('My Skills')}", '{sec.title}'],
  ["{t('Technologies and tools I use to bring ideas to life')}", '{sec.subtitle}'],
])

edit('Projects', [
  section('projects'),
  [/\{t\('My'\)\} <span[^>]*>\{t\('Projects'\)\}<\/span>/, '{sec.title}'],
  [/\{t\("A selection of things[^"]*"\)\}/, '{sec.subtitle}'],
])

edit('Designs', [
  section('designs'),
  ["{t('My Designs')}", '{sec.title}'],
  ["{t('A selection of my graphic design and social media work')}", '{sec.subtitle}'],
])

edit('Certificates', [
  section('certificates'),
  ["{t('My Certificates')}", '{sec.title}'],
  [/\{t\("Courses I've completed[^"]*"\)\}/, '{sec.subtitle}'],
])

edit('Contact', [
  section('contact'),
  [/\{t\('Get In'\)\} <span[^>]*>\{t\('Touch'\)\}<\/span>/, '{sec.title}'],
  [/\{t\("Have an opportunity[^"]*"\)\}/, '{sec.subtitle}'],
  ['"mailto:mohamedabdellahalsayed@gmail.com"', '{`mailto:${sec.email}`}'],
  ['>mohamedabdellahalsayed@gmail.com<', '>{sec.email}<'],
  [whatsapp, '{sec.whatsapp_url}'],
  ['>01039092343<', '>{sec.phone}<'],
  [linkedin, '{sec.linkedin_url}'],
  ['>Mohamed Abdellah<', '>{sec.linkedin_name}<'],
])

edit('WhatsAppButton', [
  after('const [visible, setVisible] = useState(false)', "const sec = useSection('contact')"),
  [whatsapp, '{sec.whatsapp_url}'],
])

edit('Footer', [
  section('footer'),
  [logo, '{sec.name}'],
  ["Mohamed Abdellah. {t('All rights reserved.')}", '{sec.name}. {sec.rights}'],
])

edit('Navbar', [
  [/const navLinks = \[[\s\S]*?\n\]\n/, ''],
  after("const [activeSection, setActiveSection] = useState('')",
    "const contact = useSection('contact')\n  const hero = useSection('hero')\n  const sections = useSections()\n  const navLinks = sections.filter((s) => s.visible && s.nav_label).map((s) => ({\n    label: (language === 'ar' && s.nav_label_ar) || s.nav_label,\n    href: `#${s.key}`,\n  }))"),
  [/const cvPath = `[^`]*`/, 'const cvPath = asset(contact.cv_url)'],
  after("window.open(cvPath, '_blank')", "  if (cvPath.startsWith('http')) return"),
  ['}, [])', '}, [sections])'],
  [logo, '{hero.first_name} <span className="text-[#7F77DD]">{hero.last_name}</span>'],
], "import { useSection, useSections, asset } from '../site'\n")

const css = `
.has-bg > * { background: var(--bg) !important; }
.has-text * { color: var(--text) !important; }
.has-accent :is(a, button)[class*="bg-[#7F77DD]"] { background: var(--accent) !important; }
.has-accent [class*="text-[#7F77DD]"] { color: var(--accent) !important; }
`

async function main() {
  const env = fs.readFileSync('.env.local', 'utf8')
  const get = (name) => env.match(new RegExp(`${name}=(.*)`))[1].trim()
  const res = await fetch(`${get('VITE_SUPABASE_URL')}/rest/v1/site_sections?select=*&order=position`,
    { headers: { apikey: get('VITE_SUPABASE_KEY') } })
  if (!res.ok) throw new Error(await res.text())

  fs.writeFileSync('src/fallback.json', JSON.stringify(await res.json(), null, 2))
  for (const [path, code] of Object.entries(out)) fs.writeFileSync(path, code)
  fs.appendFileSync('src/index.css', css)
  console.log('Done')
}

main()