import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const Arrow = ({ diagonal = false }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
    {diagonal ? <path d="M5 19 19 5M7 5h12v12" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}
  </svg>
);

const heroImages = [
  '/images/IMG_20260625_190154_347.jpg',
  '/images/IMG_20260901_104848_465.jpg',
  '/images/IMG_20261014_173426_165.jpg',
];

function HeroCarousel() {
  const [activeImage, setActiveImage] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <>
      <div className="hero-image" aria-hidden="true">
        {heroImages.map((image, index) => (
          <div
            key={image}
            className={`hero-slide${index === activeImage ? ' active' : ''}`}
            style={{ backgroundImage: `url("${image}")` }}
          />
        ))}
      </div>
      <div className="hero-content">
        <div className="eyebrow hero-eyebrow"><span /> OBRA CIVIL &amp; CONSTRUCIÓN</div>
        <h1>Remexemos<br /> <em>a terra</em></h1>
      </div>
      <div className="hero-carousel-controls" role="group" aria-label="Controis das imaxes da portada">
        {heroImages.map((image, index) => (
          <button
            key={image}
            type="button"
            className={`hero-carousel-dot${index === activeImage ? ' active' : ''}`}
            aria-label={`Mostrar imaxe ${index + 1}`}
            aria-pressed={index === activeImage}
            onClick={() => setActiveImage(index)}
          />
        ))}
        <button type="button" className="hero-carousel-toggle" onClick={() => setPlaying((current) => !current)}>
          {playing ? 'Pausar' : 'Reproducir'}
        </button>
      </div>
    </>
  );
}

const services = [
  { title: 'Movemento de terras', icon: 'terrain' },
  { title: 'Captacións de auga', icon: 'water' },
  { title: 'Espazos públicos', text: 'Prazas, parques, fontes, beirarrúas...', icon: 'park' },
  { title: 'Canalizacións', icon: 'pipes' },
  { title: 'Firmes de formigón, adoquín ou rega asfáltica', icon: 'road' },
  { title: 'Camiños e pistas', icon: 'path' },
  { title: 'Derrumbes e desescombros', icon: 'demolition' },
  { title: 'Contenedores', text: 'Servizo de contenedores para a recollida de entullo da construcción.', icon: 'debris' },
  { title: 'Portes', text: 'Portes de maquinaria ou terra.', icon: 'transport' },
];

const machinery = [
  { title: 'Escavadoras', icon: 'excavator', detail: '21 tn - 8 tn - 3 tn - 1,8 tn' },
  { title: 'Motoniveladora', icon: 'grader' },
  { title: 'Camión Grúa', icon: 'craneTruck' },
  { title: 'Camións de obra', icon: 'earthTruck', detail: '25 tn - 6 tn - 2 tn' },
  { title: 'Góndola', icon: 'lowloader' },
  { title: 'Portacontedores', icon: 'containerTruck' },
  { title: 'Bañeiras', icon: 'tipper' },
  { title: 'Rodillos compactadores', icon: 'roller', detail: '13 tn - 3 tn' },
  
  
  
  
];

const machineryIcons = {
  excavator: 'M5 38h22a4 4 0 0 0 0-8H5a4 4 0 0 0 0 8Zm3-4h1m5 0h1m5 0h1m5 0h1M8 30V20h8l4 4v6M11 20v-6h7l4 10M22 24l8-12 5 2-7 11M30 12l5-3 6 11-4 2-2-8M41 20l3 5-2 5-5-8',
  dumper: 'M6 34h35M8 31V21h22l-3 10H8Zm2-10-2-7h24l-2 7M32 31v-8h6l4 5v6M35 23v5h7M9 34a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm26 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z',
  chimpin: 'M4 23h21v8H4v-8Zm2 0v-5h19v5M25 29h5l2-7h5l3 7h3v4h-3M25 31h5M30 22v-6h5m-4 3h7M8 35a4 4 0 1 0 8 0 4 4 0 0 0-8 0Zm26 0a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z',
  truck: 'M4 33h28V22H4v11Zm2-11V12h24l2 10H6Zm26 11h11v-8l-4-5h-7m4 0v5h7M9 33a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm26 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z',
  craneTruck: 'M3 33V24h8l4 4v5H3Zm7-9v4h5M15 33h28v-6H15v6ZM20 27v-4h8v4M23 23 37 8l3 2-12 13M37 8l3-1 3 4-3 1M42 11v9m0 0a2 2 0 1 1-2 2M6 35a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm24 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z',
  lowloader: 'M3 32V22h8l4 5v5H3Zm7-10v5h5M15 30h5l3 5h16l4-7h2l-3 9H22l-4-5h-3M5 35a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm22 2a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm7 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z',
  tipper: 'M3 33V23h8l4 5v5H3Zm7-10v5h5M15 33h29M19 18h25l-3 12H22l-3-12Zm2 2 3 8h15M6 35a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm23 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm9 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z',
  earthTruck: 'M3 33V23h8l4 5v5H3Zm7-10v5h5M15 33h29M19 20h25l-3 10H22l-3-10Zm3 0 4-4 4 2 4-5 5 5 3 2M6 35a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm22 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm10 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z',
  containerTruck: 'M3 33V23h8l4 5v5H3Zm7-10v5h5M15 33h29M20 17h23l-2 13H22l-2-13Zm-2 0h27M25 21l1 6m6-6v6m6-6-1 6M6 35a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm22 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm10 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z',
  roller: 'M6 32h19V20H6v12Zm4-12v-8h9l4 8M13 12v8M25 25h8v7h-8M33 31h9M6 35a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm22 0a6 6 0 1 0 12 0 6 6 0 0 0-12 0Z',
  grader: 'M4 34h40M8 31h29l-4-9H17l-5 5H8v4Zm12-9v-8h8l3 8M23 14v8M17 31l4 5h9l3-5M4 34a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm30 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z',
};

