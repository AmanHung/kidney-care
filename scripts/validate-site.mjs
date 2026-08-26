import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pages = ['index.html', 'en.html', 'id.html', 'vn.html'];
const errors = [];

function assert(condition, message) {
    if (!condition) errors.push(message);
}

for (const page of pages) {
    const filePath = path.join(root, page);
    const html = fs.readFileSync(filePath, 'utf8');

    assert(/<meta name="description"/.test(html), `${page}: missing meta description`);
    assert(!/<meta name="robots" content="noindex,nofollow">/.test(html), `${page}: production site must remain indexable`);
    assert(/<link rel="canonical"/.test(html), `${page}: missing canonical URL`);
    assert(/site-common\.css/.test(html), `${page}: missing shared stylesheet`);
    assert(/accessibility\.js/.test(html), `${page}: missing accessibility script`);
    assert(/patient-home\.css/.test(html), `${page}: missing patient home stylesheet`);
    assert(/patient-home\.js/.test(html), `${page}: missing patient home workflow`);
    assert(/https:\/\/amanhung\.github\.io\/Formulary\//.test(html), `${page}: hospital formulary link is missing`);
    assert(/class="clinical-disclaimer"/.test(html), `${page}: missing medical/data notice`);
    assert(!/user-scalable=no/.test(html), `${page}: zoom is disabled`);
    assert(/<select id="kfre-age"/.test(html), `${page}: age quick-select is missing`);
    assert(/<select id="kfre-egfr"/.test(html), `${page}: eGFR quick-select is missing`);
    assert(/id="group-uacr"/.test(html), `${page}: UACR quick-select is missing`);
    assert(!/else if \(uacr >= 300\)/.test(html), `${page}: A2 albuminuria condition is unreachable`);
    assert(!/const sexNum = 1;/.test(html), `${page}: sex is hard-coded in KFRE`);
    assert(/egfr >= 60/.test(html) && /(目前較低|Lower at present|Saat ini lebih rendah|Hiện tại thấp hơn)/.test(html), `${page}: KFRE scope guidance is missing`);
    assert(/class="risk-matrix"/.test(html), `${page}: preserved CKD risk matrix is missing`);
    assert(/id="res-2yr"/.test(html) && /id="res-5yr"/.test(html), `${page}: preserved kidney failure risk card is missing`);
    assert(/id="tab-quiz"[\s\S]*class="equip-grid"/.test(html), `${page}: kidney medicine checklist must remain in the quiz section`);

    const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
    for (const [index, match] of inlineScripts.entries()) {
        try {
            new Function(match[1]);
        } catch (error) {
            errors.push(`${page}: inline script ${index + 1} has invalid JavaScript: ${error.message}`);
        }
    }

    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
    assert(duplicates.length === 0, `${page}: duplicate ids: ${duplicates.join(', ')}`);

    for (const match of html.matchAll(/(?:src|href)="([^"#:?]+)"/g)) {
        const target = match[1];
        if (/^(?:https?:|\/\/|mailto:|line:)/.test(target)) continue;
        assert(fs.existsSync(path.join(root, target)), `${page}: missing local asset ${target}`);
    }
}

assert(!/護腎餐盤/.test(fs.readFileSync(path.join(root, 'en.html'), 'utf8')), 'en.html: untranslated plate text remains');
assert(!/Ragu|>Kuis</.test(fs.readFileSync(path.join(root, 'vn.html'), 'utf8')), 'vn.html: Indonesian text remains');
assert(!/moveMedicationChecklist/.test(fs.readFileSync(path.join(root, 'patient-home.js'), 'utf8')), 'patient-home.js: checklist must not be moved into the medicine section');

if (errors.length) {
    console.error(errors.map(error => `- ${error}`).join('\n'));
    process.exit(1);
}

console.log(`Validated ${pages.length} production pages: patient task hub, saved profile workflow, preserved CKD matrix/KFRE card, syntax, metadata, accessibility, IDs, and local assets.`);
