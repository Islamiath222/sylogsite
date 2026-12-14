import { Link, useParams } from 'react-router-dom';
import Seo from '../lib/Seo.jsx';
import PageHero from '../components/common/PageHero.jsx';
import CTASection from '../components/common/CTASection.jsx';
import Img from '../lib/Img.jsx';
import NotFound from './NotFound.jsx';
import { articles } from '../data/articles.js';
import { getService } from '../data/services.js';

export default function ArticleDetail() {
  const { slug } = useParams();
  const a = articles.find((x) => x.slug === slug && x.published);
  if (!a) return <NotFound />;
  const related = (a.relatedServices || []).map(getService).filter(Boolean);
  return (
    <>
      <Seo path={`/insights/${a.slug}`} title={`${a.title} – SYLOG Engineering`} description={a.summary} />
      <PageHero
        trail={[{ label: 'Home', to: '/' }, { label: 'Insights', to: '/insights' }, { label: a.title, to: `/insights/${a.slug}` }]}
        eyebrow={new Date(a.date).toLocaleDateString('en-US', { dateStyle: 'long' })}
        title={a.title}
        lede={`By ${a.author}`}
      />
      <article className="section">
        <div className="container-site max-w-3xl">
          <p className="text-xl font-medium text-navy">{a.summary}</p>
          {a.image && <Img name={a.image.src} alt={a.image.alt} className="my-10 aspect-[16/9] w-full object-cover" />}
          <div className="prose-sylog">{a.body.map((p, i) => <p key={i}>{p}</p>)}</div>
          {related.length > 0 && (
            <div className="mt-12 border-t border-corp-line pt-8">
              <p className="eyebrow mb-3">Related services</p>
              <ul className="flex flex-wrap gap-3">
                {related.map((s) => <li key={s.slug}><Link className="inline-block border border-navy/20 px-4 py-2 font-display text-sm font-bold text-navy hover:border-eng hover:text-eng" to={`/services/${s.slug}`}>{s.navTitle}</Link></li>)}
              </ul>
            </div>
          )}
        </div>
      </article>
      <CTASection />
    </>
  );
}
