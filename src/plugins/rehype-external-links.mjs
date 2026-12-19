/** Opens absolute http(s) links written in Markdown in a new tab. */
function walk(node) {
  if (node.tagName === 'a' && /^https?:\/\//.test(node.properties?.href ?? '')) {
    node.properties.target = '_blank';
    node.properties.rel = ['noopener'];
  }
  node.children?.forEach(walk);
}

export function rehypeExternalLinks() {
  return walk;
}
