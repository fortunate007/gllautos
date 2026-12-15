'use client';
export default function PrintButton() {
  return <button type="button" className="btn ol sm" onClick={() => window.print()}>Print this article</button>;
}
