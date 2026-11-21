/* eslint-disable simple-import-sort/imports -- Prism must load before its language files */
import Prism from 'prismjs';
import 'prismjs/components/prism-markup-templating';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-go';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-yaml';
import type { CodeBlock, ExtendedRecordMap } from 'notion-types';
import { getBlockTitle } from 'notion-utils';
/* eslint-enable simple-import-sort/imports */

const ALIASES: Record<string, string> = {
  'plain text': 'plain',
  shell: 'bash',
  javascript: 'jsx',
  typescript: 'tsx',
  html: 'markup',
};

/**
 * Notion code blocks, highlighted on the server. react-notion-x's own Code
 * component highlights in the browser, and these pages ship no React runtime.
 */
export default function NotionCode({
  block,
  recordMap,
}: {
  block: CodeBlock;
  recordMap?: ExtendedRecordMap;
}) {
  const code = getBlockTitle(block, recordMap as ExtendedRecordMap) || '';
  const raw = (
    block.properties?.language?.[0]?.[0] ?? 'plain text'
  ).toLowerCase();
  const lang = ALIASES[raw] ?? raw;
  const grammar = Prism.languages[lang];
  const html = grammar ? Prism.highlight(code, grammar, lang) : escape(code);

  return (
    <pre className={`notion-code language-${lang}`}>
      <code
        className={`language-${lang}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </pre>
  );
}

function escape(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
