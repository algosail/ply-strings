# @plylang/strings

String operations: prefix/suffix checks, trimming, padding, splitting, slicing, search, replacement, and Unicode code-point helpers.

- [Format](#plylangstringsformat)

### Words

#### `.def length ( Str -- Num ) ;`

Number of UTF-16 code units in the string.

```ply
"hello" length  ' => 5
"" length       ' => 0
```

#### `.def isEmpty ( Str -- Bool ) ;`

True when the string is empty.

```ply
"" isEmpty   ' => true
"a" isEmpty  ' => false
```

#### `.def contains ( Str Str -- Bool ) ;`

True when the lower string contains the upper substring.

```ply
"hello world" "world" contains  ' => true
"hello world" "mars" contains   ' => false
```

#### `.def startsWith ( Str Str -- Bool ) ;`

True when the lower string starts with the upper prefix.

```ply
"foobar" "foo" startsWith  ' => true
"foobar" "bar" startsWith  ' => false
```

#### `.def endsWith ( Str Str -- Bool ) ;`

True when the lower string ends with the upper suffix.

```ply
"foobar" "bar" endsWith  ' => true
"foobar" "foo" endsWith  ' => false
```

#### `.def split ( Str Str -- ( Array Str ) ) ;`

Splits the lower string on every occurrence of the upper delimiter.

```ply
"a,b,c" "," split  ' => < "a" "b" "c" >
```

#### `.def stripPrefix ( Str Str -- ( Maybe Str ) ) ;`

Removes the upper prefix from the lower string, returning Nothing if absent.

```ply
"foobar" "foo" stripPrefix  ' => "bar" Just
"foobar" "baz" stripPrefix  ' => Nothing
```

#### `.def stripSuffix ( Str Str -- ( Maybe Str ) ) ;`

Removes the upper suffix from the lower string, returning Nothing if absent.

```ply
"foobar" "bar" stripSuffix  ' => "foo" Just
"foobar" "baz" stripSuffix  ' => Nothing
```

#### `.def toLower ( Str -- Str ) ;`

Converts the string to lowercase.

```ply
"AbC" toLower  ' => "abc"
```

#### `.def toUpper ( Str -- Str ) ;`

Converts the string to uppercase.

```ply
"AbC" toUpper  ' => "ABC"
```

#### `.def trim ( Str -- Str ) ;`

Trims leading and trailing whitespace.

```ply
"  hi \n" trim  ' => "hi"
```

#### `.def trimStart ( Str -- Str ) ;`

Trims leading whitespace.

```ply
"  \t\nhi  " trimStart  ' => "hi  "
```

#### `.def trimEnd ( Str -- Str ) ;`

Trims trailing whitespace.

```ply
"  hi \t\n" trimEnd  ' => "  hi"
```

#### `.def padStart ( Str Num Str -- Str ) ;`

Pads the start of the string with the pad string up to targetLength code units.

```ply
"5" 3 "0" padStart  ' => "005"
```

#### `.def padEnd ( Str Num Str -- Str ) ;`

Pads the end of the string with the pad string up to targetLength code units.

```ply
"5" 3 "0" padEnd  ' => "500"
```

#### `.def repeat ( Str Num -- Str ) ;`

Repeats the string count times; returns empty string for non-integer or non-positive counts.

```ply
"ab" 3 repeat  ' => "ababab"
"ab" 0 repeat  ' => ""
```

#### `.def slice ( Str Num Num -- Str ) ;`

Returns the substring from start (inclusive) to end (exclusive).

```ply
"hello" 1 4 slice  ' => "ell"
```

#### `.def take ( Str Num -- Str ) ;`

Keeps the first n code units of the string.

```ply
"hello" 2 take  ' => "he"
```

#### `.def skip ( Str Num -- Str ) ;`

Drops the first n code units of the string.

```ply
"hello" 2 skip  ' => "llo"
```

#### `.def splitAt ( Str Num -- Str Str ) ;`

Splits the string at code-unit index into prefix (lower) and suffix (upper).

```ply
"hello" 2 splitAt  ' => "he" "llo"
```

#### `.def takeWhile ( Str ( Str -- Bool ) -- Str ) ;`

Keeps the longest leading prefix of Unicode characters satisfying the predicate.

```ply
"aaabaa" [ "a" equal ] takeWhile  ' => "aaa"
"😀😀a😀" [ "😀" equal ] takeWhile    ' => "😀😀"
```

#### `.def skipWhile ( Str ( Str -- Bool ) -- Str ) ;`

Drops the longest leading prefix of Unicode characters satisfying the predicate.

```ply
"aaabaa" [ "a" equal ] skipWhile  ' => "baa"
"😀😀a😀" [ "😀" equal ] skipWhile    ' => "a😀"
```

#### `.def lines ( Str -- ( Array Str ) ) ;`

Splits the string on LF or CRLF line endings; returns an empty array for an empty string.

```ply
"a\nb\nc" lines  ' => < "a" "b" "c" >
"" lines         ' => <>
```

#### `.def words ( Str -- ( Array Str ) ) ;`

Splits the string on whitespace, filtering out empty strings.

```ply
"  a \t b\nc  " words  ' => < "a" "b" "c" >
"" words               ' => <>
```

#### `.def charAt ( Str Num -- ( Maybe Str ) ) ;`

Safe code-unit lookup at index.

```ply
"hello" 1 charAt  ' => "e" Just
"hello" 9 charAt  ' => Nothing
```

#### `.def indexOf ( Str Str -- ( Maybe Num ) ) ;`

First index of the upper substring in the lower string.

```ply
"banana" "na" indexOf  ' => 2 Just
"banana" "xy" indexOf  ' => Nothing
```

#### `.def indexOfFrom ( Str Str Num -- ( Maybe Num ) ) ;`

First index of the middle substring in the lower string starting at or after startIndex.

```ply
"banana" "na" 3 indexOfFrom  ' => 4 Just
"banana" "na" 5 indexOfFrom  ' => Nothing
```

#### `.def lastIndexOf ( Str Str -- ( Maybe Num ) ) ;`

Last index of the upper substring in the lower string.

```ply
"banana" "na" lastIndexOf  ' => 4 Just
"banana" "xy" lastIndexOf  ' => Nothing
```

#### `.def reverse ( Str -- Str ) ;`

Reverses the string by Unicode code points.

```ply
"abc" reverse  ' => "cba"
```

#### `.def replace ( Str Str Str -- Str ) ;`

Replaces the first occurrence of the middle substring with the top string.

```ply
"a,b,c" "," "-" replace  ' => "a-b,c"
```

#### `.def replaceAll ( Str Str Str -- Str ) ;`

Replaces every occurrence of the middle substring with the top string.

```ply
"a,b,c" "," "-" replaceAll  ' => "a-b-c"
```

#### `.def joinWith ( ( Array Str ) Str -- Str ) ;`

Joins an array of strings with the given separator.

```ply
< "a" "b" "c" > "-" joinWith  ' => "a-b-c"
```

#### `.def firstCodePoint ( Str -- Num ) ;`

First Unicode code point of the string, or 0 when empty.

```ply
"A" firstCodePoint  ' => 65
"" firstCodePoint   ' => 0
```

#### `.def toChars ( Str -- ( Array Str ) ) ;`

Splits the string into Unicode code-point strings.

```ply
"a漢b" toChars  ' => < "a" "漢" "b" >
```

#### `.def fromCodePoint ( Num -- Str ) ;`

Builds a single-code-point string, or empty string when out of range.

```ply
65 fromCodePoint  ' => "A"
-1 fromCodePoint  ' => ""
```

#### `.def toCodePoints ( Str -- ( Array Num ) ) ;`

Splits the string into an array of Unicode code points.

```ply
"a漢😀" toCodePoints  ' => < 97 28450 128512 >
```

#### `.def fromCodePoints ( ( Array Num ) -- Str ) ;`

Builds a string from an array of valid Unicode code points.

```ply
< 97 28450 128512 > fromCodePoints  ' => "a漢😀"
```

### Re-exports

- [Format](#plylangstringsformat): `Display`, `display`, `fmt`, `fmt2`, `fmt3`, `fmt4`, `fmtAll`

---

## @plylang/strings/Format

Human-readable Display formatting and template string interpolation with sequential `{}` and positional `{0}`/`{1}` placeholders.

### Classes

#### `.class Display a ;`

Human-readable string conversion (unlike Show, Str is returned unquoted and Int has no trailing `n`).

- `.display ( Display a => a -- Str )`

### Instances

- `Display Str`
- `Display Num`
- `Display Int`
- `Display Bool`

### Words

#### `.def fmtAll ( ( Array Str ) Str -- Str ) ;`

Formats a template string using an array of string arguments.
Supports `{}` (sequential), `{0}`/`{1}` (0-based positional, reusable/reorderable), and `{{`/`}}` escapes.

#### `.def fmt ( Display a => a Str -- Str ) ;`

Formats a template string with 1 Display argument from below the template.

#### `.def fmt2 ( Display a, Display b => a b Str -- Str ) ;`

Formats a template string with 2 Display arguments from below the template (bottom = {0}, top = {1}).

#### `.def fmt3 ( Display a, Display b, Display c => a b c Str -- Str ) ;`

Formats a template string with 3 Display arguments from below the template (bottom = {0} .. top = {2}).

#### `.def fmt4 ( Display a, Display b, Display c, Display d => a b c d Str -- Str ) ;`

Formats a template string with 4 Display arguments from below the template (bottom = {0} .. top = {3}).

```ply
404 "Ошибка {}" fmt                    ' => "Ошибка 404"
"alice" "/people/{}" fmt               ' => "/people/alice"
1 10 "[{} / {}]" fmt2                  ' => "[1 / 10]"
1 10 "{1} of {0}" fmt2                 ' => "10 of 1"
"hi" 0 "{0} = {0}" fmt2                ' => "hi = hi"
42 true 7n "n={} ok={} id={}" fmt3     ' => "n=42 ok=true id=7"
"a" "b" "c" "d" "{}-{}-{}-{}" fmt4     ' => "a-b-c-d"
< "a" "b" "c" > "{} + {} = {}" fmtAll  ' => "a + b = c"
```

