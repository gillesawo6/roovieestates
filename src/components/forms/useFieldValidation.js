import { useCallback, useState } from 'react';

/**
 * Inline validation for uncontrolled forms.
 * - On blur: a field is checked once the visitor has typed in it (or it already
 *   showed an error) — tabbing past an empty field never nags.
 * - On change: an existing error disappears the moment the value becomes valid.
 * - On submit: `validateAll` checks everything and focuses the first problem.
 */
export function useFieldValidation(rules) {
  const [errors, setErrors] = useState({});

  const read = (form, name) => {
    const el = form.elements.namedItem(name);
    if (!el) return '';
    if (el.type === 'checkbox') return el.checked;
    if (el.type === 'file') return el.files?.[0] || null;
    return el.value;
  };

  const check = useCallback((form, name) => rules[name]?.(read(form, name)) || '', [rules]);

  const set = (name, msg) =>
    setErrors((prev) => {
      if ((prev[name] || '') === msg) return prev;
      const next = { ...prev };
      if (msg) next[name] = msg;
      else delete next[name];
      return next;
    });

  const onBlur = (e) => {
    const { name, form } = e.target;
    if (!form || !rules[name] || e.target.type === 'file') return;
    const value = read(form, name);
    const empty = value === '' || value === false || value === null;
    if (empty && !errors[name]) return;
    set(name, check(form, name));
  };

  const onChange = (e) => {
    const { name, form } = e.target;
    if (!form || !rules[name]) return;
    if (errors[name] || e.target.type === 'file' || e.target.type === 'checkbox') set(name, check(form, name));
  };

  const validateAll = (form) => {
    const next = {};
    Object.keys(rules).forEach((name) => {
      const msg = check(form, name);
      if (msg) next[name] = msg;
    });
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) form.elements.namedItem(first)?.focus();
    return next;
  };

  return { errors, onBlur, onChange, validateAll, reset: () => setErrors({}) };
}
