// bundle.jsx — Matt's Couverture, all components in one file (Babel-friendly)
//
// Bundled to avoid a Babel-standalone quirk that breaks transformation of
// the 3rd+ JSX file in a chain. Everything except tweaks-panel.jsx lives here.

const { useState, useEffect, useRef, useCallback } = React;

const VILLE = 'Villebon-sur-Yvette';
const PHONE_DISPLAY = '07 67 92 68 36';
const PHONE_TEL = '+33767926836';

/* ════════════════════════════════════════════════════════════════════
   PRIMITIVES — Placeholder, RealImg, Reveal, Icon, useToast, scrollToId
   ════════════════════════════════════════════════════════════════════ */

function Placeholder({ label, style }) {
  return (
    <div className="ph" style={style}>
      <span className="ph-label">{label}</span>
    </div>
  );
}

function RealImg({ src, alt, style, fallback }) {
  const [err, setErr] = useState(false);
  if (err) return <Placeholder label={fallback || alt} style={style} />;
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setErr(true)}
      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', borderRadius: 'inherit', ...style }}
    />
  );
}

function Reveal({ children, delay = 0, as: Tag = 'div', className = '', ...rest }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`}
         style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

const Icon = ({ name, size = 18, className = '' }) => {
  const paths = {
    phone: <path d="M5 4h3l2 5-2 1c1 2 3 4 5 5l1-2 5 2v3a2 2 0 0 1-2 2A14 14 0 0 1 4 6a2 2 0 0 1 2-2z"/>,
    chevron: <path d="M9 6l6 6-6 6"/>,
    arrow: <path d="M5 12h14M13 6l6 6-6 6"/>,
    check: <path d="M5 12.5l4 4 10-10"/>,
    star: <path d="M12 3l2.6 5.4 5.9.9-4.3 4.1 1 5.9L12 16.7 6.8 19.3l1-5.9L3.5 9.3l5.9-.9z" fill="currentColor" stroke="none"/>,
    shield: <path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z M9 12l2 2 4-4"/>,
    award: <g><circle cx="12" cy="9" r="6"/><path d="M9 14l-2 7 5-3 5 3-2-7"/></g>,
    pin: <g><path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></g>,
    edit: <path d="M4 20h4l10-10-4-4L4 16zM14 6l4 4"/>,
    instagram: <g><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"/></g>,
    facebook: <path d="M15 8h2V5h-2a4 4 0 0 0-4 4v2H9v3h2v7h3v-7h2.5l.5-3H14V9c0-.6.4-1 1-1z"/>,
    linkedin: <g><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10v7M7 7v0M11 17v-4a2 2 0 0 1 4 0v4M11 10v7"/></g>,
    house: <path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z"/>,
    hammer: <g><path d="M14 2l8 8-4 4-8-8z"/><path d="M10 6l-7 7a2 2 0 0 0 0 3l1 1a2 2 0 0 0 3 0l7-7"/></g>,
    zinc: <g><path d="M3 6h18l-2 14H5z"/><path d="M3 6l4-3h10l4 3"/><path d="M9 10v6M15 10v6"/></g>,
    facade: <g><rect x="4" y="3" width="16" height="18"/><path d="M4 9h16M4 15h16M10 3v18M14 3v18"/></g>,
    leaf: <g><path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z"/><path d="M5 19l9-9"/></g>,
    brush: <g><path d="M14 4l6 6-8 8-6-2 2-6z"/><path d="M4 20l2-2"/></g>,
    search: <g><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5l4 4"/></g>,
    beam: <g><path d="M4 6h16M4 10h10M4 14h7M8 18l2-12"/><path d="M14 18l2-8h4l-2 8h-4z"/></g>,
    thermo: <g><path d="M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"/><path d="M12 17v-6"/></g>,
    solar: <g><rect x="2" y="5" width="20" height="14" rx="1"/><path d="M2 10h20M12 5v14M7 5v14M17 5v14"/><path d="M20 3l2-2M18 1l2 2"/></g>,
    velux: <g><path d="M3 9l9-6 9 6v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><rect x="8" y="10" width="8" height="7" rx="1"/><path d="M10 10v7M14 10v7M8 13h8"/></g>,
  };
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className}
         fill="none" stroke="currentColor" strokeWidth="1.6"
         strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name] || null}
    </svg>
  );
};

function useToast() {
  const [msg, setMsg] = useState(null);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 3200);
    return () => clearTimeout(t);
  }, [msg]);
  const view = msg ? (
    <div className="toast"><Icon name="check" size={16} /> {msg}</div>
  ) : null;
  return [view, setMsg];
}

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top, behavior: 'smooth' });
}

/* ════════════════════════════════════════════════════════════════════
   HEADER
   ════════════════════════════════════════════════════════════════════ */

function Header({ onCta }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onS = () => setScrolled(window.scrollY > 8);
    onS(); window.addEventListener('scroll', onS, { passive: true });
    return () => window.removeEventListener('scroll', onS);
  }, []);
  return (
    <header className={`hdr ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap hdr-row">
        <a href="#" className="hdr-logo" aria-label="Matt's Couverture, accueil">
          <img src="logo.png" alt="Matt's Couverture" className="hdr-logo-img" />
        </a>
        <nav className="hdr-nav" aria-label="Navigation principale">
          <a href="#services" onClick={(e) => { e.preventDefault(); scrollToId('services'); }}>Services</a>
          <a href="#avant-apres" onClick={(e) => { e.preventDefault(); scrollToId('avant-apres'); }}>Avant / Après</a>
          <a href="#avis" onClick={(e) => { e.preventDefault(); scrollToId('avis'); }}>Avis</a>
          <a href="#zone" onClick={(e) => { e.preventDefault(); scrollToId('zone'); }}>Zone</a>
        </nav>
        <div className="hdr-cta">
          <a href={`tel:${PHONE_TEL}`} className="hdr-phone" aria-label="Appeler Matt's Couverture">
            <Icon name="phone" size={16} />
            <span className="phone-label">{PHONE_DISPLAY}</span>
          </a>
          <button className="btn btn-accent btn-sm" onClick={onCta}>Devis gratuit</button>
        </div>
      </div>
    </header>
  );
}

