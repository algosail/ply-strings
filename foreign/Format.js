export function str_display_num(n) {
  if (Number.isNaN(n)) return 'NaN'
  if (n === Infinity) return 'Infinity'
  if (n === -Infinity) return '-Infinity'
  return String(n)
}

export function str_display_int(n) {
  return n.toString()
}

export function str_format(args, template) {
  let out = ''
  let auto = 0
  let i = 0
  const len = template.length
  while (i < len) {
    const ch = template[i]
    if (ch === '{') {
      if (i + 1 < len && template[i + 1] === '{') {
        out += '{'
        i += 2
        continue
      }
      const close = template.indexOf('}', i + 1)
      if (close !== -1) {
        const key = template.slice(i + 1, close)
        if (key === '') {
          if (auto < args.length) {
            out += args[auto]
            auto += 1
          } else {
            out += '{}'
          }
          i = close + 1
          continue
        }
        if (/^(0|[1-9][0-9]*)$/.test(key)) {
          const idx = Number(key)
          if (idx < args.length) {
            out += args[idx]
            i = close + 1
            continue
          }
        }
      }
      out += '{'
      i += 1
      continue
    }
    if (ch === '}' && i + 1 < len && template[i + 1] === '}') {
      out += '}'
      i += 2
      continue
    }
    out += ch
    i += 1
  }
  return out
}

export function str_format1(a, template) {
  return str_format([a], template)
}

export function str_format2(a, b, template) {
  return str_format([a, b], template)
}

export function str_format3(a, b, c, template) {
  return str_format([a, b, c], template)
}

export function str_format4(a, b, c, d, template) {
  return str_format([a, b, c, d], template)
}
