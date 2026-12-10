import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail } from 'lucide-react';
import { business } from '../../data/site';
import { Button } from '../ui/Button';
import { Consent, Field, PhoneField, isEmail, isPhone } from './Fields';
import { submitForm } from './submit';

/** Contact form — same fields as the existing "Contact Us Form". */
export function ContactForm({ initialMessage = '' }) {
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle' });

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = formRef.current;
    const data = new FormData(form);
    const v = (k) => String(data.get(k) || '').trim();
    const next = {};
    if (!v('First_Name')) next.First_Name = 'Please enter your first name.';
    if (!v('Last_Name')) next.Last_Name = 'Please enter your last name.';
    if (!v('Address')) next.Address = 'Please enter your address.';
    if (!isEmail(v('Email_Address'))) next.Email_Address = 'Please enter a valid email address, like name@domain.com.';
    if (!isPhone(v('Phone_Number'))) next.Phone_Number = 'Please enter a phone number we can reach you on.';
    if (!data.get('Privacy_Policy')) next.Privacy_Policy = 'Please tick the box to let us use your details to reply.';
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus({ state: 'idle' });
      const first = Object.keys(next)[0];
      form.elements.namedItem(first === 'attachment' ? 'attachment[]' : first)?.focus();
      return;
    }

    setStatus({ state: 'sending' });
    try {
      const result = await submitForm('contact', data, {
        subject: `Website enquiry from ${v('First_Name')} ${v('Last_Name')}`,
        summaryLines: [
          `Name: ${v('First_Name')} ${v('Last_Name')}`,
          `Address: ${v('Address')}`,
          `Email: ${v('Email_Address')}`,
          `Phone: ${v('Country_Code')} ${v('Phone_Number')}`,
          '',
          v('Question_or_Comment'),
        ],
      });
      if (result.mode === 'sent') form.reset();
      setStatus({ state: result.mode });
    } catch (err) {
      setStatus({ state: 'error', message: err.message });
    }
  };

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate aria-describedby="contact-required">
      <p id="contact-required" className="field__hint">
        Fields marked * are required.
      </p>
      <div className="form__row">
        <Field label="First name" name="First_Name" required autoComplete="given-name" error={errors.First_Name} />
        <Field label="Last name" name="Last_Name" required autoComplete="family-name" error={errors.Last_Name} />
      </div>
      <Field label="Address" name="Address" required autoComplete="street-address" placeholder="Enter address here" error={errors.Address} />
      <div className="form__row">
        <Field
          label="Email address"
          name="Email_Address"
          type="email"
          required
          autoComplete="email"
          placeholder="example@domain.com"
          error={errors.Email_Address}
        />
        <PhoneField error={errors.Phone_Number} />
      </div>
      <Field
        label="Question / comment"
        name="Question_or_Comment"
        as="textarea"
        placeholder="Enter your question or comment here"
        defaultValue={initialMessage}
      />
      <Consent error={errors.Privacy_Policy} />

      <div role="status" aria-live="polite">
        {status.state === 'sent' && (
          <p className="form-status form-status--success">
            <CheckCircle2 size={18} aria-hidden="true" /> Thank you — your message has been sent. Our staff will get back to you.
          </p>
        )}
        {status.state === 'email' && (
          <p className="form-status form-status--info">
            <Mail size={18} aria-hidden="true" />
            <span>
              Your email app should now open with your message ready — press send to deliver it. If nothing opened, email{' '}
              <a className="inline-link" href={business.email.href}>
                {business.email.display}
              </a>{' '}
              or call{' '}
              <a className="inline-link" href={business.phone.href}>
                {business.phone.display}
              </a>
              .
            </span>
          </p>
        )}
        {status.state === 'error' && (
          <p className="form-status form-status--error">
            <AlertCircle size={18} aria-hidden="true" />
            <span>
              Sorry, your message could not be sent ({status.message}). Please try again, or call{' '}
              <a className="inline-link" href={business.phone.href}>
                {business.phone.display}
              </a>
              .
            </span>
          </p>
        )}
      </div>

      <div>
        <Button type="submit" variant="gold" magnetic disabled={status.state === 'sending'}>
          {status.state === 'sending' ? 'Sending…' : 'Send message'}
        </Button>
      </div>
    </form>
  );
}