/* ════════════════════════════════════════════════════════════════════
   HERO + HeroForm
   ════════════════════════════════════════════════════════════════════ */

function Hero({ variant, formDensity, onSubmit }) {
  return (
    <section className="hero" id="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-left">
            <Reveal>
              <div className="eyebrow" style={{ marginBottom: 20 }}>Couvreur certifié à {VILLE}</div>
              <h1>Votre toit <span className="accent">refait à neuf</span>,<br />sans surprise.</h1>
              <p className="lede">
                Couvreur à {VILLE} et 30 km alentour. Devis détaillé sous 24 h,
                chantier propre, paiement après réception. On reprend tout : tuile, ardoise, zinc.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <div className="badges">
                <span className="badge"><b style={{ color: 'var(--accent-ink)' }}>+320</b> toits posés</span>
                <span className="badge"><Icon name="shield" size={14} /> Décennale MAAF</span>
                <span className="badge"><Icon name="award" size={14} /> Qualibat 3122 · RGE</span>
                <span className="badge"><span className="star"><Icon name="star" size={14} /></span> 4,9 / 5 · 142 avis</span>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="hero-ctas">
                <a href={`tel:${PHONE_TEL}`} className="btn btn-accent btn-lg">
                  <Icon name="phone" size={18} /> Appeler maintenant
                </a>
                <button className="btn btn-outline btn-lg" style={{ backgroundColor: '#fff' }} onClick={() => scrollToId('zone')}>
                  Estimation en 2 min
                </button>
              </div>
              <div className="quote-row">
                <span className="q-mark">"</span>
                <span>
                  <em>Devis clair, équipe propre, chantier livré en 3 jours. Aucune surprise sur la facture.</em>
                  <span className="who">— Claire D., {VILLE} · réfection ardoise · mars 2026</span>
                </span>
              </div>
            </Reveal>
          </div>
          <div className="hero-right">
            <Reveal delay={60}>
              {variant === 'image-right'
                ? (
                  <div className="hero-img-wrap">
                    <RealImg
                      src="hero.jpg"
                      alt="Réfection de toiture tuile — Matt's Couverture"
                      fallback="photo — réfection toiture tuile avant/après"
                    />
                    <div className="hero-img-badge">
                      <span className="hero-img-badge-label">Chantier réel · {VILLE}</span>
                    </div>
                  </div>
                )
                : <HeroForm density={formDensity} onSubmit={onSubmit} />}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroForm({ density, onSubmit }) {
  const ultraShort = density === 'ultra';
  return (
    <form className="form-card" id="hero-form" onSubmit={(e) => { e.preventDefault(); onSubmit('hero'); }}>
      <div className="form-head">
        <span className="form-eyebrow">DEVIS EXPRESS · 2 MIN</span>
        <span className="form-eyebrow" style={{ color: 'var(--ink-3)' }}>RÉPONSE ≤ 24 H</span>
      </div>
      <div className="form-title">Décrivez votre projet</div>
      {ultraShort ? (
        <div className="form-grid">
          <div className="field">
            <label>Code postal *</label>
            <input type="text" required placeholder="91140" inputMode="numeric" maxLength={5} />
          </div>
          <div className="field">
            <label>Téléphone *</label>
            <input type="tel" required placeholder="06 12 34 56 78" />
          </div>
        </div>
      ) : (
        <div className="form-grid">
          <div className="field">
            <label>Type de travaux *</label>
            <select required defaultValue="">
              <option value="" disabled>Choisissez…</option>
              <option>Travaux de couverture</option>
              <option>Recherche de fuite</option>
              <option>Travaux de charpente</option>
              <option>Isolation</option>
              <option>Nettoyage de toiture</option>
              <option>Nettoyage panneaux solaires</option>
              <option>Pose de VELUX</option>
              <option>Ravalement &amp; Peinture</option>
              <option>Autre / urgence</option>
            </select>
          </div>
          <div className="form-grid two">
            <div className="field">
              <label>Code postal *</label>
              <input type="text" required placeholder="91140" inputMode="numeric" maxLength={5} />
            </div>
            <div className="field">
              <label>Téléphone *</label>
              <input type="tel" required placeholder="06 12 34 56 78" />
            </div>
          </div>
          <div className="field">
            <label>Email</label>
            <input type="email" placeholder="vous@exemple.fr" />
          </div>
        </div>
      )}
      <button type="submit" className="btn btn-accent btn-block btn-lg" style={{ marginTop: 14 }}>
        Recevoir mon devis <Icon name="arrow" size={18} />
      </button>
      <div className="form-foot">
        <Icon name="check" size={14} /> Sans engagement · Réponse sous 24 h · Données chiffrées
      </div>
    </form>
  );
}

/* ════════════════════════════════════════════════════════════════════
   REASSURANCE STRIP
   ════════════════════════════════════════════════════════════════════ */

function GoogleG({ size = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={{ display: 'block', flexShrink: 0 }}>
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57C21.36 18.09 22.56 15.27 22.56 12.25z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

function Reassure() {
  const items = [
    {
      icon: <i className="ri-award-fill" style={{ fontSize: 16, color: '#1A5276' }} />,
      bg: '#EAF2FF',
      label: 'Qualibat 3122',
    },
    {
      icon: <i className="ri-leaf-fill" style={{ fontSize: 16, color: '#1E8449' }} />,
      bg: '#EAFAF1',
      label: 'Reconnu Garant Environnement',
    },
    {
      icon: <i className="ri-shield-check-fill" style={{ fontSize: 16, color: '#154360' }} />,
      bg: '#D6EAF8',
      label: 'Décennale MAAF',
    },
    {
      icon: <GoogleG size={16} />,
      bg: '#fff',
      label: '4,9 / 5 · 142 avis Google',
    },
    {
      icon: <i className="ri-home-heart-fill" style={{ fontSize: 16, color: '#6C3483' }} />,
      bg: '#F5EEF8',
      label: "MaPrimeRénov' · Éco-PTZ",
    },
  ];
  return (
    <div className="reassure" aria-label="Certifications et garanties">
      <div className="wrap reassure-row">
        {items.map((it, i) => (
          <div key={i} className="reassure-item">
            <span className="mark" style={{ background: it.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {it.icon}
            </span>
            <span>{it.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   SERVICES (horizontal scroll)
   ════════════════════════════════════════════════════════════════════ */

function Services() {
  const services = [
    { icon: 'ri-home-gear-line',         title: 'Travaux de couverture',       text: "Tuile, zinc, bac acier, shingle, toit plat — tous types de toitures, neuf ou réfection complète." },
    { icon: 'ri-water-flash-line',        title: 'Recherche de fuite',          text: "Localisation et réparation des fuites, services spécialisés pour identifier et traiter leur origine." },
    { icon: 'ri-building-2-line',         title: 'Travaux de charpente',        text: "Réparation et changement de tout type de charpente, traitement et renforcement si nécessaire." },
    { icon: 'ri-temp-cold-line',          title: 'Isolation',                   text: "Pose de tout type d'isolation par l'intérieur (combles perdus) ou par l'extérieur (ITE)." },
    { icon: 'ri-leaf-line',               title: 'Nettoyage de toiture',        text: "Pose de traitement anti-mousse ou hydrofuge pour rallonger la durée de vie de la toiture." },
    { icon: 'ri-sun-line',                title: 'Nettoyage panneau solaire',   text: "Nettoyage recommandé 2 à 3 fois par an pour optimiser le rendement de vos panneaux. À partir de 14 €." },
    { icon: 'ri-window-line',             title: 'Pose de VELUX',               text: "Pose de tout type de fenêtre de toit VELUX et volet roulant, avec ou sans réfection de la couverture." },
    { icon: 'ri-paint-brush-line',        title: 'Ravalement & Peinture',       text: "Peinture en tout genre sur ravalement, dessous de toit, portail et volet. Devis détaillé fourni." },
  ];
  return (
    <section id="services">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Services</span>
          <h2>8 prestations — un seul artisan, un seul interlocuteur.</h2>
          <p className="sub">De la pose complète au démoussage annuel : un devis détaillé poste par poste, et un chantier piloté de bout en bout par Matt.</p>
        </Reveal>
        <div className="services-list">
          {services.map((s, i) => (
            <div key={s.title} className="service-item">
              <span className="svc-num">{String(i + 1).padStart(2, '0')}</span>
              <div className="svc-content">
                <span className="svc-title">{s.title}</span>
                <span className="svc-body">{s.text}</span>
              </div>
              <span className="svc-arrow">→</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════
   STATS — 3 raisons
   ════════════════════════════════════════════════════════════════════ */

function Stats() {
  return (
    <section className="tight bleed-sand">
      <div className="wrap">
        <div className="stats">
          <Reveal className="stat">
            <span className="stat-num">24<small style={{ fontSize: '.5em' }}>h</small></span>
            <span className="stat-label">Devis express</span>
            <span className="stat-sub">Visite sur place ou devis à distance — réponse écrite sous 24 h ouvrées.</span>
          </Reveal>
          <Reveal className="stat" delay={80}>
            <span className="stat-num">10<small style={{ fontSize: '.5em' }}>ans</small></span>
            <span className="stat-label">Garantie décennale</span>
            <span className="stat-sub">Couverture MAAF n° 3122-0089. Pose, étanchéité, structure : tout est garanti.</span>
          </Reveal>
          <Reveal className="stat" delay={160}>
            <span className="stat-num" style={{ fontSize: 'clamp(28px, 3.6vw, 48px)', lineHeight: 1.1 }}>
              Villebon<small style={{ fontSize: '.6em', display: 'block' }}>-sur-Yvette</small>
            </span>
            <span className="stat-label">Artisan 100 % local</span>
            <span className="stat-sub">Atelier au cœur de {VILLE}. Équipe de 4 compagnons, pas de sous-traitance.</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════
   BEFORE / AFTER slider
   ════════════════════════════════════════════════════════════════════ */

const BA_IMAGES = {
  'Tous':       { avant: null,              apres: null },
  'Couverture': { avant: 'chantier.jpg',    apres: null },
  'VELUX':      { avant: 'velux-avant.jpg', apres: 'velux-apres.jpg' },
  'Charpente':  { avant: null,              apres: null },
  'Nettoyage':  { avant: null,              apres: null },
  'Ravalement': { avant: null,              apres: null },
};

function BeforeAfter() {
  const [pos, setPos] = useState(52);
  const [filter, setFilter] = useState('VELUX');
  const [sliderRatio, setSliderRatio] = useState('4/3');
  const filters = ['Tous', 'Couverture', 'VELUX', 'Charpente', 'Nettoyage', 'Ravalement'];
  const containerRef = useRef(null);
  const dragging = useRef(false);

  const { avant: avantSrc, apres: apresSrc } = BA_IMAGES[filter] || {};

  useEffect(() => {
    const src = apresSrc || avantSrc;
    if (!src) { setSliderRatio('4/3'); return; }
    const img = new Image();
    img.onload = () => {
      const r = img.naturalWidth / img.naturalHeight;
      // clamp entre 3:4 (portrait) et 16:9 (paysage)
      const clamped = Math.max(0.75, Math.min(1.78, r));
      setSliderRatio(String(clamped));
    };
    img.src = src;
  }, [filter]);

  const move = (clientX) => {
    const el = containerRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(2, Math.min(98, x)));
  };
  const onDown = (e) => {
    dragging.current = true;
    const getX = (ev) => ev.clientX != null ? ev.clientX : (ev.touches && ev.touches[0] && ev.touches[0].clientX);
    move(getX(e));
    const onMove = (ev) => dragging.current && move(getX(ev));
    const onUp = () => {
      dragging.current = false;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const beforeLabel = {
    'Tous':       'photo avant — toiture ardoise abîmée',
    'Couverture': 'photo chantier — couverture + isolation en cours',
    'VELUX':      'photo avant — VELUX endommagé à remplacer',
    'Charpente':  'photo avant — charpente abîmée',
    'Nettoyage':  'photo avant — toit envahi de mousse',
    'Ravalement': 'photo avant — façade fissurée',
  }[filter];
  const afterLabel = {
    'Tous':       'photo après — ardoise neuve, faîtage zinc',
    'Couverture': 'photo après — tuiles posées neuves',
    'VELUX':      'photo après — VELUX neuf posé, étanchéité parfaite',
    'Charpente':  'photo après — charpente renforcée',
    'Nettoyage':  'photo après — toit nettoyé hydrofuge',
    'Ravalement': 'photo après — enduit minéral propre',
  }[filter];

  return (
    <section id="avant-apres">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Avant / Après</span>
          <h2>14 chantiers livrés cette année. Faites glisser pour comparer.</h2>
        </Reveal>
        <div className="ba-filters">
          {filters.map((f) => (
            <button key={f} className={`ba-chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <Reveal>
          <div className="ba-slider" ref={containerRef} onPointerDown={onDown} role="slider"
               aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(pos)}
               style={{ aspectRatio: sliderRatio }}>
            {/* APRÈS — fond */}
            <div style={{ position: 'absolute', inset: 0, background: apresSrc ? '#1A1A1A' : undefined }}>
              {apresSrc
                ? <img src={apresSrc} alt={afterLabel} draggable={false}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', pointerEvents: 'none' }} />
                : <div className="ph" style={{
                    position: 'absolute', inset: 0, borderRadius: 0, border: 0,
                    background: 'repeating-linear-gradient(45deg, rgba(61,111,175,.08) 0 1px, transparent 1px 10px), linear-gradient(180deg, #DCE8F2 0%, #C3D5E8 100%)',
                  }}>
                    <span className="ph-label">{afterLabel}</span>
                  </div>
              }
            </div>
            {/* AVANT — côté gauche clipé */}
            <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - pos}% 0 0)`, background: avantSrc ? '#1A1A1A' : undefined }}>
              {avantSrc
                ? <img src={avantSrc} alt={beforeLabel} draggable={false}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', pointerEvents: 'none' }} />
                : <Placeholder label={beforeLabel} style={{ position: 'absolute', inset: 0, borderRadius: 0, border: 0 }} />
              }
            </div>
            <div className="ba-tag before">AVANT</div>
            <div className="ba-tag after">APRÈS</div>
            <div className="ba-handle" style={{ left: `${pos}%` }}>
              <span className="ba-knob" aria-hidden="true">‹›</span>
            </div>
          </div>
        </Reveal>
        <p className="muted" style={{ marginTop: 14, fontSize: 13, fontFamily: "'JetBrains Mono', monospace" }}>
          → Cliquez ou glissez la poignée • {filter === 'Tous' ? '14 chantiers' : `chantier type — ${filter.toLowerCase()}`}
        </p>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════
   REVIEWS
   ════════════════════════════════════════════════════════════════════ */

function Reviews() {
  const trackRef = useRef(null);
  const reviews = [
    { stars: 5, q: "Devis clair, équipe propre, chantier livré en 3 jours. Aucune surprise sur la facture.", name: 'Claire D.', city: `${VILLE}`, work: 'Réfection ardoise' },
    { stars: 5, q: "Matt a pris le temps d'expliquer chaque étape. Travail soigné, finitions impeccables.", name: 'Mehdi L.', city: 'Orsay', work: 'Zinguerie complète' },
    { stars: 5, q: "On nous avait fait 4 devis ; le sien était le plus détaillé. Au final, on a payé exactement ce qui était prévu.", name: 'Sophie & Marc R.', city: 'Gif-sur-Yvette', work: 'Toiture neuve' },
    { stars: 5, q: "Intervention rapide après tempête. Bâche posée le jour même, devis le lendemain. Très pro.", name: 'Jean-Paul B.', city: 'Palaiseau', work: 'Urgence + réfection' },
    { stars: 4, q: "Petit décalage de 2 jours sur le démarrage à cause de la pluie. Sinon, RAS, beau travail.", name: 'Aïcha M.', city: 'Massy', work: 'Démoussage + hydrofuge' },
  ];
  const scroll = (dir) => {
    const el = trackRef.current; if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.6, behavior: 'smooth' });
  };
  return (
    <section id="avis" className="bleed-sand">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Avis vérifiés</span>
          <h2>Ce que disent les voisins.</h2>
        </Reveal>
        <div className="reviews-grid">
          <Reveal>
            <div className="rating-num">4,9</div>
            <div className="rating-stars" aria-label="Note 4,9 sur 5">★★★★★</div>
            <div className="rating-meta">142 avis Google vérifiés</div>
            <a className="rating-link" href="#" onClick={(e) => e.preventDefault()}>
              Voir tous les avis <Icon name="arrow" size={14} />
            </a>
          </Reveal>
          <div>
            <div className="review-track" ref={trackRef}>
              {reviews.map((r, i) => (
                <article key={i} className="review-card" style={{ marginLeft: i === 0 ? 8 : 0 }}>
                  <div className="review-stars" aria-label={`${r.stars} sur 5`}>
                    {'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}
                  </div>
                  <p className="review-quote">« {r.q} »</p>
                  <div className="review-author">
                    <span><span className="name">{r.name}</span> · {r.city}</span>
                    <span>{r.work}</span>
                  </div>
                </article>
              ))}
            </div>
            <div className="carousel-controls">
              <button className="carousel-btn carousel-btn-prev" onClick={() => scroll(-1)} aria-label="Avis précédent">
                <Icon name="chevron" size={16} />
              </button>
              <button className="carousel-btn" onClick={() => scroll(1)} aria-label="Avis suivant">
                <Icon name="chevron" size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════
   ZONE + 2nd form + Map
   ════════════════════════════════════════════════════════════════════ */

function Zone({ onSubmit }) {
  const [cp, setCp] = useState('');
  const [check, setCheck] = useState(null);
  const valid = (v) => {
    if (!v) return null;
    const num = parseInt(v.slice(0, 2), 10);
    if (Number.isNaN(num)) return null;
    return [91, 92, 78, 94, 75].includes(num) ||
      /^villebon|orsay|gif|palaiseau|massy|saclay|verrières|bures|ulis|longjumeau|wissous|morangis|épinay|perray/i.test(v);
  };
  const onCheck = () => setCheck(valid(cp));

  return (
    <section id="zone">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Zone d'intervention</span>
          <h2>On intervient chez vous ?</h2>
          <p className="sub">{VILLE} et toutes les communes dans un rayon de 30 km. Tapez votre ville ou code postal pour vérifier.</p>
        </Reveal>
        <div className="zone-grid">
          <div>
            <div className="zone-check">
              <input type="text" placeholder="Ville ou code postal — ex. 91140" value={cp}
                onChange={(e) => { setCp(e.target.value); setCheck(null); }}
                onKeyDown={(e) => e.key === 'Enter' && onCheck()} />
              <button className="btn btn-accent" onClick={onCheck}>Vérifier</button>
            </div>
            {check === true && (
              <div className="zone-result ok">
                <Icon name="check" size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
                Bonne nouvelle — nous intervenons à <b>{cp}</b>. Devis sous 24 h.
              </div>
            )}
            {check === false && (
              <div className="zone-result ko">
                Pas dans notre zone directe, mais on peut vous orienter vers un confrère certifié.
              </div>
            )}
            <ZoneMap />
          </div>
          <form className="card" style={{ padding: 28 }} onSubmit={(e) => { e.preventDefault(); onSubmit('zone'); }}>
            <div className="form-eyebrow" style={{ marginBottom: 8 }}>PAS PRESSÉ&nbsp;? RECEVEZ LE DEVIS PAR EMAIL.</div>
            <div className="form-title">Décrivez votre projet en détail</div>
            <div className="form-grid">
              <div className="field">
                <label>Email *</label>
                <input type="email" required placeholder="vous@exemple.fr" />
              </div>
              <div className="field">
                <label>Type de travaux *</label>
                <select required defaultValue="">
                  <option value="" disabled>Choisissez…</option>
                  <option>Travaux de couverture</option>
                  <option>Recherche de fuite</option>
                  <option>Travaux de charpente</option>
                  <option>Isolation</option>
                  <option>Nettoyage de toiture</option>
                  <option>Nettoyage panneaux solaires</option>
                  <option>Pose de VELUX</option>
                  <option>Ravalement &amp; Peinture</option>
                  <option>Autre / urgence</option>
                </select>
              </div>
              <div className="field">
                <label>Message *</label>
                <textarea required rows={4} placeholder="Surface approx., type de couverture, contexte, photos si possible…" />
              </div>
            </div>
            <button className="btn btn-accent btn-block btn-lg" type="submit" style={{ marginTop: 14 }}>
              Envoyer ma demande <Icon name="arrow" size={18} />
            </button>
            <div className="form-foot">
              <Icon name="check" size={14} /> Réponse personnalisée sous 48 h ouvrées
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function ZoneMap() {
  const pins = [
    { x: 50, y: 52, label: 'Villebon-s-Y.' },
    { x: 64, y: 32, label: 'Orsay' },
    { x: 28, y: 42, label: 'Gif-s-Yvette' },
    { x: 72, y: 56, label: 'Palaiseau' },
    { x: 58, y: 74, label: 'Les Ulis' },
    { x: 24, y: 60, label: 'Bures-s-Y.' },
    { x: 76, y: 36, label: 'Massy' },
  ];
  return (
    <div className="map" role="img" aria-label="Carte de la zone d'intervention">
      <svg viewBox="0 0 100 75" preserveAspectRatio="none">
        <defs>
          <pattern id="g" width="6" height="6" patternUnits="userSpaceOnUse">
            <path d="M6 0H0V6" fill="none" stroke="rgba(26,26,26,.07)" strokeWidth=".25" />
          </pattern>
        </defs>
        <rect width="100" height="75" fill="url(#g)" />
        <path d="M-5 38 Q 30 30, 50 44 T 105 52" fill="none" stroke="rgba(120, 160, 200, .35)" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M-5 22 Q 20 28, 45 32 T 105 28" fill="none" stroke="rgba(120, 160, 200, .25)" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="50" cy="52" r="34" fill="rgba(61,111,175,.06)" stroke="rgba(61,111,175,.4)" strokeWidth=".4" strokeDasharray="1.5 1.5" />
      </svg>
      {pins.map((p) => (
        <div key={p.label}
             style={{ position: 'absolute', left: `${p.x}%`, top: `${p.y}%`, transform: 'translate(-50%, -100%)',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, pointerEvents: 'none' }}>
          <span style={{
            fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: 'var(--ink-2)',
            background: 'rgba(255,255,255,.92)', padding: '2px 6px', borderRadius: 3,
            border: '1px solid var(--hairline)', whiteSpace: 'nowrap',
            fontWeight: p.label === 'Villebon-s-Y.' ? 700 : 400,
          }}>{p.label}</span>
          <span style={{
            width: p.label === 'Villebon-s-Y.' ? 16 : 12, height: p.label === 'Villebon-s-Y.' ? 16 : 12, borderRadius: '50%',
            background: p.label === 'Villebon-s-Y.' ? 'var(--accent)' : 'var(--ink)',
            boxShadow: '0 4px 10px rgba(0,0,0,.25), 0 0 0 3px rgba(255,255,255,.85)',
          }} />
        </div>
      ))}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   CTA BAND
   ════════════════════════════════════════════════════════════════════ */

function CtaBand({ onCta }) {
  return (
    <section className="cta-band">
      <div className="wrap">
        <Reveal className="cta-band-inner">
          <span className="eyebrow" style={{ color: 'rgba(255,255,255,.55)' }}>
            Artisan certifié · {VILLE}
          </span>
          <h2 className="cta-band-title">
            Votre toiture mérite<br />un artisan de confiance.
          </h2>
          <p className="cta-band-sub">
            Devis détaillé poste par poste · Réponse sous 24 h · Garantie décennale MAAF · Qualibat RGE
          </p>
          <div className="cta-band-btns">
            <a href={`tel:${PHONE_TEL}`} className="btn btn-accent btn-lg">
              <Icon name="phone" size={18} /> {PHONE_DISPLAY}
            </a>
            <button className="btn btn-band-ghost btn-lg" onClick={onCta}>
              Demander un devis <Icon name="arrow" size={18} />
            </button>
          </div>
          <div className="cta-band-meta">
            <span><Icon name="check" size={13} /> Sans engagement</span>
            <span><Icon name="check" size={13} /> Déplacement gratuit</span>
            <span><Icon name="check" size={13} /> Paiement après réception</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════
   FOOTER + Sticky bar
   ════════════════════════════════════════════════════════════════════ */

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <img src="logo.png" alt="Matt's Couverture" className="foot-logo-img" />
            <p>Couvreur certifié à {VILLE}. Couverture, charpente, isolation, VELUX, ravalement : un artisan, un devis détaillé, un chantier propre.</p>
            <div className="foot-social">
              <a href="#" aria-label="Instagram"><Icon name="instagram" size={16} /></a>
              <a href="#" aria-label="Facebook"><Icon name="facebook" size={16} /></a>
              <a href="#" aria-label="LinkedIn"><Icon name="linkedin" size={16} /></a>
            </div>
          </div>
          <div>
            <h4>Contact</h4>
            <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
            <a href="mailto:contact@matt-couverture.fr">contact@matt-couverture.fr</a>
            <a>8 Chemin de la Plesse<br />91140 {VILLE}</a>
            <a>Lun–Sam · 08h–19h</a>
          </div>
          <div>
            <h4>Services</h4>
            <a href="#services">Travaux de couverture</a>
            <a href="#services">Recherche de fuite</a>
            <a href="#services">Travaux de charpente</a>
            <a href="#services">Isolation</a>
            <a href="#services">Nettoyage toiture / panneaux</a>
            <a href="#services">Pose de VELUX</a>
            <a href="#services">Ravalement &amp; Peinture</a>
          </div>
          <div>
            <h4>Mentions légales</h4>
            <a href="#">CGV</a>
            <a href="#">Mentions légales</a>
            <a href="#">Politique de confidentialité</a>
            <a href="#">Cookies</a>
            <a href="#">Plan du site</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Matt's Couverture — SIRET 000 000 000 00000 · Qualibat 3122 · RGE n° E-E211987</span>
          <span>Site conçu sans tracker · Conforme RGPD</span>
        </div>
      </div>
    </footer>
  );
}

function StickyBar({ onCta }) {
  return (
    <div className="sticky-bar" role="region" aria-label="Actions rapides">
      <a className="btn btn-accent" href={`tel:${PHONE_TEL}`}>
        <Icon name="phone" size={18} /> Appeler
      </a>
      <button className="btn btn-outline" style={{ background: '#fff' }} onClick={onCta}>
        <Icon name="edit" size={18} /> Devis
      </button>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   APP
   ════════════════════════════════════════════════════════════════════ */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#3D6FAF",
  "heroVariant": "form-right",
  "formDensity": "standard"
}/*EDITMODE-END*/;

function deriveAccent(hex) {
  const map = {
    '#3D6FAF': { ink: '#2A5089', soft: 'rgba(61,111,175,.10)', soft2: 'rgba(61,111,175,.18)' },
    '#C77A4F': { ink: '#8A4E2C', soft: 'rgba(199,122,79,.10)', soft2: 'rgba(199,122,79,.18)' },
    '#4A6275': { ink: '#2B3D4D', soft: 'rgba(74,98,117,.10)', soft2: 'rgba(74,98,117,.18)' },
    '#6F8460': { ink: '#46563A', soft: 'rgba(111,132,96,.10)', soft2: 'rgba(111,132,96,.20)' },
    '#2A2826': { ink: '#000000', soft: 'rgba(42,40,38,.08)', soft2: 'rgba(42,40,38,.15)' },
    '#2DAAE0': { ink: '#1475A0', soft: 'rgba(45,170,224,.10)', soft2: 'rgba(45,170,224,.18)' },
  };
  return map[hex] || map['#3D6FAF'];
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [toast, showToast] = useToast();

  useEffect(() => {
    const d = deriveAccent(t.accent);
    const r = document.documentElement;
    r.style.setProperty('--accent', t.accent);
    r.style.setProperty('--accent-ink', d.ink);
    r.style.setProperty('--accent-soft', d.soft);
    r.style.setProperty('--accent-soft-2', d.soft2);
    const styleId = '__accent-derived';
    let s = document.getElementById(styleId);
    if (!s) { s = document.createElement('style'); s.id = styleId; document.head.appendChild(s); }
    const enc = encodeURIComponent(t.accent);
    s.textContent = ".hero h1 .accent::after{background:url(\"data:image/svg+xml;utf8," +
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 8' preserveAspectRatio='none'>" +
      "<path d='M2 4 Q 10 0 20 4 T 40 4 T 60 4 T 80 4 T 100 4 T 120 4 T 140 4 T 160 4 T 180 4 T 198 4' " +
      "fill='none' stroke='" + enc + "' stroke-width='2.2' stroke-linecap='round'/></svg>\") center/100% 100% no-repeat}";
  }, [t.accent]);

  const openHeroForm = useCallback(() => {
    const el = document.getElementById('hero-form');
    if (!el) {
      scrollToId('zone');
      return;
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (el.animate) {
      el.animate(
        [{ boxShadow: 'var(--shadow-3), 0 0 0 4px var(--accent-soft)' },
         { boxShadow: 'var(--shadow-3), 0 0 0 14px var(--accent-soft-2)' },
         { boxShadow: 'var(--shadow-3), 0 0 0 4px var(--accent-soft)' }],
        { duration: 900, easing: 'ease-out' }
      );
    }
    setTimeout(() => {
      const first = el.querySelector('input, select, textarea');
      if (first) first.focus({ preventScroll: true });
    }, 600);
  }, []);

  const handleSubmit = useCallback((origin) => {
    showToast(origin === 'hero'
      ? 'Demande envoyée ✓  Matt vous rappelle sous 24 h.'
      : 'Message envoyé ✓  Réponse personnalisée sous 48 h.');
  }, [showToast]);

  return (
    <React.Fragment>
      <Header onCta={openHeroForm} />
      <Hero variant={t.heroVariant} formDensity={t.formDensity} onSubmit={handleSubmit} />
      <Reassure />
      <Services />
      <Stats />
      <BeforeAfter />
      <Reviews />
      <Zone onSubmit={handleSubmit} />
      <CtaBand onCta={openHeroForm} />
      <Footer />
      <StickyBar onCta={openHeroForm} />
      {toast}

      <TweaksPanel title="Tweaks">
        <TweakSection label="Couleur d'accent">
          <TweakColor
            label="Palette"
            value={t.accent}
            options={['#3D6FAF', '#C77A4F', '#4A6275', '#6F8460', '#2A2826']}
            onChange={(v) => setTweak('accent', v)}
          />
          <div style={{ fontSize: 10.5, color: 'rgba(41,38,27,.5)', marginTop: -2 }}>
            Bleu Matt · Terracotta · Ardoise · Vert mousse · Anthracite
          </div>
        </TweakSection>
        <TweakSection label="Hero">
          <TweakRadio
            label="Disposition"
            value={t.heroVariant}
            options={[{ value: 'image-right', label: 'Photo →' }, { value: 'form-right', label: 'Form →' }]}
            onChange={(v) => setTweak('heroVariant', v)}
          />
          <TweakRadio
            label="Densité form"
            value={t.formDensity}
            options={[{ value: 'standard', label: '4 champs' }, { value: 'ultra', label: '2 champs' }]}
            onChange={(v) => setTweak('formDensity', v)}
          />
        </TweakSection>
        <TweakSection label="Actions">
          <TweakButton label="Ouvrir le formulaire devis" onClick={openHeroForm} />
        </TweakSection>
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
