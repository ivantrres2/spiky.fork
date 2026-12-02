// Supports UTF-8 BOMs, CRLF, quoted commas/newlines, and escaped quotes.
export function parseBoardMembers(source) {
  const text = source.replace(/^\uFEFF/, '')
  const rows = []
  let row = []
  let field = ''
  let quoted = false
  let closedQuote = false

  function finishField() {
    row.push(field.trim())
    field = ''
    closedQuote = false
  }
  function finishRow() {
    finishField()
    if (row.some(Boolean)) rows.push(row)
    row = []
  }

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i]
    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"'
          i += 1
        } else {
          quoted = false
          closedQuote = true
        }
      } else field += char
    } else if (char === ',') {
      finishField()
    } else if (char === '\n' || char === '\r') {
      finishRow()
      if (char === '\r' && text[i + 1] === '\n') i += 1
    } else if (char === '"' && field === '' && !closedQuote) {
      quoted = true
    } else if (char === '"' || (closedQuote && char.trim())) {
      throw new Error('Invalid CSV quotation.')
    } else if (!closedQuote) field += char
  }
  if (quoted) throw new Error('Unclosed CSV quotation.')
  finishRow()

  const headers = rows.shift()?.map((header) => header.toLowerCase()) ?? []
  const required = ['position', 'name', 'degree', 'photo']
  if (new Set(headers).size !== headers.length || required.some((key) => !headers.includes(key))) {
    throw new Error('CSV must include position, name, degree, and photo headers.')
  }
  return rows.map((values, index) => {
    if (values.length !== headers.length) throw new Error(`Invalid column count in record ${index + 2}.`)
    const member = Object.fromEntries(headers.map((header, column) => [header, values[column]]))
    if (!member.position || !member.name || !member.degree) {
      throw new Error(`Missing member details in record ${index + 2}.`)
    }
    return Object.fromEntries(required.map((key) => [key, member[key]]))
  })
}

export function resolveMemberPhoto(photo, baseUrl) {
  if (!photo) return ''
  try {
    const url = new URL(photo, baseUrl)
    return ['http:', 'https:'].includes(url.protocol) ? url.href : ''
  } catch {
    return ''
  }
}
