import { useState } from "react";

const facebookUrl = "https://web.facebook.com/GeekonTechnologies";
const instagramUrl = "https://www.instagram.com/geekon.technologies";
const whatsappUrl = "https://wa.me/2348136695064";
const email = "hello@geekontechnologies.com";
const recoveryUrl = "https://recovery-plus-frontend.onrender.com";
const winrideUrl = "https://winride-web.onrender.com";

function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>;
}
function ExternalLinkIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 5h5v5" /><path d="m10 14 9-9" /><path d="M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" /></svg>;
}
function FacebookIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v3H6v4h3v8h4v-8h3.2l.8-4H13V9c0-.6.4-1 1-1Z" /></svg>;
}
function InstagramIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>;
}

const services = [
  { number: "01", title: "Web & Mobile Development", description: "Websites, mobile applications and digital platforms designed around real user and business needs." },
  { number: "02", title: "Software & Business Systems", description: "Purpose-built software that helps organisations manage information, services and everyday operations." },
  { number: "03", title: "AI & Intelligent Automation", description: "Practical AI integration and workflow automation, applied where it can make a measurable difference." },
  { number: "04", title: "Creative & Digital Media", description: "Brand identity, graphic design, digital campaigns and creative communication for businesses." },
];

const products = [
  { number: "01", name: "WINRIDE", category: "Mobility technology", description: "A ride-hailing platform designed to connect passengers and drivers through mobile applications, location technology and digital ride coordination.", stage: "Advanced development · Pre-production", link: winrideUrl, linkLabel: "Visit WINRIDE", featured: true },
  { number: "02", name: "Recovery+", category: "Digital wellness", description: "A recovery accountability and companionship platform helping people build healthier routines, track progress and stay connected to their goals.", stage: "Core product built · Production preparation", link: recoveryUrl, linkLabel: "Visit Recovery+", featured: true },
  { number: "03", name: "Stockpile", category: "Business & inventory technology", description: "A business-focused digital product in GOT's portfolio, associated with stock and inventory management. Product details and release status will be expanded as they are confirmed.", stage: "Development status to be confirmed", link: "", linkLabel: "Project overview", featured: false },
  { number: "04", name: "Berea Library", category: "Digital publishing & learning", description: "A Christian digital library intended to make books, audio resources and Bible content accessible through online reading and streaming.", stage: "Early development", link: "", linkLabel: "Project overview", featured: false },
  { number: "05", name: "FIX-It", category: "On-demand services", description: "A planned digital platform concept for connecting people with repair and maintenance services.", stage: "Concept development", link: "", linkLabel: "Project overview", featured: false },
];

const creativeWork = [
  { name: "AIM Marketing", description: "Campaign planning, promotional creative, social media content and advertising communication." },
  { name: "Krsny Paint", description: "Brand-related creative work and promotional design." },
  { name: "IOI Photography", description: "Photography and creative brand-related work." },
];

