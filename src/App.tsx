import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Cloud,
  Code2,
  Gauge,
  GraduationCap,
  Globe,
  Headphones,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import "./App.css";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
};

const services: Service[] = [
  {
    icon: Network,
    title: "Réseaux & infrastructures IT",
    description:
      "Conception et déploiement d’architectures réseau robustes, évolutives et adaptées à vos locaux.",
    points: ["Réseaux LAN / WAN", "VLAN, routage et switching", "Wi-Fi professionnel et télécommunications"],
  },
  {
    icon: ShieldCheck,
    title: "Cybersécurité",
    description:
      "Audit, sécurisation et supervision de vos infrastructures pour réduire les risques numériques.",
    points: ["Audit et diagnostic de sécurité", "Pare-feu et segmentation réseau", "Durcissement et supervision de sécurité"],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description:
      "Migration, conteneurisation et automatisation pour des environnements plus agiles.",
    points: ["Docker et Docker Compose", "Virtualisation et environnements Cloud", "CI/CD et automatisation"],
  },
  {
    icon: Code2,
    title: "Développement Web",
    description:
      "Développement de sites, applications et API performants, sécurisés et maintenables.",
    points: ["Sites web professionnels", "Applications Web métier", "API REST et intégrations"],
  },
  {
    icon: Server,
    title: "Administration systèmes",
    description:
      "Administration et optimisation de vos systèmes Linux et Windows Server.",
    points: ["Administration Linux et Windows Server", "Gestion des utilisateurs et des accès", "Sauvegardes et supervision"],
  },
  {
    icon: Headphones,
    title: "Supervision & maintenance",
    description:
      "Support, maintenance et supervision pour garantir la continuité de vos activités.",
    points: ["Support et assistance informatique", "Maintenance préventive et corrective", "Supervision des infrastructures"],
  },
  {
    icon: GraduationCap,
    title: "Formation & conseil",
    description:
      "Formation et accompagnement technique pour renforcer les compétences de vos équipes.",
    points: ["Formation informatique et technique", "Conseil en systèmes et réseaux", "Accompagnement de projets numériques"],
  },
];

const values = [
  {
    icon: Briefcase,
    title: "Expertise",
    text: "Des solutions fondées sur des compétences techniques éprouvées et une veille permanente.",
  },
  {
    icon: ShieldCheck,
    title: "Confiance",
    text: "Transparence, sécurité et suivi rigoureux à chaque étape de la prestation.",
  },
  {
    icon: Gauge,
    title: "Performance",
    text: "Des architectures pensées pour la disponibilité, la scalabilité et l’efficacité.",
  },
];

const projects = [
  {
    sector: "PME multisite",
    title: "Refonte complète du réseau",
    result:
      "Segmentation VLAN, Wi-Fi professionnel et supervision centralisée pour 3 sites.",
    tags: ["Réseau", "VLAN", "Supervision"],
  },
  {
    sector: "Startup SaaS",
    title: "Sécurisation & migration cloud",
    result:
      "Audit, durcissement des serveurs et déploiement conteneurisé sur VPS.",
    tags: ["Cybersécurité", "Docker", "VPS"],
  },
  {
    sector: "Cabinet de conseil",
    title: "Support & administration système",
    result:
      "Maintenance préventive, gestion des identités et support utilisateurs réactif.",
    tags: ["Linux", "Windows Server", "Support"],
  },
];

