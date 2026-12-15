'use client';
import { useRef } from 'react';

export default function BodyEditor({ defaultValue = '' }) {
  const ref = useRef(null);

  function lineStart(prefix) {
    const el = ref.current; if (!el) return;
    const s = el.selectionStart, v = el.value;
    const start = s === 0 ? 0 : v.lastIndexOf('\n', s - 1) + 1;
    el.value = v.slice(0, start) + prefix + v.slice(start);
    el.focus(); el.setSelectionRange(s + prefix.length, s + prefix.length);
  }
  function wrapSel(a, b) {
    const el = ref.current; if (!el) return;
    const s = el.selectionStart, e = el.selectionEnd, v = el.value;
    el.value = v.slice(0, s) + a + v.slice(s, e) + b + v.slice(e);
    el.focus(); el.setSelectionRange(s + a.length, e + a.length);
  }

  return (
    <div>
      <label htmlFor="post-body">Article</label>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '6px 0' }}>
        <button type="button" className="mini" onClick={() => lineStart('## ')}>Header</button>
        <button type="button" className="mini" onClick={() => lineStart('### ')}>Smaller header</button>
        <button type="button" className="mini" onClick={() => lineStart('- ')}>Bullet</button>
        <button type="button" className="mini" onClick={() => lineStart('> ')}>Pull quote</button>
        <button type="button" className="mini" onClick={() => wrapSel('**', '**')}>Bold</button>
      </div>
      <textarea id="post-body" ref={ref} name="body" rows={18} defaultValue={defaultValue} />
      <p className="muted" style={{ fontSize: 13, marginTop: 6 }}>
        Click in a line, then press a button. Leave a blank line between paragraphs. A picture goes on its own line as ![caption](image-link).
        Headers automatically build the “In this article” list.
      </p>
    </div>
  );
}