function MachineryIcon({ type }) {
  return <svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d={machineryIcons[type]} /></svg>;
}

function ServiceIcon({ type }) {
  if (type === 'terrain') return <svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M4 35 15 24l7 6 9-13 13 18H4Z" /><path d="M7 41h34M31 10v7m-4-4h8" /></svg>;
  if (type === 'water') return <svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M24 5S11 20 11 28a13 13 0 0 0 26 0C37 20 24 5 24 5Z" /><path d="M17 29a7 7 0 0 0 7 7" /></svg>;
  if (type === 'park') return <svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M13 26a9 9 0 1 1 7-15 8 8 0 0 1 4 15H13ZM17 25v15M10 40h30M27 27v7h15v-7M25 34h19M28 34v6m13-6v6M27 30h15" /></svg>;
  if (type === 'pipes') return <svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M5 12h16v6H5zM21 14h9a8 8 0 0 1 8 8v5M21 17h8a5 5 0 0 1 5 5v5M32 27h8v6h-8zM36 33v7M32 40h8" /></svg>;
  if (type === 'road') return <svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M18 7 8 41M30 7l10 34M24 8v5m0 6v6m0 7v9M4 41h40" /></svg>;
  if (type === 'path') return <svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M11 42c0-9 5-12 13-16 7-4 9-8 9-20M21 42c0-5 3-7 9-10 9-5 13-11 13-26M5 42h20M30 6h16" /></svg>;
  if (type === 'demolition') return <svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M6 38V12h14v8l4-3 4 5v8M10 17h3m-3 6h3m4-6v4M4 40h40M23 40l4-6 4 2 4-5 5 5 4 4M32 13l3-3m2 8h5m-6 4 3 3" /></svg>;
  if (type === 'debris') return <svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M4 21h40l-5 18H9L4 21ZM3 21h42M13 21l3-7 6 3 4-7 7 6 3-2 3 7M14 26l2 9m18-9-2 9M21 27v8m6-8v8M11 42h26" /></svg>;
  if (type === 'transport') return <svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M5 22h23v12H5V22Zm23 4h8l6 5v3H28v-8Zm3 0v5h10M10 34a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm23 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM8 14h25m-5-5 5 5-5 5M5 18h15" /></svg>;
  return null;
}

