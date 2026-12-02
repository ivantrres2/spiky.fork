import test from 'node:test'
import assert from 'node:assert/strict'
import { parseBoardMembers, resolveMemberPhoto } from './boardMembers.js'

test('reads BOM, accents, blank lines, reordered headers, and empty photos', () => {
  const members = parseBoardMembers('\uFEFFname,degree,photo,position\r\nAna Pérez,Ingeniería,,Secretaría\r\n\r\n')
  assert.deepEqual(members, [{ position: 'Secretaría', name: 'Ana Pérez', degree: 'Ingeniería', photo: '' }])
})
test('reads quoted commas, line breaks, and escaped quotes', () => {
  const members = parseBoardMembers('position,name,degree,photo\nPresidencia,"Ana ""Anita"" Pérez","Ingeniería Civil,\nquinto año",images/ana.jpg')
  assert.equal(members[0].name, 'Ana "Anita" Pérez')
  assert.equal(members[0].degree, 'Ingeniería Civil,\nquinto año')
})
test('handles an empty roster and preserves row order', () => {
  assert.deepEqual(parseBoardMembers('position,name,degree,photo\n'), [])
  const rows = parseBoardMembers('position,name,degree,photo\nTesorería,Ana,Civil,\nPresidencia,Luis,Mecánica,')
  assert.deepEqual(rows.map((row) => row.name), ['Ana', 'Luis'])
})
test('rejects missing headers, incomplete rows, and malformed quotation', () => {
  for (const source of [
    '<html>Not found</html>',
    'position,name,degree,photo\nPresidencia,Ana,Civil',
    'position,name,degree,photo\nPresidencia,,Civil,',
    'position,name,degree,photo\nPresidencia,"Ana,Civil,',
    'position,name,degree,photo\nPresidencia,"Ana"extra,Civil,',
  ]) assert.throws(() => parseBoardMembers(source))
})
test('resolves photos under a deployment base and rejects non-web URLs', () => {
  const base = 'https://example.com/chapter/'
  assert.equal(resolveMemberPhoto('images/ana.jpg', base), `${base}images/ana.jpg`)
  assert.equal(resolveMemberPhoto('https://cdn.example.com/ana.jpg', base), 'https://cdn.example.com/ana.jpg')
  assert.equal(resolveMemberPhoto('', base), '')
  assert.equal(resolveMemberPhoto('javascript:alert(1)', base), '')
  assert.equal(resolveMemberPhoto('file:///C:/photo.jpg', base), '')
})
