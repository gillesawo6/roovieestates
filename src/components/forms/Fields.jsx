import { useId } from 'react';
import { Link } from 'react-router-dom';
import { Paperclip } from 'lucide-react';
import { routes } from '../../data/site';
import { CALLING_CODES } from './countries';

export function Field({ label, name, type = 'text', required, error, hint, as = 'input', autoComplete, ...rest }) {
  const id = useId();
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  const Tag = as;
  return (
    <div className={`field ${error ? 'field--invalid' : ''}`}>
      <label className="field__label" htmlFor={id}>
        {label}
        {required && (
          <span className="req" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <Tag
        id={id}
        name={name}
        type={as === 'input' ? type : undefined}
        className="field__input"
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={[error && errId, hint && hintId].filter(Boolean).join(' ') || undefined}
        autoComplete={autoComplete}
        {...rest}
      />
      {hint && (
        <p className="field__hint" id={hintId}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field__error" id={errId}>
          {error}
        </p>
      )}
    </div>
  );
}

export function PhoneField({ error, required = true }) {
  const id = useId();
  const errId = `${id}-err`;
  return (
    <fieldset className={`field ${error ? 'field--invalid' : ''}`} style={{ border: 0, padding: 0, margin: 0 }}>
      <legend className="field__label">
        Phone number
        {required && (
          <span className="req" aria-hidden="true">
            *
          </span>
        )}
      </legend>
      <div className="phone-field">
        <label className="visually-hidden" htmlFor={`${id}-cc`}>
          Country calling code
        </label>
        <select id={`${id}-cc`} name="Country_Code" className="field__input" defaultValue="+237" autoComplete="tel-country-code">
          {CALLING_CODES.map(([country, code]) => (
            <option key={country} value={code}>
              {country} ({code})
            </option>
          ))}
        </select>
        <label className="visually-hidden" htmlFor={id}>
          Phone number
        </label>
        <input
          id={id}
          name="Phone_Number"
          type="tel"
          inputMode="tel"
          className="field__input"
          placeholder="6XX XX XX XX"
          autoComplete="tel-national"
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
        />
      </div>
      {error && (
        <p className="field__error" id={errId}>
          {error}
        </p>
      )}
    </fieldset>
  );
}

export function FileField({ name, label, accept, hint, error, fileName, onChange, required }) {
  const id = useId();
  const errId = `${id}-err`;
  return (
    <div className={`field ${error ? 'field--invalid' : ''}`}>
      <span className="field__label" id={`${id}-label`}>
        {label}
        {required && (
          <span className="req" aria-hidden="true">
            *
          </span>
        )}
      </span>
      <div className="file-field">
        <span className="chip-icon" aria-hidden="true">
          <Paperclip size={20} />
        </span>
        <span className="file-field__text">
          <strong>{fileName || 'Choose a file'}</strong>
          <span className="muted">{hint}</span>
        </span>
        <input
          id={id}
          type="file"
          name={name}
          accept={accept}
          required={required}
          onChange={onChange}
          aria-labelledby={`${id}-label`}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
        />
      </div>
      {error && (
        <p className="field__error" id={errId}>
          {error}
        </p>
      )}
    </div>
  );
}

export function Consent({ error }) {
  const id = useId();
  return (
    <div>
      <div className="consent">
        <input id={id} type="checkbox" name="Privacy_Policy" value="Agreed" required aria-invalid={error ? true : undefined} />
        <label htmlFor={id}>
          I consent to the collection, use, storage, and processing of my personal and, where applicable, health-related
          information, including any data I submit on behalf of others, for the purpose of evaluating or fulfilling my
          request made through this form. I understand this will be handled in accordance with the{' '}
          <Link to={routes.privacy} className="inline-link">
            Privacy Notice
          </Link>
          .
        </label>
      </div>
      {error && <p className="field__error">{error}</p>}
    </div>
  );
}

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
export const isPhone = (v) => v.replace(/[^\d]/g, '').length >= 6;
