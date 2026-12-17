// Checks every gallery/packages/*/package.yaml against schema/v1_package.yaml.
//
// It never fails the build: problems are reported, not enforced.
// - Packages added since --base <git ref> (new submissions) get GitHub warning annotations.
// - Every other package with problems is listed in the log only.
//
// Usage: node validate-packages.js [--base <git ref>]
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const YAML = require('yaml');
const Ajv = require('ajv');

const root = path.resolve(__dirname, '..');
const packagesDir = path.join(root, 'gallery', 'packages');
const schema = YAML.parse(fs.readFileSync(path.join(root, 'schema', 'v1_package.yaml'), 'utf8'));
const validate = new Ajv({ allErrors: true, strict: false }).compile(schema);

const baseIndex = process.argv.indexOf('--base');
const base = baseIndex > -1 ? process.argv[baseIndex + 1] : null;
const inActions = process.env.GITHUB_ACTIONS === 'true';

// Packages whose package.yaml was added since the base ref.
function newPackages() {
  if (!base) return new Set();
  try {
    const out = execSync(`git diff --diff-filter=A --name-only ${base}...HEAD -- gallery/packages`, { cwd: root, encoding: 'utf8' });
    return new Set(out.split('\n').filter(f => f.endsWith('/package.yaml')).map(f => f.split('/')[2]));
  } catch (error) {
    console.log(`Could not compare with ${base} (${error.message.split('\n')[0]}); treating no package as new.`);
    return new Set();
  }
}

// Make an Ajv error readable, e.g. "parameters[2].default must be number,null".
function describe(error) {
  const where = error.instancePath.replace(/^\//, '').replace(/\/(\d+)/g, '[$1]').replace(/\//g, '.') || '(top level)';
  if (error.keyword === 'additionalProperties') return `${where}: unknown field "${error.params.additionalProperty}"`;
  if (error.keyword === 'required') return `${where}: missing "${error.params.missingProperty}"`;
  if (error.keyword === 'const') return `${where} must be ${JSON.stringify(error.params.allowedValue)}`;
  if (error.keyword === 'enum') return `${where} must be one of ${error.params.allowedValues.join(', ')}`;
  if (error.keyword === 'if') return null; // the matching "then" error says what is wrong
  return `${where} ${error.message}`;
}

// Escape a message for a GitHub workflow command.
const escape = s => String(s).replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');

const fresh = newPackages();
let checked = 0, invalid = 0, breaksPreviewer = 0;
for (const id of fs.readdirSync(packagesDir).sort()) {
  const file = path.join(packagesDir, id, 'package.yaml');
  if (!fs.existsSync(file)) continue;
  checked++;
  let problems;
  const text = fs.readFileSync(file, 'utf8');
  try {
    const manifest = YAML.parse(text);
    problems = validate(manifest) ? [] : [...new Set(validate.errors.map(describe).filter(Boolean))];
  } catch (error) {
    problems = [`not valid YAML: ${error.message.split('\n')[0]}`];
  }
  // The web previewer parses packages with js-yaml, which rejects characters YAML calls
  // non-printable (here 'yaml' accepts them). Write them as escapes such as ￿ instead.
  text.split('\n').forEach((line, i) => {
    const bad = line.match(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uD800-\uDFFF￾￿]/u);
    if (bad) problems.push(`line ${i + 1}: non-printable character U+${bad[0].codePointAt(0).toString(16).toUpperCase().padStart(4, '0')} (the web previewer can't load the package); write it as an escape`);
    // The previewer throws on {{ env: }} and fails to load the package.
    // Read window.env (set by the plugin and the previewer) from the template's script instead.
    const tag = line.match(/\{\{\s*(env|environment)\s*:[^}]*\}\}/);
    if (tag) problems.push(`line ${i + 1}: ${tag[0]} (the web previewer can't load the package); read window.env in the script instead`);
  });
  if (problems.some(p => p.includes("web previewer can't load"))) breaksPreviewer++;
  if (!problems.length) continue;
  invalid++;
  const isNew = fresh.has(id);
  console.log(`${isNew ? 'NEW ' : ''}${id}:`);
  for (const problem of problems) {
    console.log(`  - ${problem}`);
    if (isNew && inActions) {
      console.log(`::warning file=gallery/packages/${id}/package.yaml,title=Package schema::${escape(problem)}`);
    }
  }
}
if (breaksPreviewer) {
  console.log(`\n${breaksPreviewer} package(s) would fail to load in the web previewer.`);
  process.exitCode = 1;
}
console.log(`\nChecked ${checked} packages against schema/v1_package.yaml: ${checked - invalid} OK, ${invalid} with problems` +
  (base ? ` (${fresh.size} new since ${base})` : '') + '. This check only warns.');
