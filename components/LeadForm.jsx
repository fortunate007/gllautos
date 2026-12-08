'use client';
import { useActionState } from 'react';
import { submitLead } from '@/app/actions';

export default function LeadForm({ kind, fields = [], carId = '', button = 'Send enquiry' }) {
  const [st, act, pending] = useActionState(submitLead, { ok: false });
  if (st.ok) return <div className="notice ok"><strong>Thank you!</strong> We have your details and will contact you shortly.</div>;
  return (
    <form action={act} className="form">
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="car_id" value={carId} />
      <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <div className="frow2">
        <label>Full name *<input name="name" required maxLength={120} autoComplete="name" /></label>
        <label>Phone / WhatsApp *<input name="phone" required type="tel" inputMode="tel" autoComplete="tel" /></label>
      </div>
      <label>Email<input name="email" type="email" autoComplete="email" /></label>
      {fields.map((f) => (
        <label key={f.name}>{f.label}
          {f.options
            ? <select name={f.name} defaultValue={f.value || ''}><option value="">Select</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
            : <input name={f.name} placeholder={f.placeholder || ''} defaultValue={f.value || ''} />}
        </label>
      ))}
      <label>Message<textarea name="message" rows={4} /></label>
      {st.error && <p className="notice err">{st.error}</p>}
      <button className="btn block" disabled={pending}>{pending ? 'Sending…' : button}</button>
    </form>
  );
}
