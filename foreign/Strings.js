export function str_length(s) {
  return s.length
}

export function str_contains(haystack, needle) {
  return haystack.includes(needle)
}

export function str_starts_with(s, prefix) {
  return s.startsWith(prefix)
}

export function str_ends_with(s, suffix) {
  return s.endsWith(suffix)
}

export function str_split(s, sep) {
  return s.split(sep)
}

export function str_strip_prefix(s, prefix, just, nothing) {
  return s.startsWith(prefix) ? just(s.slice(prefix.length)) : nothing
}

export function str_strip_suffix(s, suffix, just, nothing) {
  return s.endsWith(suffix) ? just(s.slice(0, s.length - suffix.length)) : nothing
}

export function str_to_lower(s) {
  return s.toLowerCase()
}

export function str_to_upper(s) {
  return s.toUpperCase()
}

export function str_trim(s) {
  return s.trim()
}

export function str_trim_start(s) {
  return s.trimStart()
}

export function str_trim_end(s) {
  return s.trimEnd()
}

export function str_pad_start(s, targetLength, padString) {
  if (!Number.isFinite(targetLength) || targetLength <= s.length) return s
  return s.padStart(targetLength, padString)
}

export function str_pad_end(s, targetLength, padString) {
  if (!Number.isFinite(targetLength) || targetLength <= s.length) return s
  return s.padEnd(targetLength, padString)
}

export function str_repeat(s, count) {
  if (!Number.isInteger(count) || count <= 0) return ''
  return s.repeat(count)
}

export function str_slice(s, start, end) {
  return s.slice(start, end)
}

export function str_char_at(s, index, just, nothing) {
  if (!Number.isInteger(index) || index < 0 || index >= s.length) return nothing
  return just(s[index])
}

export function str_index_of_from(haystack, needle, fromIndex, just, nothing) {
  if (!Number.isInteger(fromIndex) || fromIndex < 0 || fromIndex > haystack.length) return nothing
  const i = haystack.indexOf(needle, fromIndex)
  return i === -1 ? nothing : just(i)
}

export function str_last_index_of(haystack, needle, just, nothing) {
  const i = haystack.lastIndexOf(needle)
  return i === -1 ? nothing : just(i)
}

export function str_replace(s, from, to) {
  return s.replace(from, to)
}

export function str_replace_all(s, from, to) {
  return s.replaceAll(from, to)
}

export function str_code_point_at(s) {
  const code = s.codePointAt(0)
  return code == null ? 0 : code
}

export function str_to_chars(s) {
  return [...s]
}

export function str_from_code_point(code) {
  if (!Number.isInteger(code) || code < 0 || code > 0x10ffff) return ''
  return String.fromCodePoint(code)
}

export function str_to_code_points(s) {
  const out = []
  for (const ch of s) out.push(ch.codePointAt(0))
  return out
}

export function str_from_code_points(codes) {
  let out = ''
  for (let i = 0; i < codes.length; i++) {
    const code = codes[i]
    if (Number.isInteger(code) && code >= 0 && code <= 0x10ffff) {
      out += String.fromCodePoint(code)
    }
  }
  return out
}
