import { Link } from 'react-router-dom';
import Seo from '../lib/Seo.jsx';
import PageHero from '../components/common/PageHero.jsx';
import CTASection from '../components/common/CTASection.jsx';
import Img from '../lib/Img.jsx';
import Button from '../components/common/Button.jsx';
import { articles } from '../data/articles.js';

export default function Insights() {
  const list = articles.filter((a) => a.published).sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <Seo path="/insights" />
      <PageHero trail={[{ label: 'Home', to: '/' }, { label: 'Insights', to: '/insights' }]} eyebrow="Insights" title="Engineering insights" lede="Perspectives on infrastructure condition assessment and asset management." />
      <section className="section">
        <div className="container-site">
          {list.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {list.map((a) => (
                <article key={a.slug} className="group relative">
                  {a.image && <Img name={a.image.src} alt={a.image.alt} sizes="(min-width:1024px) 30vw, 100vw" className="aspect-[16/10] w-full object-cover" />}
                  <p className="eyebrow mt-5">{new Date(a.date).toLocaleDateString('en-US', { dateStyle: 'long' })}</p>
                  <h2 className="mt-2 !text-xl"><Link to={`/insights/${a.slug}`} className="after:absolute after:inset-0">{a.title}</Link></h2>
                  <p className="mt-2 text-[0.96rem]">{a.summary}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="max-w-3xl border-l-4 border-innov bg-corp-light p-8 sm:p-10">
              <p className="eyebrow">Publications</p>
              <h2 className="mt-3 !text-2xl sm:!text-3xl">Technical articles coming soon</h2>
              <p className="mt-4 text-base leading-relaxed text-corp">
                Our engineering team is preparing technical briefs and perspectives on condition assessment, risk-based asset management, and infrastructure analytics. Explore our Technology &amp; Innovation page or contact us to discuss a specific topic.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Button to="/technology" variant="dark">Technology &amp; Innovation</Button>
                <Link to="/contact" className="inline-flex items-center border border-navy/25 px-5 py-3 font-display text-sm font-bold text-navy transition-colors hover:border-eng hover:text-eng">
                  Contact Us
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
      <CTASection />
    </>
  );
}
