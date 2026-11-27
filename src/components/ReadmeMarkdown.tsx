import type { ReactNode } from 'react'
import { safeWebUrl } from '../services/github'

function inline(text: string, base: string): ReactNode[] {
  const tokens = /(!?)\[([^\]]*)\]\(([^\s)]+)(?:\s+"[^"]*")?\)|`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*/g
  const parts: ReactNode[] = []
  let end = 0

  for (const match of text.matchAll(tokens)) {
    const at = match.index
    const [value, image, label, href, code, strong, emphasis] = match
    parts.push(text.slice(end, at))
    if (href) {
      const url = safeWebUrl(href, base)
      parts.push(image || !url ? label : (
        <a key={at} href={url.href} target="_blank" rel="noopener noreferrer">{label}</a>
      ))
    } else if (code) parts.push(<code key={at}>{code}</code>)
    else if (strong) parts.push(<strong key={at}>{strong}</strong>)
    else parts.push(<em key={at}>{emphasis}</em>)
    end = at + value.length
  }

  parts.push(text.slice(end))
  return parts
}

const fence = /^\s{0,3}(`{3,}|~{3,})/
const heading = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/
const listItem = /^\s{0,3}([-+*]|\d+\.)\s+(.+)$/
const quote = /^\s{0,3}>\s?(.*)$/

export default function ReadmeMarkdown({ markdown, base }: { markdown: string; base: string }) {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n')
  const blocks: ReactNode[] = []
  let index = 0

  while (index < lines.length) {
    const start = index
    const line = lines[index++]
    if (!line.trim()) continue

    const opening = line.match(fence)
    const label = line.match(heading)
    const firstItem = line.match(listItem)
    if (opening) {
      const code: string[] = []
      while (index < lines.length) {
        const current = lines[index++]
        const closing = current.match(fence)
        if (closing && closing[1][0] === opening[1][0] && closing[1].length >= opening[1].length &&
            current.trim() === closing[1]) break
        code.push(current)
      }
      blocks.push(<pre key={start}><code>{code.join('\n')}</code></pre>)
    } else if (label) {
      const Heading = label[1].length === 1 ? 'h3' : 'h4'
      blocks.push(<Heading key={start}>{inline(label[2], base)}</Heading>)
    } else if (firstItem) {
      const ordered = /\d/.test(firstItem[1])
      const List = ordered ? 'ol' : 'ul'
      const items = [firstItem[2]]
      while (index < lines.length) {
        const item = lines[index].match(listItem)
        if (!item || /\d/.test(item[1]) !== ordered) break
        items.push(item[2])
        index++
      }
      blocks.push(<List key={start}>{items.map((item, itemIndex) => <li key={itemIndex}>{inline(item, base)}</li>)}</List>)
    } else if (quote.test(line)) {
      const items = [line.replace(quote, '$1')]
      while (index < lines.length && quote.test(lines[index])) items.push(lines[index++].replace(quote, '$1'))
      blocks.push(<blockquote key={start}>{inline(items.join(' '), base)}</blockquote>)
    } else {
      const parts = [line.trim()]
      while (index < lines.length && lines[index].trim() && ![fence, heading, listItem, quote].some((pattern) => pattern.test(lines[index]))) {
        parts.push(lines[index++].trim())
      }
      blocks.push(<p key={start}>{inline(parts.join(' '), base)}</p>)
    }
  }

  return <div className="repository-markdown">{blocks}</div>
}
