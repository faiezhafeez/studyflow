function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function highlightSegments(text, snippets) {
  const usable = [...new Set((snippets || []).filter((item) => typeof item === 'string' && item.trim().length > 1))].sort(
    (a, b) => b.length - a.length
  );
  if (!text || usable.length === 0) return [{ text, marked: false }];

  const pattern = new RegExp(`(${usable.map(escapeRegExp).join('|')})`, 'g');
  const parts = text.split(pattern);
  return parts
    .map((part, index) => ({ text: part, marked: index % 2 === 1 }))
    .filter((part) => part.text !== '');
}
