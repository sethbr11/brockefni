/**
 * Typesets each Commonplace essay as a PDF, from the same Markdown file its
 * page is made from: run `npm run essays` after changing an essay, and commit
 * the PDFs (the deploy has no LaTeX to make them with).
 * Needs pandoc, and XeLaTeX from MacTeX or BasicTeX.
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const here = import.meta.dirname
const source = join(here, '../../app/assets/data/commonplace/essays')
const out = join(here, '../../public/essays')
mkdirSync(out, { recursive: true })

for (const file of readdirSync(source).filter((f) => f.endsWith('.md'))) {
  const id = file.replace(/\.md$/, '')
  const course = readFileSync(join(source, file), 'utf8').match(
    /^course: (.+)$/m
  )[1]
  const page = `brockefni.com/commonplace/essays/${id}/`
  execFileSync(
    'pandoc',
    [
      join(source, file),
      '--from=markdown-smart',
      '--shift-heading-level-by=-1',
      '--pdf-engine=xelatex',
      `--template=${join(here, 'template.tex')}`,
      `--lua-filter=${join(here, 'layout.lua')}`,
      `--variable=coursename:${course.toUpperCase().replace('-', ' ')}`,
      `--variable=url:https://${page}`,
      `--variable=urltext:${page.replace(/\/$/, '')}`,
      `--output=${join(out, `${id}.pdf`)}`,
    ],
    { stdio: 'inherit' }
  )
  console.log(`public/essays/${id}.pdf`)
}
