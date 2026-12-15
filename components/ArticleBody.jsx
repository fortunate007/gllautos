import { idMaker } from '@/lib/article';

function inline(text, key) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((p, i) => {
    let m;
    if ((m = p.match(/^\*\*([^*]+)\*\*$/))) return <strong key={`${key}-${i}`}>{m[1]}</strong>;
    if ((m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/))) {
      const href = m[2].trim();
      return /^(https?:\/\/|\/|mailto:|tel:)/.test(href) ? <a key={`${key}-${i}`} href={href}>{m[1]}</a> : m[1];
    }
    return p;
  });
}

// Plain-text article format:
//   ## Header    ### Smaller header    - bullet    > pull quote    **bold**    [text](link)    ![caption](image-link)
export default function ArticleBody({ text }) {
  const mk = idMaker();
  const out = [];
  let para = [], list = [], quote = [];
  const flushPara = () => { if (para.length) { out.push(<p key={out.length}>{inline(para.join(' '), out.length)}</p>); para = []; } };
  const flushList = () => { if (list.length) { out.push(<ul key={out.length}>{list.map((t, i) => <li key={i}>{inline(t, `l${i}`)}</li>)}</ul>); list = []; } };
  const flushQuote = () => { if (quote.length) { out.push(<blockquote key={out.length}>{inline(quote.join(' '), out.length)}</blockquote>); quote = []; } };
  const flush = () => { flushPara(); flushList(); flushQuote(); };
  for (const raw of String(text || '').replace(/\r/g, '').split('\n')) {
    const line = raw.trim();
    let m;
    if (!line) { flush(); continue; }
    if ((m = line.match(/^#{3,}\s+(.+)$/))) { flush(); out.push(<h3 id={mk(m[1])} key={out.length}>{m[1]}</h3>); continue; }
    if ((m = line.match(/^#{1,2}\s+(.+)$/))) { flush(); out.push(<h2 id={mk(m[1])} key={out.length}>{m[1]}</h2>); continue; }
    if ((m = line.match(/^>\s?(.*)$/))) { flushPara(); flushList(); quote.push(m[1]); continue; }
    if ((m = line.match(/^[-*]\s+(.+)$/))) { flushPara(); flushQuote(); list.push(m[1]); continue; }
    if ((m = line.match(/^!\[([^\]]*)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)$/))) {
      flush();
      out.push(<figure key={out.length}><img src={m[2]} alt={m[1]} loading="lazy" />{m[1] && <figcaption>{m[1]}</figcaption>}</figure>);
      continue;
    }
    flushList(); flushQuote();
    para.push(line);
  }
  flush();
  return <div className="bp-body">{out}</div>;
}
