'use client';
export default function DeleteButton({ label = 'Delete', message = 'Delete this permanently?' }) {
  return <button className="mini danger" onClick={(e) => { if (!confirm(message)) e.preventDefault(); }}>{label}</button>;
}
