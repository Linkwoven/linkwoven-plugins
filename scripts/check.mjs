#!/usr/bin/env node
// Checks that every manifest parses and that the three skill copies are identical.
import { readFileSync } from 'node:fs';

process.chdir(new URL('..', import.meta.url).pathname);

const json = [
  '.claude-plugin/marketplace.json',
  'claude/.claude-plugin/plugin.json',
  'claude/.mcp.json',
  'openai/plugin.json',
  'openai/mcp.json',
  'grok/plugin.json',
  'grok/.mcp.json',
  'gemini-extension.json',
];
for (const file of json) JSON.parse(readFileSync(file, 'utf8'));

const skills = ['claude', 'openai', 'grok'].map((d) =>
  readFileSync(`${d}/skills/publish/SKILL.md`, 'utf8'),
);
if (new Set(skills).size !== 1) {
  console.error(
    'The skills/publish/SKILL.md copies differ. Edit claude/ and copy it to the others.',
  );
  process.exit(1);
}
const body = skills[0].split('---').slice(2).join('---').trimStart();
if (readFileSync('GEMINI.md', 'utf8') !== body) {
  console.error('GEMINI.md must be the skill body without its front matter.');
  process.exit(1);
}
console.log('ok');
