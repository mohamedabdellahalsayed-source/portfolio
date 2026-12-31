const fs = require('fs')

const out = {}
function edit(name, edits) {
  const path = `src/components/${name}.jsx`
  let code = fs.readFileSync(path, 'utf8').replace(/\r\n/g, '\n')

  if (!code.includes('MoreLink')) {
    for (const [find, replace] of edits) {
      if (!find.test(code)) throw new Error(`Not found in ${name}: ${find}`)
      code = code.replace(find, replace)
    }
    code = "import MoreLink from './MoreLink'\n" + code
  }

  // صفحة "عرض الكل" تعرض كل العناصر
  out[path] = code.replace(/page \? (\w+)\.slice\(\d+\) :/, 'page ? $1 :')
}

const limit = (list, max) => `const shown = page ? ${list} : ${list}.slice(0, ${max})`
const more = (list, max, key) =>
  `  {!page && ${list}.length > ${max} && <MoreLink section="${key}" />}\n    </section>`

edit('Projects', [
  [/function Projects\(\)/, 'function Projects({ page })'],
  [/const allProjects = useItems\('projects'\)/, `$&\n  ${limit('allProjects', 4)}`],
  [/\{allProjects\.map/, '{shown.map'],
  [/<\/section>/, more('allProjects', 4, 'projects')],
])

edit('Certificates', [
  [/function Certificates\(\)/, 'function Certificates({ page })'],
  [/const certificates = useItems\('certificates'\)/, `$&\n  ${limit('certificates', 4)}`],
  [/\{certificates\.map/, '{shown.map'],
  [/<\/section>/, more('certificates', 4, 'certificates')],
])

edit('Designs', [
  [/function Designs\(\)/, 'function Designs({ page })'],
  [/ *const \[showAll, setShowAll\] = useState\(false\)\n/, ''],
  [/const visible = showAll \?.*/, 'const visible = page ? designs : designs.slice(0, 6)'],
  [/\{designs\.length > INITIAL_COUNT && \([\s\S]*?(?=\{\/\* العرض المكبّر)/,
    '{!page && designs.length > 6 && <MoreLink section="designs" />}\n\n        '],
  [/const INITIAL_COUNT = 6\n/, ''],
])

for (const [path, code] of Object.entries(out)) fs.writeFileSync(path, code)
console.log('Done')