const aiApplications = [
  { title: "AI in our products", text: "Exploring and integrating AI into useful product experiences, including conversational assistance and intelligent workflows." },
  { title: "AI-assisted engineering", text: "Using AI tools to support research, debugging, prototyping and problem-solving while keeping engineering decisions and verification human-led." },
  { title: "Research & experimentation", text: "Testing practical applications of emerging AI capabilities and assessing where they can responsibly improve products and services." },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-container">
          <a href="#home" className="brand" aria-label="Geekon Technologies home" onClick={closeMenu}>
            <img src="/got-logo.png" alt="Geekon Technologies logo" className="brand-logo" />
            <span className="brand-name">Geekon<span>Technologies</span></span>
          </a>
          <button type="button" className={`menu-toggle ${menuOpen ? "active" : ""}`} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
            <span /><span /><span />
          </button>
          <nav id="primary-navigation" className={`site-nav ${menuOpen ? "open" : ""}`} aria-label="Primary navigation">
            <a href="#home" onClick={closeMenu}>Home</a><a href="#about" onClick={closeMenu}>About</a><a href="#services" onClick={closeMenu}>Services</a><a href="#products" onClick={closeMenu}>Products</a><a href="#ai" onClick={closeMenu}>AI & Innovation</a><a href="#portfolio" onClick={closeMenu}>Creative Work</a><a href="#contact" className="nav-cta" onClick={closeMenu}>Contact us</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero-section" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="eyebrow">Technology · Creativity · Innovation</p>
              <h1 id="hero-title">Building technology for <span>real life.</span></h1>
              <p className="hero-description">Geekon Technologies is a Nigerian technology company creating digital products, software and creative solutions to address practical needs. We bring engineering, thoughtful design and emerging technology together to make useful things.</p>
              <div className="hero-actions"><a href="#products" className="button button-primary">Explore our work <ArrowIcon /></a><a href="#contact" className="button button-secondary">Work with us</a></div>
              <div className="hero-trust"><span className="trust-line" /><span>Built with purpose. Grounded in real-world needs.</span></div>
            </div>
            <div className="hero-visual" aria-label="Geekon Technologies product and innovation portfolio">
              <div className="hero-card hero-card-main"><div className="hero-card-top"><span className="status-dot" /><span>Geekon Technologies / Portfolio</span></div><div className="hero-code"><span className="code-line long" /><span className="code-line medium" /><span className="code-line short" /><span className="code-line long" /><span className="code-line medium" /></div><div className="hero-card-footer"><span>IDEA</span><ArrowIcon /><span>BUILD</span><ArrowIcon /><span>IMPACT</span></div></div>
              <div className="floating-card floating-card-one"><strong>01</strong><span>Digital products</span></div><div className="floating-card floating-card-two"><strong>AI +</strong><span>Human-centred innovation</span></div>
            </div>
          </div>
        </section>

        <section id="about" className="section about-section" aria-labelledby="about-title">
          <div className="container two-column"><div><p className="section-label">01 / About Geekon</p><h2 id="about-title">Technology should <span>make things better.</span></h2></div><div className="about-copy"><p>Geekon Technologies (GOT) is focused on designing, developing and improving practical digital solutions. Our work spans software engineering, web and mobile applications, AI integration, digital products and creative services.</p><p>We build our own products while also helping businesses and organisations turn ideas into reliable digital experiences. We approach technology as a tool for solving problems, improving access and helping people work more effectively.</p><p>Our process combines curiosity, engineering discipline, creative thinking and continuous learning. We value useful outcomes over technology for its own sake.</p><a href="#services" className="text-link">Explore what we do <ArrowIcon /></a></div></div>
        </section>

        <section id="services" className="section services-section" aria-labelledby="services-title"><div className="container"><div className="section-heading"><div><p className="section-label">02 / What We Do</p><h2 id="services-title">Capabilities built <span>around real needs.</span></h2></div><p>From early ideas to working digital experiences, we combine technical and creative capabilities to help solve practical challenges.</p></div><div className="services-grid">{services.map((service) => <article className="service-card" key={service.number}><span className="service-number">{service.number}</span><h3>{service.title}</h3><p>{service.description}</p><a href="#contact" className="card-link">Discuss a project <ArrowIcon /></a></article>)}</div></div></section>

        <section id="products" className="section products-section" aria-labelledby="products-title"><div className="container"><div className="section-heading"><div><p className="section-label">03 / Digital Products & Ventures</p><h2 id="products-title">Ideas we are <span>bringing to life.</span></h2></div><p>Our product portfolio spans mobility, wellness, business tools, digital learning and on-demand services. Each project is presented at its actual stage of development.</p></div><div className="products-grid">{products.map((product) => <article className="product-card" key={product.name}><div className="product-card-top"><span className="product-tag">{product.category}</span><span className="product-index">{product.number}</span></div><h3>{product.name}</h3><p>{product.description}</p><div className="product-stage"><span>Development stage</span><strong>{product.stage}</strong></div>{product.link ? <a href={product.link} className="button button-small" target="_blank" rel="noopener noreferrer">{product.linkLabel}<ExternalLinkIcon /></a> : <span className="product-note">Portfolio project</span>}</article>)}</div><p className="portfolio-disclaimer">Development stages describe current project progress, not a guarantee of commercial availability. Product details will be updated as each project progresses.</p></div></section>

        <section id="ai" className="section ai-section" aria-labelledby="ai-title"><div className="container"><div className="ai-intro"><div><p className="section-label">04 / AI & Innovation</p><h2 id="ai-title">Useful intelligence. <span>Human purpose.</span></h2></div><p>We are interested in AI for what it can help people and organisations accomplish. Our approach is practical: identify a real need, test the right tools, evaluate the results and keep people responsible for the decisions that matter.</p></div><div className="ai-grid">{aiApplications.map((item, index) => <article className="ai-card" key={item.title}><span className="ai-number">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div><div className="ai-note"><strong>Our principle</strong><p>AI is a means, not the mission. We aim to apply it responsibly, transparently and where it adds genuine value.</p></div></div></section>

        <section id="portfolio" className="section creative-section" aria-labelledby="creative-title"><div className="container"><div className="portfolio-header"><div><p className="section-label">05 / Creative & Digital Work</p><h2 id="creative-title">Technology meets <span>creative thinking.</span></h2></div><p>Alongside product engineering, GOT has undertaken branding, promotional design and digital campaign work.</p></div><div className="creative-grid">{creativeWork.map((work, index) => <article className="creative-card" key={work.name}><span className="service-number">0{index + 1} / Creative work</span><h3>{work.name}</h3><p>{work.description}</p></article>)}</div></div></section>

        <section className="section approach-section"><div className="container approach-grid"><div><p className="section-label">06 / How We Work</p><h2>Build carefully. <span>Learn continuously.</span></h2></div><div className="approach-list"><article><strong>01</strong><div><h3>Understand the problem</h3><p>We start with the people, context and practical challenge behind an idea.</p></div></article><article><strong>02</strong><div><h3>Design and build</h3><p>We choose appropriate tools and build in stages, with attention to usability and reliability.</p></div></article><article><strong>03</strong><div><h3>Test and improve</h3><p>We use feedback and testing to find gaps, refine the experience and improve the product.</p></div></article></div></div></section>

        <section id="contact" className="section contact-section" aria-labelledby="contact-title"><div className="container contact-grid"><div><p className="section-label">07 / Let's Work Together</p><h2 id="contact-title">Have a challenge or an idea? <span>Let's talk.</span></h2><p className="contact-description">Whether you are exploring a digital product, need a software solution or want to discuss a creative project, tell us what you are working on.</p></div><div className="contact-actions"><a href={`mailto:${email}`} className="contact-method"><span>Email</span><strong>{email}</strong><ArrowIcon /></a><a href={whatsappUrl} className="contact-method" target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><strong>+234 813 669 5064</strong><ExternalLinkIcon /></a><a href={instagramUrl} className="contact-method" target="_blank" rel="noopener noreferrer"><span>Instagram</span><strong>@geekon.technologies</strong><ExternalLinkIcon /></a></div></div></section>
      </main>

      <footer className="site-footer"><div className="container footer-main"><div className="footer-brand"><a href="#home" className="brand footer-brand-link" aria-label="Geekon Technologies home"><img src="/got-logo.png" alt="Geekon Technologies logo" className="brand-logo" /><span className="brand-name">Geekon<span>Technologies</span></span></a><p>Technology, creativity and innovation — building digital solutions grounded in real-world needs.</p><div className="social-links" aria-label="Geekon Technologies social media"><a href={facebookUrl} className="social-link" target="_blank" rel="noopener noreferrer"><FacebookIcon /><span>Facebook</span></a><a href={instagramUrl} className="social-link" target="_blank" rel="noopener noreferrer"><InstagramIcon /><span>Instagram</span></a></div></div><div className="footer-links"><div><h3>Explore</h3><a href="#about">About</a><a href="#services">Services</a><a href="#products">Products</a><a href="#ai">AI & Innovation</a></div><div><h3>Connect</h3><a href="#contact">Contact us</a><a href={facebookUrl} target="_blank" rel="noopener noreferrer">Facebook</a><a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a></div></div></div><div className="container footer-bottom"><p>© {new Date().getFullYear()} Geekon Technologies. All rights reserved.</p><a href="#home" className="back-to-top">Back to top <ArrowIcon /></a></div></footer>
    </div>
  );
}
