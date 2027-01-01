// Re-spaces the original text instead of parse + stringify, which rounds large
// integers (order IDs) and drops duplicate keys.
const TOKEN = /"(?:\\.|[^"\\])*"|[{}[\]:,]|[^\s"{}[\]:,]+/g

export function formatJson(input: string, indent = '  '): string {
  JSON.parse(input) // validation only: throws with the position of the error
  const tokens: string[] = input.match(TOKEN) ?? []
  if (!indent) return tokens.join('')

  let depth = 0
  let out = ''
  const line = () => '\n' + indent.repeat(depth)
  tokens.forEach((token, i) => {
    const previous = tokens[i - 1]
    if (token === '{' || token === '[') {
      out += token
      depth++
      if (tokens[i + 1] !== '}' && tokens[i + 1] !== ']') out += line()
    } else if (token === '}' || token === ']') {
      depth--
      if (previous !== '{' && previous !== '[') out += line()
      out += token
    } else if (token === ',') out += token + line()
    else if (token === ':') out += ': '
    else out += token
  })
  return out
}
