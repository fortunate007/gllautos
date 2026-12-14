import ImageField from './ImageField';
import { saveOffer } from '@/app/admin/actions-extra';

export default function OfferForm({ offer }) {
  const v = (k) => offer?.[k] ?? '';
  return (
    <form action={saveOffer} className="form adform">
      {offer && <input type="hidden" name="id" value={offer.id} />}
      <label>Offer title *<input name="title" required defaultValue={v('title')} placeholder="December import deal" /></label>
      <div className="g2">
        <label>Badge<input name="badge" defaultValue={v('badge')} placeholder="e.g. 10% off shipping" /></label>
        <label>Link (optional, a page or website)<input name="link" defaultValue={v('link')} placeholder="/import or https://…" /></label>
        <label>Starts on<input type="date" name="starts_on" defaultValue={v('starts_on')} /></label>
        <label>Ends on<input type="date" name="ends_on" defaultValue={v('ends_on')} /></label>
        <label>Display order (smallest first)<input name="sort" inputMode="numeric" defaultValue={v('sort') === '' ? 0 : v('sort')} /></label>
        <label>Status
          <select name="active" defaultValue={offer ? (offer.active ? '1' : '0') : '1'}>
            <option value="1">Active</option>
            <option value="0">Switched off</option>
          </select>
        </label>
      </div>
      <label>Details<textarea name="description" rows={4} defaultValue={v('description')} /></label>
      <ImageField name="image" label="Offer image" folder="offers" defaultValue={v('image')} />
      <p className="muted" style={{ fontSize: 13 }}>With no link, the button opens WhatsApp with the offer name filled in.</p>
      <button className="btn block">{offer ? 'Save changes' : 'Publish offer'}</button>
    </form>
  );
}
