import Seo, { breadcrumbLd } from '../lib/Seo.jsx';
import PageHero from '../components/common/PageHero.jsx';
import ContactForm from '../components/forms/ContactForm.jsx';
import { company, contactIntro } from '../data/company.js';

const trail = [{ label: 'Home', to: '/' }, { label: 'Contact Us', to: '/contact' }];

export default function Contact() {
  const { contact } = company;
  const verified = contact.email || contact.phone || contact.address;
  return (
    <>
      <Seo path="/contact" jsonLd={[breadcrumbLd(trail)]} />
      <PageHero trail={trail} eyebrow="Contact Us" title="Let’s Build Better Infrastructure Together" image={{ src: 'cctv-inspection-van-crew', alt: 'Field crew and CCTV inspection van on a residential street' }} />
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">Discuss your project</p>
            <p className="text-lg">{contactIntro}</p>
            <p className="mt-8 border-l-4 border-innov pl-5 font-display font-bold text-navy">SYLOG Engineering<br /><span className="font-medium text-corp">A SYLOG Group Company</span><br /><span className="font-medium italic text-eng">{company.tagline}</span></p>
            {verified && (
              <address className="mt-8 space-y-2 not-italic">
                {contact.address && <p>{contact.address}</p>}
                {contact.phone && <p><a className="font-semibold text-eng hover:underline" href={`tel:${contact.phone}`}>{contact.phone}</a></p>}
                {contact.email && <p><a className="font-semibold text-eng hover:underline" href={`mailto:${contact.email}`}>{contact.email}</a></p>}
              </address>
            )}
          </div>
          <div className="lg:col-span-7"><ContactForm /></div>
        </div>
        {contact.mapEmbedUrl && (
          <div className="container-site mt-16">
            <iframe title="SYLOG Engineering location" src={contact.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-96 w-full border-0" />
          </div>
        )}
      </section>
    </>
  );
}