const testimonials = [
  {
    quote:
      "Une intervention structurée, avec un vrai souci de la sécurité et de la documentation.",
    name: "Direction SI",
    role: "PME industrielle",
  },
  {
    quote:
      "Un accompagnement clair, réactif et pédagogique. Les priorités ont été bien hiérarchisées.",
    name: "Fondateur",
    role: "Startup SaaS",
  },
  {
    quote:
      "La migration a été préparée, testée et documentée. Nous avons gagné en stabilité.",
    name: "Responsable technique",
    role: "Cabinet de conseil",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleQuoteSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setSubmitMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || ""),
      company: String(formData.get("company") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      service: String(formData.get("service") || ""),
      message: String(formData.get("message") || ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Échec de l'envoi.");
      }

      setSubmitSuccess(true);
      setSubmitMessage("Votre demande a été envoyée avec succès. Nous vous répondrons rapidement.");
      form.reset();
    } catch (error) {
      setSubmitSuccess(false);
      setSubmitMessage(
        error instanceof Error
          ? error.message
          : "Une erreur est survenue. Veuillez réessayer."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="site">
      <header className="header">
        <div className="container header-inner">
          <a href="#accueil" className="brand">
            <span className="brand-mark">KY</span>
            <span className="brand-text">
              <strong>KHALID YAHOUZA</strong>
              <small>CONSULTING</small>
            </span>
          </a>

          <nav className={`nav ${menuOpen ? "is-open" : ""}`}>
            <a href="#expertise" onClick={() => setMenuOpen(false)}>
              Expertise
            </a>
            <a href="#services" onClick={() => setMenuOpen(false)}>
              Services
            </a>
            <a href="#realisations" onClick={() => setMenuOpen(false)}>
              Réalisations
            </a>
            <a href="#portfolio" onClick={() => setMenuOpen(false)}>
              Portfolio
            </a>
            <a href="#methode" onClick={() => setMenuOpen(false)}>
              Méthode
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
            <a href="#devis" onClick={() => setMenuOpen(false)}>
              Devis
            </a>
          </nav>

          <a className="btn btn-primary header-cta" href="#devis">
            Demander un devis
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label="Ouvrir le menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <main>
        <section id="accueil" className="hero">
          <div className="container hero-grid">
            <div>
              <span className="eyebrow">
                <Sparkles size={16} />
                Cabinet de conseil IT & Cybersécurité
              </span>

              <h1>
                Construisons ensemble <span>votre avenir numérique.</span>
              </h1>

              <p>
                Des solutions informatiques intelligentes, sécurisées et
                performantes pour accompagner la croissance de votre entreprise.
              </p>

              <div className="hero-actions">
                <a href="#services" className="btn btn-primary">
                  Découvrir nos services <ArrowRight size={18} />
                </a>
                <a href="#devis" className="btn btn-secondary">
                  Demander un devis
                </a>
              </div>

              <div className="hero-stats">
                <div>
                  <strong>7 pôles</strong>
                  <span>d’expertise IT</span>
                </div>
                <div>
                  <strong>24/7</strong>
                  <span>supervision & support</span>
                </div>
                <div>
                  <strong>100%</strong>
                  <span>orienté résultat</span>
                </div>
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-card-header">
                <span className="status-dot" />
                <span>Infrastructure sécurisée</span>
                <LockKeyhole size={18} />
              </div>

              <div className="hero-metrics">
                <div>
                  <span>99,9%</span>
                  <small>Disponibilité</small>
                </div>
                <div>
                  <span>24/7</span>
                  <small>Supervision</small>
                </div>
              </div>

              <div className="tech-list">
                <div>
                  <Cloud size={18} /> Cloud & DevOps
                </div>
                <div>
                  <Network size={18} /> Réseaux & Sécurité
                </div>
                <div>
                  <Server size={18} /> Systèmes & Support
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="expertise" className="section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow dark">Notre expertise</span>
              <h2>
                Un partenaire IT de confiance, pas un simple prestataire.
              </h2>
              <p>
                KHALID YAHOUZA CONSULTING accompagne les entreprises, PME,
                startups et organisations dans la conception, le déploiement et
                la sécurisation de leurs environnements numériques.
              </p>
            </div>

            <div className="value-grid">
              {values.map(({ icon: Icon, title, text }) => (
                <article className="value-card" key={title}>
                  <div className="icon-box">
                    <Icon size={24} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="portfolio" className="section portfolio-section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow dark">Portfolio professionnel</span>
              <h2>Découvrez mon parcours et mes compétences.</h2>
              <p>
                Un parcours orienté réseaux et télécommunications,
                cybersécurité, administration systèmes, Cloud, DevOps
                et développement Full-Stack.
              </p>
            </div>

            <div className="portfolio-grid">
              <article className="portfolio-card">
                <div className="icon-box">
                  <Network size={24} />
                </div>
                <h3>Réseaux & cybersécurité</h3>
                <p>
                  Conception d'infrastructures réseau, administration,
                  sécurisation des systèmes et gestion des accès.
                </p>
              </article>

              <article className="portfolio-card">
                <div className="icon-box">
                  <Cloud size={24} />
                </div>
                <h3>Cloud & DevOps</h3>
                <p>
                  Virtualisation, conteneurisation, automatisation
                  des déploiements et supervision des infrastructures.
                </p>
              </article>

              <article className="portfolio-card">
                <div className="icon-box">
                  <Code2 size={24} />
                </div>
                <h3>Développement Full-Stack</h3>
                <p>
                  Conception de sites Web, applications métier,
                  API et solutions numériques adaptées aux besoins.
                </p>
              </article>

              <article className="portfolio-card">
                <div className="icon-box">
                  <Globe size={24} />
                </div>
                <h3>Orognis Consulting</h3>
                <p>
                  Conception et déploiement d'un site Web institutionnel
                  professionnel, avec nom de domaine personnalisé,
                  configuration DNS et mise en place de messageries
                  professionnelles.
                </p>
                <div className="portfolio-tags">
                  <span>React</span>
                  <span>Vite</span>
                  <span>Cloudflare</span>
                  <span>DNS</span>
                  <span>Email professionnel</span>
                </div>
                <a
                  href="https://www.orognisconsulting.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portfolio-link"
                >
                  Visiter le site <ArrowRight size={16} />
                </a>
              </article>
            </div>

            <div className="portfolio-cta">
              <div>
                <h3>Mon parcours, mes projets et mes certifications</h3>
                <p>
                  Consultez mon portfolio professionnel pour découvrir
                  plus en détail mes compétences et réalisations.
                </p>
              </div>
              <a
                className="btn btn-primary"
                href="https://portfolio-generation-wnta.bolt.host/#contact"
                target="_blank"
                rel="noopener noreferrer"
              >
                Consulter mon portfolio <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>

        <section id="services" className="section section-alt">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow dark">Nos services</span>
              <h2>Des prestations spécialisées pour chaque enjeu IT.</h2>
              <p>
                Une offre structurée pour concevoir, sécuriser, exploiter et
                faire évoluer votre système d’information.
              </p>
            </div>

            <div className="services-grid">
              {services.map(({ icon: Icon, title, description, points }) => (
                <article className="service-card" key={title}>
                  <div className="icon-box">
                    <Icon size={24} />
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <ul>
                    {points.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={16} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="realisations" className="section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow dark">Réalisations</span>
              <h2>Des projets concrets, orientés stabilité et sécurité.</h2>
              <p>
                Exemples de missions représentatives de notre approche :
                comprendre le besoin, sécuriser l’existant, puis industrialiser.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <span className="project-sector">{project.sector}</span>
                  <h3>{project.title}</h3>
                  <p>{project.result}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="methode" className="section section-dark">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Méthodologie</span>
              <h2>Une démarche claire, du diagnostic au support.</h2>
              <p>
                Chaque mission suit un cadre structuré pour garantir la
                transparence, la qualité et la continuité de service.
              </p>
            </div>

            <ol className="steps">
              <li>
                <span>01</span>
                <h3>Audit & cadrage</h3>
                <p>
                  Analyse de l’existant, identification des risques et
                  définition des priorités.
                </p>
              </li>
              <li>
                <span>02</span>
                <h3>Conception</h3>
                <p>
                  Architecture technique, choix des outils et plan de
                  déploiement adapté.
                </p>
              </li>
              <li>
                <span>03</span>
                <h3>Déploiement</h3>
                <p>
                  Mise en œuvre contrôlée, tests, documentation et transfert de
                  compétences.
                </p>
              </li>
              <li>
                <span>04</span>
                <h3>Support & suivi</h3>
                <p>
                  Supervision, maintenance et amélioration continue pour
                  pérenniser les résultats.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section id="temoignages" className="section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow dark">Témoignages</span>
              <h2>La confiance se construit par les résultats.</h2>
              <p>
                Des retours clients à remplacer progressivement par de vrais
                témoignages dès que possible.
              </p>
            </div>

            <div className="testimonials-grid">
              {testimonials.map((testimonial) => (
                <article className="testimonial" key={testimonial.name}>
                  <p>“{testimonial.quote}”</p>
                  <div className="testimonial-author">
                    <span className="avatar">
                      {testimonial.name.charAt(0)}
                    </span>
                    <div>
                      <strong>{testimonial.name}</strong>
                      <span>{testimonial.role}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="devis" className="section section-alt">
          <div className="container devis-grid">
            <div>
              <span className="eyebrow dark">Demande de devis</span>
              <h2>Parlons de votre projet.</h2>
              <p>
                Décrivez votre besoin en quelques lignes. Nous reviendrons vers
                vous avec une proposition claire, adaptée à votre contexte et à
                votre budget.
              </p>

              <ul className="check-list">
                <li>
                  <CheckCircle2 size={18} /> Réponse sous 24h ouvrées
                </li>
                <li>
                  <CheckCircle2 size={18} /> Échange technique gratuit
                </li>
                <li>
                  <CheckCircle2 size={18} /> Devis personnalisé et transparent
                </li>
              </ul>
            </div>

            <form
              className="quote-form"
              onSubmit={handleQuoteSubmit}
            >
              <div className="form-row">
                <label>
                  Nom complet
                  <input type="text" name="name" placeholder="Votre nom" required />
                </label>
                <label>
                  Entreprise
                  <input type="text" name="company" placeholder="Nom de l’entreprise" />
                </label>
              </div>

              <div className="form-row">
                <label>
                  Email
                  <input type="email" name="email" placeholder="vous@entreprise.com" required />
                </label>
                <label>
                  Téléphone
                  <input type="tel" name="phone" placeholder="+221 78 294 29 62" />
                </label>
              </div>

              <label>
                Service concerné
                <select name="service" defaultValue="" required>
                  <option value="" disabled>
                    Sélectionner un service
                  </option>
                  {services.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Message
                <textarea
                  name="message"
                  placeholder="Décrivez votre besoin, votre contexte et vos objectifs..."
                  required
                />
              </label>

              <button className="btn btn-primary" type="submit" disabled={submitting}>
                {submitting ? "Envoi en cours..." : "Envoyer la demande"} <Send size={18} />
              </button>
              {submitMessage && (
                <p role="status" aria-live="polite" className={submitSuccess ? "form-success" : "form-error"}>
                  {submitMessage}
                </p>
              )}
            </form>
          </div>
        </section>

        <section id="contact" className="section section-dark contact-section">
          <div className="container contact-grid">
            <div>
              <span className="eyebrow">Contact</span>
              <h2>Discutons de vos enjeux numériques.</h2>
              <p>
                Besoin d’un audit, d’un accompagnement ou d’une intervention
                technique ? Nous vous répondons avec une approche directe et
                professionnelle.
              </p>

              <div className="contact-list">
                <a href="mailto:khalid929394@gmail.com">
                  <Mail size={18} /> khalid929394@gmail.com
                </a>
                <a href="tel:+33600000000">
                  <Phone size={18} /> +221 78 294 29 62
                </a>
                <span>
                  <MapPin size={18} /> Dakar, Sénégal — interventions au Sénégal et à distance à l’international
                </span>
                <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
                  <Globe size={18} /> LinkedIn
                </a>
              </div>
            </div>

            <div className="contact-card">
              <h3>Prêt à démarrer ?</h3>
              <p>
                Chaque projet commence par un échange. Présentez-nous votre
                besoin et nous identifierons ensemble la meilleure approche.
              </p>
              <a className="btn btn-primary" href="#devis">
                Demander un devis <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>
            © 2026 KHALID YAHOUZA CONSULTING. Tous droits réservés.
          </p>
          <div className="footer-links">
            <a href="#">Mentions légales</a>
            <a href="#">Confidentialité</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
