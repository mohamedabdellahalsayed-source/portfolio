const fs = require('fs')

const path = 'src/pages/Admin.jsx'
let code = fs.readFileSync(path, 'utf8').replace(/\r\n/g, '\n')

if (!code.includes('SkillGroups')) {
  const swap = (find, text) => {
    if (!code.includes(find)) throw new Error(`Not found: ${find}`)
    code = code.replace(find, () => text)
  }

  swap('["items", "Skills", "list", ["name", "icon"]]', '["groups", "Skill groups", "groups"]')
  swap('if (type === "list") {',
    'if (type === "groups") {\n      return <SkillGroups key={key} value={values[key]} old={values.items}\n        onChange={(v) => onChange(key, v)} />;\n    }\n\n    if (type === "list") {')

  fs.writeFileSync(path, 'import SkillGroups from "../components/SkillGroups";\n' + code)
  fs.appendFileSync('src/index.css',
    '\n.shell { max-width: 64rem; margin-inline: auto; padding-inline: 1.5rem; }\n')
}

console.log('Done')