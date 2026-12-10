import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail } from 'lucide-react';
import { business } from '../../data/site';
import { Button } from '../ui/Button';
import { Consent, Field, FileField, PhoneField, isEmail, isPhone } from './Fields';
import { submitForm } from './submit';

const ACCEPT = '.doc,.docx,.pdf,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const MAX_BYTES = 10 * 1024 * 1024;

/** Careers application — same fields as the existing "Careers Form". */
export function CareersForm() {
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [fileName, setFileName] = useState('');
  const [status, setStatus] = useState({ state: 'idle' });

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = formRef.current;
    const data = new FormData(form);
    const v = (k) => String(data.get(k) || '').trim();
    const file = data.get('attachment[]');
    const next = {};
    if (!v('First_Name')) next.First_Name = 'Please enter your first name.';
    if (!v('Last_Name')) next.Last_Name = 'Please enter your last name.';
    if (!isEmail(v('Email_Address'))) next.Email_Address = 'Please enter a valid email address, like name@domain.com.';
    if (!isPhone(v('Phone_Number'))) next.Phone_Number = 'Please enter a phone number we can reach you on.';
    if (!v('Position_Applying_For')) next.Position_Applying_For = 'Please tell us which position you are applying for.';
    if (!file || !file.size) next.attachment = 'Please attach your resume.';
    else if (!/\.(docx?|pdf)$/i.test(file.name)) next.attachment = 'Please attach a .doc, .docx or .pdf file.';
    else if (file.size > MAX_BYTES) next.attachment = 'Your file is larger than 10MB. Please attach a smaller file.';
    if (!data.get('Privacy_Policy')) next.Privacy_Policy = 'Please tick the box to let us use your details to review your application.';
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus({ state: 'idle' });
      const first = Object.keys(next)[0];
      form.elements.namedItem(first === 'attachment' ? 'attachment[]' : first)?.focus();
      return;
    }

    setStatus({ state: 'sending' });
    try {
      const result = await submitForm('careers', data, {
        subject: `Career application: ${v('Position_Applying_For')} — ${v('First_Name')} ${v('Last_Name')}`,
        summaryLines: [
          `Name: ${v('First_Name')} ${v('Last_Name')}`,
          `Email: ${v('Email_Address')}`,
          `Phone: ${v('Country_Code')} ${v('Phone_Number')}`,
          `Position applying for: ${v('Position_Applying_For')}`,
          '',
          v('Message'),
          '',
          `(Please attach your resume: ${file.name})`,
        ],
      });
      if (result.mode === 'sent') {
        form.reset();
        setFileName('');
      }
      setStatus({ state: result.mode });
    } catch (err) {
      setStatus({ state: 'error', message: err.message });
    }
  };

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate encType="multipart/form-data">
      <p className="field__hint">Fields marked * are required.</p>
      <div className="form__row">
        <Field label="First name" name="First_Name" required autoComplete="given-name" error={errors.First_Name} />
        <Field label="Last name" name="Last_Name" required autoComplete="family-name" error={errors.Last_Name} />
      </div>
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
        label="Position applying for"
        name="Position_Applying_For"
        required
        placeholder="Enter position applying for here"
        error={errors.Position_Applying_For}
      />
      <FileField
        name="attachment[]"
        label="Attach resume"
        accept={ACCEPT}
        required
        hint="Accepted file formats: .doc, .docx, .pdf · Max: 10MB"
        fileName={fileName}
        error={errors.attachment}
        onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
      />
      <Field label="Message" name="Message" as="textarea" placeholder="Enter your message here" />
      <Consent error={errors.Privacy_Policy} />

      <div role="status" aria-live="polite">
        {status.state === 'sent' && (
          <p className="form-status form-status--success">
            <CheckCircle2 size={18} aria-hidden="true" /> Thank you — your application has been sent.
          </p>
        )}
        {status.state === 'email' && (
          <p className="form-status form-status--info">
            <Mail size={18} aria-hidden="true" />
            <span>
              Your email app should now open with your application details. <strong>Attach your resume</strong> to the email,
              then press send. If nothing opened, email{' '}
              <a className="inline-link" href={business.email.href}>
                {business.email.display}
              </a>
              .
            </span>
          </p>
        )}
        {status.state === 'error' && (
          <p className="form-status form-status--error">
            <AlertCircle size={18} aria-hidden="true" />
            <span>Sorry, your application could not be sent ({status.message}). Please try again.</span>
          </p>
        )}
      </div>

      <div>
        <Button type="submit" variant="gold" magnetic disabled={status.state === 'sending'}>
          {status.state === 'sending' ? 'Sending…' : 'Send application'}
        </Button>
      </div>
    </form>
  );
}
