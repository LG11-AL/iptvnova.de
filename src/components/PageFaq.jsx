import { PAGE_FAQS } from '../config/page-faqs.js';
export default function PageFaq({path}) {
  return <section className="seo-block"><h2>Häufige Fragen</h2>{PAGE_FAQS[path].map(f=><details className="seo-faq" key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>;
}
