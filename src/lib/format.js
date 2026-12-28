export function hostOf(url) {
  try {
    return new URL(url).host
  } catch {
    return ''
  }
}

export const linesOf = (text) => (text ?? '').split('\n').map((line) => line.trim()).filter(Boolean)
