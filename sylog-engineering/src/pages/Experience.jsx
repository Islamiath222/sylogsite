import { Link } from 'react-router-dom';
import Seo from '../lib/Seo.jsx';
import PageHero from '../components/common/PageHero.jsx';
import CTASection from '../components/common/CTASection.jsx';
import Img from '../lib/Img.jsx';
import Button from '../components/common/Button.jsx';
import { projects, projectCategories } from '../data/projects.js';
import { articles } from '../data/articles.js';

const Field = ({ label, children }) => (children ? (
  <div className="border-t border-corp-line py-5 md:grid md:grid-cols-4 md:gap-6">
    <h3 className="!text-sm uppercase tracking-[0.14em] text-eng">{label}</h3>
    <div className="mt-2 md:col-span-3 md:mt-0">{children}</div>
  </div>
) : null);

export default function Experience() {
  const approved = projects.filter((p) => p.approved);
  const articleList = articles.filter((a) => a.published).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <Seo path="/experience" />
      <PageHero
        trail={[{ label: 'Home', to: '/' }, { label: 'Experience & Insight', to: '/experience' }]}
        eyebrow="Experience & Insight"
        title="Infrastructure experience and engineering insights"
        lede="Representative project qualifications and technical perspectives on condition assessment, asset management, and rehabilitation engineering."
      />

      {/* Experience Section */}
      <section className="section">
        <div className="container-site space-y-16">
          <div>
            <p className="eyebrow">Experience</p>
            <h2 className="mt-3">Representative Infrastructure Experience</h2>
          </div>

          {approved.length > 0 ? (
            projectCategories.filter((c) => approved.some((p) => p.category === c)).map((cat) => (
              <div key={cat}>
                <h3 className="!text-2xl">{cat}</h3>
                <div className="mt-8 space-y-14">
                  {approved.filter((p) => p.category === cat).map((p) => (
                    <article key={p.slug} className="border-t-4 border-navy pt-6">
                      <p className="eyebrow">{p.deliveredBy === 'founder' ? 'Founder experience' : 'Delivered by SYLOG Engineering'}</p>
                      <h4 className="mt-2 !text-2xl">{p.title}</h4>
                      {p.image && <Img name={p.image.src} alt={p.image.alt} className="mt-6 aspect-[16/7] w-full object-cover" />}
                      <div className="mt-6">
                        <Field label="Project background">{p.background}</Field>
                        <Field label="Client challenge">{p.challenge}</Field>
                        <Field label="Scope">{p.scope}</Field>
                        <Field label="Technical approach">{p.approach}</Field>
                        <Field label="Findings">{p.findings}</Field>
                        <Field label="Solutions">{p.solutions}</Field>
                        <Field label="Measurable outcomes">{p.outcomes?.length ? <ul className="list-disc space-y-1 pl-5">{p.outcomes.map((o) => <li key={o}>{o}</li>)}</ul> : null}</Field>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="max-w-3xl border-l-4 border-innov bg-corp-light p-8 sm:p-10">
              <p className="eyebrow">Project Credentials</p>
              <h3 className="mt-3 !text-2xl">Project profiles available upon request</h3>
              <p className="mt-4 text-base leading-relaxed text-corp">
                Representative project summaries and qualification packages are being prepared for publication. Contact our team to request relevant project experience for your infrastructure sector, or explore our core services.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Button to="/contact" variant="dark">Request Qualifications</Button>
                <Link to="/services" className="inline-flex items-center border border-navy/25 px-5 py-3 font-display text-sm font-bold text-navy transition-colors hover:border-eng hover:text-eng">
                  Explore Services
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Insight Section */}
      <section className="section border-t border-corp-line bg-corp-light/50">
        <div className="container-site space-y-12">
          <div>
            <p className="eyebrow">Insight</p>
            <h2 className="mt-3">Engineering Insights</h2>
          </div>

          {articleList.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {articleList.map((a) => (
                <article key={a.slug} className="group relative">
                  {a.image && <Img name={a.image.src} alt={a.image.alt} sizes="(min-width:1024px) 30vw, 100vw" className="aspect-[16/10] w-full object-cover" />}
                  <p className="eyebrow mt-5">{new Date(a.date).toLocaleDateString('en-US', { dateStyle: 'long' })}</p>
                  <h3 className="mt-2 !text-xl"><Link to={`/insights/${a.slug}`} className="after:absolute after:inset-0">{a.title}</Link></h3>
                  <p className="mt-2 text-[0.96rem]">{a.summary}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="max-w-3xl border-l-4 border-navy bg-white p-8 shadow-sm sm:p-10">
              <p className="eyebrow">Publications</p>
              <h3 className="mt-3 !text-2xl">Technical articles coming soon</h3>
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
