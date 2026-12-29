const UA_CODE = '380';
const MAX_DIGITS = 15;

/**
 * Formats a phone as it is typed. Ukrainian numbers look like `+38 (067) 123-45-67`,
 * and may be typed from `0`. Other countries stay as `+48512345678`.
 * A separator appears only once a digit follows it, otherwise backspace would get stuck on it.
 */
export function formatPhone(text: string): string {
  let digits = text.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    digits = `38${digits}`;
  }
  if (!digits) {
    return '';
  }
  if (!digits.startsWith(UA_CODE)) {
    return `+${digits.slice(0, MAX_DIGITS)}`;
  }

  const local = digits.slice(2, 12);
  const [code, a, b, c] = [local.slice(0, 3), local.slice(3, 6), local.slice(6, 8), local.slice(8)];
  return `+38 (${code}${a && `) ${a}`}${b && `-${b}`}${c && `-${c}`}`;
}
