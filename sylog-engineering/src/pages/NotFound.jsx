import Seo from '../lib/Seo.jsx';
import Button from '../components/common/Button.jsx';

export default function NotFound() {
  return (
    <section className="section">
      <Seo path="/404" title="Page not found – SYLOG Engineering" description="The page you requested could not be found." noindex />
      <div className="container-site max-w-2xl text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4">We couldn’t find that page</h1>
        <p className="mt-5">The page may have moved or may not be published yet. Try one of these instead.</p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button to="/" variant="dark">Go to homepage</Button>
          <Button to="/services" variant="outline">Our services</Button>
        </div>
      </div>
    </section>
  );
}
