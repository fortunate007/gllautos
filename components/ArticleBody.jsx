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
//   ## Header        ### Smaller header        - bullet        **bold**        [text](link)        ![](image-link)
export default function ArticleBody({ text }) {
  const out = [];
  let para = [], list = [];
  const flushPara = () => { if (para.length) { out.push(<p key={out.length}>{inline(para.join(' '), out.length)}</p>); para = []; } };
  const flushList = () => { if (list.length) { out.push(<ul key={out.length}>{list.map((t, i) => <li key={i}>{inline(t, `l${i}`)}</li>)}</ul>); list = []; } };
  for (const raw of String(text || '').replace(/\r/g, '').split('\n')) {
    const line = raw.trim();
    let m;
    if (!line) { flushPara(); flushList(); continue; }
    if ((m = line.match(/^#{3,}\s+(.+)$/))) { flushPara(); flushList(); out.push(<h3 key={out.length}>{m[1]}</h3>); continue; }
    if ((m = line.match(/^#{1,2}\s+(.+)$/))) { flushPara(); flushList(); out.push(<h2 key={out.length}>{m[1]}</h2>); continue; }
    if ((m = line.match(/^[-*]\s+(.+)$/))) { flushPara(); list.push(m[1]); continue; }
    if ((m = line.match(/^!\[([^\]]*)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)$/))) { flushPara(); flushList(); out.push(<img key={out.length} src={m[2]} alt={m[1]} loading="lazy" />); continue; }
    flushList();
    para.push(line);
  }
  flushPara(); flushList();
  return <div className="blog-body">{out}</div>;
}
