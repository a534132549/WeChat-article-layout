export function smartFormat(text: string): string {
  if (!text) return '';

  let formatted = text;

  // 1. Add spaces between Chinese characters and English letters/numbers (Pangu spacing)
  formatted = formatted.replace(/([\u4e00-\u9fa5])([a-zA-Z0-9])/g, '$1 $2');
  formatted = formatted.replace(/([a-zA-Z0-9])([\u4e00-\u9fa5])/g, '$1 $2');

  // 2. Remove multiple empty lines (more than 2)
  formatted = formatted.replace(/\n{3,}/g, '\n\n');

  // 3. Ensure space after list markers and headers (basic markdown cleanup)
  formatted = formatted.replace(/^([#]+)([^#\s])/gm, '$1 $2');
  formatted = formatted.replace(/^([*+-])([^ \s])/gm, '$1 $2');

  // 4. Remove trailing spaces on each line
  formatted = formatted.replace(/[ \t]+$/gm, '');

  return formatted;
}
