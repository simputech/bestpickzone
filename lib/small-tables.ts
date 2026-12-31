import rewritten from './article-commerce-hidden.json'

const paths = new Set(rewritten as string[])

// On the rewritten guides, a table of three short columns fits a phone, so it
// needs no sideways scrolling. Wider tables keep the scroll region.
export function fitSmallTables(html: string, path: string): string {
  if (!paths.has(path)) return html
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (whole, inner: string) => {
    const columns = (inner.split('</tr>')[0].match(/<t[hd][\s>]/g) ?? []).length
    return columns > 0 && columns <= 3 ? `<table class="mb-8 w-full">${inner}<!--fit--></table>` : whole
  })
}
