import fs from 'node:fs';
import path from 'node:path';

function readJoke(markdown: string): string {
  const quoted = markdown.split(/\r?\n/).filter((line) => line.startsWith('> '));
  if (quoted.length !== 1) throw new Error('README.md must hold exactly one quoted line');
  return quoted[0].slice(2).trim();
}

const root = import.meta.dirname;
const joke = readJoke(fs.readFileSync(path.join(root, 'README.md'), 'utf8'));
console.log(joke);
if (joke.length > 280) throw new Error('the joke is ' + joke.length + ' characters, over the 280 limit');

const out = process.env.MAKEFUN_OUTPUT_DIR;
if (out) {
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'entry.txt'), joke + '\n');
  fs.copyFileSync(path.join(root, 'README.md'), path.join(out, 'README.md'));
  fs.copyFileSync(path.join(root, 'LICENSE'), path.join(out, 'LICENSE'));
  fs.writeFileSync(path.join(out, 'dossier.json'), JSON.stringify({ entry: joke }, null, 2) + '\n');
}