function ContactForm() {
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    fetch('/api/csrf/', { credentials: 'same-origin' }).catch(() => setStatus('unavailable'));
  }, []);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    try {
      const csrfResponse = await fetch('/api/csrf/', { credentials: 'same-origin' });
      if (!csrfResponse.ok) throw new Error('CSRF unavailable');
      const { csrfToken } = await csrfResponse.json();
      const data = Object.fromEntries(new FormData(form));
      const response = await fetch('/api/contact/', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', 'X-CSRFToken': csrfToken },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Submission failed');
      const { email_sent: emailSent } = await response.json();
      form.reset();
      setStatus(emailSent ? 'success' : 'saved');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <label>Nome<input name="name" autoComplete="name" maxLength="120" required placeholder="O teu nome" /></label>
        <label>Correo electrónico<input name="email" type="email" autoComplete="email" maxLength="254" required placeholder="O teu correo" /></label>
      </div>
      <label>Teléfono<input name="phone" type="tel" autoComplete="tel" maxLength="30" required placeholder="O teu teléfono" /></label>
      <label>Como podemos axudarche?<textarea name="message" rows="3" maxLength="5000" required placeholder="Cóntanos un pouco sobre o teu proxecto" /></label>
      <div className="form-bottom">
        <p>A túa mensaxe gardarase para que poidamos atender a túa consulta.</p>
        <button className="button button-light" disabled={status === 'sending'} type="submit">{status === 'sending' ? 'Enviando...' : 'Enviar mensaxe'} <Arrow diagonal /></button>
      </div>
      <p className="form-status" role="status">{status === 'success' ? 'Mensaxe enviada. Grazas por contactar con nós.' : status === 'saved' ? 'A mensaxe gardouse, pero non se puido enviar a notificación. Contacta connosco no 988 412 422.' : (status === 'error' || status === 'unavailable') ? 'Non se puido conectar co servidor. Téntao de novo máis tarde.' : ''}</p>
    </form>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Excave, inicio" onClick={closeMenu}><img className="brand-mark" src="/excave-logo-cortado.jpg" alt="Excave" /></a>
        <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Pechar' : 'Menú'} <span>{menuOpen ? '×' : '☰'}</span></button>
        <nav id="navigation" className={menuOpen ? 'navigation open' : 'navigation'} aria-label="Navegación principal">
          <a href="#nos" onClick={closeMenu}>Sobre nós</a><a href="#servizos" onClick={closeMenu}>Servizos</a><a href="#proxectos" onClick={closeMenu}>Maquinaria</a>
          <a className="nav-contact" href="#contacto" onClick={closeMenu}>Falamos?</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <HeroCarousel />
        </section>

        <section className="intro section-wrap" id="nos">
          <div className="intro-grid">
            <div><h2>Hai obras que<br /><em>deixan pegada.</em></h2></div>
            <div className="intro-copy"><p>En Excave remexemos na terra para construír espazos e infraestruturas que melloran o presente e nos achegan ao futuro.</p><p>Entendemos cada obra como unha responsabilidade: co proxecto, coas persoas e co lugar no que vivimos.</p></div>
          </div>
        </section>

        <section className="services" id="servizos">
          <div className="section-wrap">
            <div className="section-heading"><div><h2>Do papel<br /><em>á realidade.</em></h2></div></div>
            <div className="service-grid">{services.map((service) => <article className="service-card" key={service.title}><div className="service-top"><ServiceIcon type={service.icon} /></div><div><h3>{service.title}</h3>{service.text && <p>{service.text}</p>}</div><a href="#contacto" aria-label={`Consultar sobre ${service.title}`}><Arrow diagonal /></a></article>)}</div>
          </div>
        </section>

        <section className="machinery approach section-wrap" id="proxectos">
          <div className="machinery-heading"><h2>A nosa <em>maquinaria.</em></h2></div>
          <div className="service-grid">{machinery.map((machine) => <article className="service-card" key={machine.title}><div className="service-top"><MachineryIcon type={machine.icon} /></div><div><h3>{machine.title}</h3>{machine.detail && <p>{machine.detail}</p>}</div></article>)}</div>
        </section>

        <section className="contact" id="contacto"><div className="section-wrap">
          <div className="contact-grid">
            <div>
              <h2>Contacto</h2>
              <dl className="contact-details">
                <dt>Oficina técnica</dt>
                <dd><a href="mailto:tecnico@excavesl.com">tecnico@excavesl.com</a></dd>
                <dt>Administración</dt>
                <dd><a href="mailto:administracion@excavesl.com">administracion@excavesl.com</a></dd>
                <dt>Teléfono</dt>
                <dd><a href="tel:+34988412422">988 412 422</a></dd>
                <dt>Enderezo</dt>
                <dd><address>Rúa Fondougás Nº1<br />Castrelo do Val (Ourense)<br />32625</address></dd>
              </dl>
            </div>
            <ContactForm />
          </div>
        </div></section>
      </main>
      <footer className="footer"><div className="footer-top"><a className="brand footer-brand" href="#inicio"><img className="brand-mark" src="/excave-logo-cortado.jpg" alt="Excave" /></a><a className="back-top" href="#inicio">VOLVER ARRIBA ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} EXCAVE</span><span>OBRA CIVIL &amp; CONSTRUCIÓN</span><span>REMEXEMOS A TERRA</span></div></footer>
      <a className="whatsapp-float" href="https://wa.me/34687494294" target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp (abre nunha nova pestana)" title="Contactar por WhatsApp">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20 11.5a8.5 8.5 0 0 1-12.5 7.5L4 20l1-3.5a8.5 8.5 0 1 1 15-5Z" />
          <path d="M9 8.5c.3 2.8 2.7 5.2 5.5 5.5l1-1.2 1.8.9c-.2 1.1-.9 1.8-2 1.8-3.8-.2-7.5-3.9-7.7-7.7 0-1.1.7-1.8 1.8-2l.9 1.8L9 8.5Z" />
        </svg>
      </a>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
