import { motion } from "motion/react";
import Reveal from "./components/Reveal";
import { softFade, stagger } from "./lib/motion";

const services = [
  { number: "01", title: "Stratégie digitale", description: "Une direction claire pour transformer vos objectifs en expériences utiles." },
  { number: "02", title: "Design & identité", description: "Des interfaces cohérentes, soignées et pensées pour vos clients." },
  { number: "03", title: "Développement web", description: "Des sites rapides, accessibles et conçus pour évoluer avec votre activité." },
];

export default function App() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="L’Ouest Solutions — accueil">
          <span className="brand-mark">L<span>·</span>O</span>
          <span className="brand-name">L’OUEST <b>SOLUTIONS</b></span>
        </a>
        <nav aria-label="Navigation principale">
          <a href="#services">Expertises</a>
          <a href="#approche">Notre approche</a>
          <a className="nav-contact" href="mailto:contact@louestsolutions.com">Parlons de votre projet <span>↗</span></a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <motion.div className="hero-content" variants={stagger} initial="hidden" animate="visible">
          <motion.p className="eyebrow" variants={softFade}>STUDIO DIGITAL · DESIGN · TECHNOLOGIE</motion.p>
          <motion.h1 variants={softFade}>Donnons forme à<br /><span>vos ambitions.</span></motion.h1>
          <motion.p className="hero-copy" variants={softFade}>
            Nous imaginons et construisons des expériences digitales claires,
            élégantes et performantes pour faire avancer votre activité.
          </motion.p>
          <motion.div className="hero-actions" variants={softFade}>
            <a className="button button-primary" href="#services">Découvrir nos expertises <span>↗</span></a>
            <a className="text-link" href="mailto:contact@louestsolutions.com">Discuter d’un projet</a>
          </motion.div>
        </motion.div>
        <motion.div className="hero-orbit" aria-hidden="true" animate={{ rotate: 360 }}
          transition={{ duration: 38, repeat: Infinity, ease: "linear" }}>
          <span className="orbit-core">L’O</span><i className="orbit-dot" />
        </motion.div>
        <div className="hero-index"><span>01</span> / 03</div>
      </section>

      <section className="intro section-wrap" id="approche">
        <Reveal>
          <p className="eyebrow">NOTRE PHILOSOPHIE</p>
          <h2>Le digital doit être<br /><span>un levier, pas une limite.</span></h2>
        </Reveal>
        <Reveal><p className="intro-copy">De la première idée à la mise en ligne, nous réunissons réflexion,
          créativité et précision technique pour créer des solutions qui ont du sens.</p></Reveal>
      </section>

      <section className="services section-wrap" id="services">
        <div className="section-heading">
          <div><p className="eyebrow">CE QUE NOUS FAISONS</p>
            <h2>Des idées bien pensées.<br /><span>Des résultats concrets.</span></h2></div>
          <p>Une approche globale pour construire une présence digitale solide.</p>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <Reveal key={service.number}>
              <article className="service-card">
                <span className="service-number">{service.number}</span>
                <div><h3>{service.title}</h3><p>{service.description}</p></div>
                <span className="service-arrow" aria-hidden="true">↗</span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand" href="#"><span className="brand-mark">L<span>·</span>O</span>
          <span className="brand-name">L’OUEST <b>SOLUTIONS</b></span></a>
        <p>Des solutions digitales pensées pour demain.</p>
        <a href="mailto:contact@louestsolutions.com">Entrer en contact ↗</a>
        <small>© {new Date().getFullYear()} L’Ouest Solutions. Tous droits réservés.</small>
      </footer>
    </main>
  );
}
