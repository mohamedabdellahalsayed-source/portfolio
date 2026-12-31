const fs = require('fs')

const out = {}
function edit(name, edits) {
  const path = `src/components/${name}.jsx`
  let code = fs.readFileSync(path, 'utf8')
  for (const [find, text] of edits) {
    if (code.includes(text)) continue
    if (!code.includes(find)) throw new Error(`Not found in ${name}: ${find}`)
    code = code.split(find).join(text)
  }
  out[path] = code
}

// زرار CV أكبر
edit('Navbar', [
  ['px-4 py-1.5 rounded-full text-sm font-medium', 'px-8 py-3 rounded-full text-lg font-bold'],
])

// مربع Available و Contact Me
edit('About', [
  ['rounded-2xl bg-teal p-6 text-cream sm:p-8', 'rounded-2xl border border-white p-6 text-white sm:p-8'],
  ['text-sm leading-7 text-cream/80', 'text-xl leading-9 text-white'],
  ['animate-pulse rounded-full bg-cream', 'animate-pulse rounded-full bg-white'],
  ['rounded-xl bg-cream px-5 py-2.5 text-sm font-semibold text-teal', 'rounded-xl bg-[#7F77DD] px-8 py-4 text-lg font-bold text-white'],
  ['hover:bg-cream/90', 'hover:bg-[#534AB7]'],
])

for (const [path, code] of Object.entries(out)) fs.writeFileSync(path, code)
console.log('Done')