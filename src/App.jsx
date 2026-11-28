import { useEffect } from 'react';
import AdviceStrip from './components/AdviceStrip.jsx';
import Contact from './components/Contact.jsx';
import ContentShowcase from './components/ContentShowcase.jsx';
import CtaBox from './components/CtaBox.jsx';
import Devices from './components/Devices.jsx';
import Faq from './components/Faq.jsx';
import Features from './components/Features.jsx';
import Footer from './components/Footer.jsx';
import Guides from './components/Guides.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Highlights from './components/Highlights.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Knowledge from './components/Knowledge.jsx';
import Link from './components/Link.jsx';
import Pricing from './components/Pricing.jsx';
import Reviews from './components/Reviews.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import VodShowcase from './components/VodShowcase.jsx';
import { SPORTS_SHOWCASE } from './config/site.js';
import LegalPage, { LEGAL } from './pages/LegalPage.jsx';
import PlanPage from './pages/PlanPage.jsx';
import PricingPage from './pages/PricingPage.jsx';
import TrialPage from './pages/TrialPage.jsx';
import CtaButtons from './components/CtaButtons.jsx';
import { DURATIONS } from './config/site.js';
import { useLocation, useScrollOnNavigate } from './lib/router.js';
import GuidePage, { GuideHub } from './pages/GuidePage.jsx';
import { SEO_BY_PATH } from './config/seo-pages.js';
import { updateHead } from './lib/seo.js';



// Eigene Seiten (indexierbar)
const PAGES = {
  '/testen': { title: 'Kostenlos testen – IPTV Nova', Component: TrialPage },
  '/preise': { title: 'Preise & Pakete – IPTV Nova', Component: PricingPage },
};

function Home() {
  return (
    <>
      <Hero />
      <Highlights />
      <VodShowcase showcase={SPORTS_SHOWCASE} id="live-sport" className="sports-showcase" />
      <Pricing />
      <VodShowcase />
      <AdviceStrip />
      <Reviews />
      <Features />
      <HowItWorks />
      <ContentShowcase />
      <Devices />
      <CtaBox />
      <Guides />
      <Knowledge />
      <Faq />
      <Contact />
    </>
  );
}

function NotFound() {
  return (
    <section className="section legal">
      <div className="container container-narrow">
        <p className="eyebrow">Fehler 404</p>
        <h1>Seite nicht gefunden</h1>
        <p>Die angeforderte Seite existiert nicht oder wurde verschoben.</p>
        <CtaButtons />
        <p>
          <Link href="/" className="text-link">
            Zur Startseite
          </Link>
        </p>
      </div>
    </section>
  );
}

export default function App({ initialPath = '/' }) {
  const loc = useLocation(initialPath);
  useScrollOnNavigate(loc);

  const legal = LEGAL[loc.path];
  const planSlug = loc.path.startsWith('/plan/') ? loc.path.slice(6) : null;
  const plan = planSlug ? DURATIONS.find((d) => d.slug === planSlug) : null;
  const page = PAGES[loc.path] || (plan ? { title: `${plan.name} bestellen – IPTV Nova`, Component: null } : null);
  const isHome = loc.path === '/';
  const guide = SEO_BY_PATH[loc.path];


  useEffect(() => {
    updateHead(loc.path);
    if (legal) document.title = `${legal.title} – IPTV Nova`;
    else if (!isHome && !page && !guide && loc.path !== '/ratgeber') document.title = 'Seite nicht gefunden – IPTV Nova';
  }, [loc.path]);

  return (
    <>
      <Header />
      <main id="main">
        {isHome ? <Home /> : guide ? <GuidePage key={guide.path} page={guide} /> : loc.path === '/ratgeber' ? <GuideHub /> : plan ? <PlanPage key={`${plan.slug}${loc.search}`} plan={plan} search={loc.search} /> : page ? <page.Component /> : legal ? <LegalPage page={legal} /> : <NotFound />}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
