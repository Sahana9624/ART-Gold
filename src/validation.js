/* One rule per kind of input.
   clean(text)    -> [allowed text, warning if something had to be removed]
   check(text)    -> error message, or '' when the value is fine (only called for non-empty values)
   empty          -> message when a required field is left blank */
const digitsOnly = (text, max, warning) => {
  const digits = text.replace(/\D/g, '');
  if (digits.length > max) return [digits.slice(0, max), `Only ${max} digits are allowed`];
  return [digits, /[^\d\s+()-]/.test(text) ? warning : ''];
};

/* Accepts pasted or autofilled numbers such as "+91 98765 43210" or "098765 43210". */
const withoutCountryCode = (text) => {
  const digits = text.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return text;
};

const lettersOnly = (max) => (text) => {
  const letters = text.replace(/[^\p{L}\p{M}\u200c\u200d .'-]/gu, '');
  return [letters.slice(0, max), letters === text ? '' : 'Only letters are allowed'];
};

export const RULES = {
  mobile: {
    empty: 'Enter your mobile number',
    clean: (text) => digitsOnly(withoutCountryCode(text), 10, 'Only numbers are allowed'),
    check: (text) => {
      if (!/^[6-9]/.test(text)) return 'Mobile number must start with 6, 7, 8 or 9';
      return text.length < 10 ? `Enter all 10 digits (${text.length} entered)` : '';
    },
    instant: (text) => !/^[6-9]/.test(text), // a wrong first digit is shown straight away
  },
  name: {
    empty: 'Enter your full name',
    clean: lettersOnly(80),
    check: (text) => (text.replace(/[^\p{L}]/gu, '').length < 2 ? 'Enter your full name' : ''),
  },
  city: {
    empty: 'Enter your city',
    clean: lettersOnly(60),
    check: (text) => (text.replace(/[^\p{L}]/gu, '').length < 2 ? 'Enter a valid city name' : ''),
  },
  pin: {
    empty: 'Enter your PIN code',
    clean: (text) => digitsOnly(text, 6, 'Only numbers are allowed'),
    check: (text) => {
      if (text.startsWith('0')) return 'PIN code cannot start with 0';
      return text.length < 6 ? `Enter all 6 digits (${text.length} entered)` : '';
    },
    instant: (text) => text.startsWith('0'),
  },
  weight: {
    empty: 'Enter the weight in grams',
    clean: (text) => {
      const allowed = text.replace(/[^\d.]/g, '');
      const [whole, ...rest] = allowed.split('.');
      const value = whole.slice(0, 5) + (rest.length ? `.${rest.join('').slice(0, 2)}` : '');
      if (allowed !== text.trim()) return [value, 'Only numbers are allowed'];
      return [value, value === allowed ? '' : 'Use up to 5 digits and 2 decimals, e.g. 10.5'];
    },
    check: (text) => (Number(text) > 0 ? '' : 'Weight must be more than 0'),
  },
};

export function validate(rule, value, required) {
  const text = value.trim();
  if (!text) return required ? (RULES[rule]?.empty ?? 'This field is required') : '';
  return RULES[rule]?.check(text) ?? '';
}

/* Splits "Enter all 10 digits (7 entered)" into the translatable text and its number. */
export function countIn(message) {
  const count = message.match(/\((\d+) entered\)/)?.[1];
  return count ? [message.replace(`(${count} `, '({count} '), { count }] : [message];
}
