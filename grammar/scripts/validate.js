#!/usr/bin/env node
/* Validates grammar topic data files.
   Usage: node grammar/scripts/validate.js [file ...]   (default: all data/*.js) */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dataDir = path.join(__dirname, '..', 'data');
const CATEGORIES = ['tenses', 'verbs', 'sentences', 'nouns', 'modifiers', 'prepositions'];
const LEVELS = ['A2', 'B1', 'B2'];
const files = process.argv.slice(2).length
  ? process.argv.slice(2).map(f => path.resolve(f))
  : fs.readdirSync(dataDir).filter(f => f.endsWith('.js') && !f.startsWith('_')).map(f => path.join(dataDir, f));

let errors = 0;
const err = (f, m) => { errors++; console.error(`✗ ${path.basename(f)}: ${m}`); };
const ids = new Set();

for (const file of files) {
  const ctx = { GRAMMAR: { topics: [], add(t) { this.topics.push(t); } } };
  try { vm.runInNewContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file }); }
  catch (e) { err(file, 'syntax/runtime error: ' + e.message); continue; }
  if (ctx.GRAMMAR.topics.length !== 1) { err(file, `expected exactly 1 GRAMMAR.add, got ${ctx.GRAMMAR.topics.length}`); continue; }
  const t = ctx.GRAMMAR.topics[0];
  if (path.basename(file, '.js') !== t.id) err(file, `file name must equal id "${t.id}"`);
  if (ids.has(t.id)) err(file, 'duplicate id ' + t.id); ids.add(t.id);
  for (const k of ['id', 'title', 'summary', 'polishTrap']) if (typeof t[k] !== 'string' || !t[k].trim()) err(file, `missing string ${k}`);
  if (!CATEGORIES.includes(t.category)) err(file, 'bad category ' + t.category);
  if (!LEVELS.includes(t.level)) err(file, 'bad level ' + t.level);
  if (!Array.isArray(t.rules) || t.rules.length < 2) err(file, 'need >= 2 rules');
  (t.rules || []).forEach((r, i) => {
    if (!r.heading || !r.body) err(file, `rule ${i} needs heading+body`);
    if (!Array.isArray(r.examples)) err(file, `rule ${i} needs examples array`);
  });
  if (!Array.isArray(t.mistakes) || t.mistakes.length < 3) err(file, 'need >= 3 mistakes');
  (t.mistakes || []).forEach((m, i) => { if (!m.wrong || !m.right || !m.why) err(file, `mistake ${i} incomplete`); });
  const ex = t.exercises || [];
  if (ex.length < 10) err(file, `need >= 10 exercises, got ${ex.length}`);
  const count = ty => ex.filter(e => e.type === ty).length;
  if (count('choice') < 4) err(file, 'need >= 4 choice exercises');
  if (count('gap') < 3) err(file, 'need >= 3 gap exercises');
  if (count('fix') < 2) err(file, 'need >= 2 fix exercises');
  const seenQ = new Set();
  ex.forEach((e, i) => {
    const where = `exercise ${i} (${e.type})`;
    if (!e.q || !e.explain) err(file, `${where} needs q + explain`);
    if (seenQ.has(e.q)) err(file, `${where} duplicate question`); seenQ.add(e.q);
    if (e.type === 'choice') {
      if (!Array.isArray(e.options) || e.options.length < 3 || e.options.length > 4) err(file, `${where} needs 3-4 options`);
      if (!Number.isInteger(e.answer) || e.answer < 0 || e.answer >= (e.options || []).length) err(file, `${where} bad answer index`);
      if (new Set(e.options).size !== (e.options || []).length) err(file, `${where} duplicate options`);
    } else if (e.type === 'gap' || e.type === 'fix') {
      if (!Array.isArray(e.answers) || !e.answers.length) err(file, `${where} needs answers[]`);
      if (e.type === 'gap' && !e.q.includes('___')) err(file, `${where} gap question must contain ___`);
    } else err(file, `${where} unknown type`);
  });
  // The correct option must not always sit in the same slot (app shuffles, but keep authors honest)
  const ch = ex.filter(e => e.type === 'choice');
  if (ch.length >= 4 && ch.every(e => (e.options[e.answer] || '').length === Math.max(...e.options.map(o => o.length))) )
    err(file, 'correct choice is always the longest option — vary option lengths');
}
console.log(errors ? `\n${errors} error(s)` : `✓ ${files.length} file(s) valid`);
process.exit(errors ? 1 : 0);
