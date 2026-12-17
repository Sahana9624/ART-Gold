import { useEffect, useId, useRef, useState } from 'react';
import { T, useT } from '../i18n/index.jsx';
import { countIn, RULES, validate } from '../validation.js';

/* Moves focus to the first field with a problem when a form is submitted. */
export function focusFirstInvalid(input) {
  const first = [...input.form.elements].find((element) => element.willValidate && !element.validity.valid);
  if (first === input) input.focus();
}

/* Label, input and inline warning. `rule` names an entry in validation.js: it blocks characters that do not
   belong, and its message is also given to the browser so an invalid form cannot be submitted. */
export default function Field({ label, prefix, helper, multiline, rule, required, className = '', onChange, placeholder, ...props }) {
  const t = useT();
  const id = useId();
  const ref = useRef(null);
  const checked = useRef(false); // true once the visitor has left the field or tried to submit
  const [warning, setWarning] = useState('');
  const Control = multiline ? 'textarea' : 'input';

  useEffect(() => ref.current.setCustomValidity(validate(rule, ref.current.value, required)));

  const handleChange = (event) => {
    const input = event.target;
    let removed = '';
    if (RULES[rule] && !event.nativeEvent.isComposing) {
      const [clean, message] = RULES[rule].clean(input.value);
      if (clean !== input.value) {
        const caret = Math.max(0, input.selectionStart - (input.value.length - clean.length));
        input.value = clean;
        input.setSelectionRange(caret, caret);
      }
      removed = message;
    }
    const problem = validate(rule, input.value, required);
    input.setCustomValidity(problem);
    const showNow = checked.current || (input.value && RULES[rule]?.instant?.(input.value));
    setWarning(removed || (showNow ? problem : ''));
    onChange?.(event);
  };

  const handleBlur = (event) => {
    if (event.target.value) checked.current = true;
    setWarning(checked.current ? validate(rule, event.target.value, required) : '');
  };

  const handleInvalid = (event) => {
    event.preventDefault(); // our own warning replaces the browser's bubble
    checked.current = true;
    setWarning(event.target.validationMessage);
    focusFirstInvalid(event.target);
  };

  return (
    <div className={`field ${multiline ? 'field-multi' : ''} ${warning ? 'field-invalid' : ''} ${className}`}>
      <label htmlFor={id}><T>{label}</T></label>
      <div className="field-box">
        {prefix && <span className="field-prefix">{prefix}</span>}
        <Control ref={ref} id={id} required={required} aria-invalid={Boolean(warning)} aria-describedby={warning ? `${id}-warning` : undefined} onChange={handleChange} onBlur={handleBlur} onInvalid={handleInvalid} {...props} placeholder={placeholder && t(placeholder)} />
      </div>
      {warning && <p className="field-warning" id={`${id}-warning`} role="alert">{t(...countIn(warning))}</p>}
      {helper && <p className="field-helper"><T>{helper}</T></p>}
    </div>
  );
}

export const mobileProps = { rule: 'mobile', type: 'tel', inputMode: 'numeric', autoComplete: 'tel-national', placeholder: '10-digit mobile number' };
export const nameProps = { rule: 'name', autoComplete: 'name', placeholder: 'e.g. Priya Ramesh' };
export const weightProps = { rule: 'weight', inputMode: 'decimal', autoComplete: 'off' };

/* Collects the form values and opens WhatsApp with them pre-filled. Only runs when every field is valid. */
export function submitToWhatsApp(event, url, heading) {
  event.preventDefault();
  const lines = [...new FormData(event.currentTarget)]
    .filter(([key, value]) => key !== 'consent' && String(value).trim())
    .map(([key, value]) => `${key}: ${String(value).trim()}`);
  window.open(url([heading, ...lines].join('\n')), '_blank', 'noopener');
}
