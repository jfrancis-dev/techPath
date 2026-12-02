import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const input = fs.readFileSync(new URL('../src/data/questions.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(input, {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText;

const exported = {};
new Function('exports', compiled)(exported);
const questions = exported.QUESTIONS.map(({ id, text, options }) => ({
  id,
  text,
  options: options.map(({ id: optionId, text: optionText }) => ({ id: optionId, text: optionText })),
}));
const snapshot = JSON.stringify({ yearLevels: exported.YEAR_LEVELS, questions }, null, 2) + '\n';

if (process.argv[2]) {
  fs.writeFileSync(path.resolve(process.argv[2]), snapshot);
} else {
  process.stdout.write(snapshot);
}
