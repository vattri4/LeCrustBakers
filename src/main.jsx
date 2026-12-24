import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Instagram, Menu, Phone, X } from 'lucide-react';
import './styles.css';

const contact = { phone: '9720561199', email: 'support@lecrust.in' };
const products = [
  {
    no: '01', name: 'Sliced Brown Bread', type: '400 g · High fibre',
    desc: 'A soft, everyday brown loaf, ready for breakfast toast, sandwiches and all the little meals in between. The pack highlights protein and fibre, with no palm oil or added colours.',
    front: '/images/lecrust-brown-bread-front.jpg', back: '/images/lecrust-brown-bread-back.jpg', tag: 'Everyday favourite',
  },
  {
    no: '02', name: 'No-Maida Brown Bread', type: '400 g · No maida',
    desc: 'A brown bread option made without maida, with high fibre and no palm oil. Enjoy it toasted, in a quick sandwich or alongside your favourite breakfast.',
    front: '/images/lecrust-no-maida-bread-front.jpg', back: '/images/lecrust-no-maida-bread-back.jpg', tag: 'No maida',
  },
];

function App() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', interest: '', message: '' });
  const submit = (e) => {
    e.preventDefault();
    const body = `Hello LeCrust!\n\nName: ${form.name}\nEmail: ${form.email}\nInterested in: ${form.interest || 'General enquiry'}\n\n${form.message}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Enquiry for LeCrust')}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const close = () => setMenu(false);
  return <>
    <header className="topbar"><a className="brand" href="#home" onClick={close}>Le<span>Crust</span><i>.</i></a><nav className={menu ? 'nav open' : 'nav'}><a href="#breads" onClick={close}>Our breads</a><a href="#story" onClick={close}>Our way</a><a href="#enquire" onClick={close}>Get in touch</a></nav><a className="header-cta" href="#enquire">Let’s talk <ArrowUpRight size={16}/></a><button className="menu-toggle" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X/> : <Menu/>}</button></header>
    <main>
      <section className="hero" id="home"><div className="hero-copy"><p className="eyebrow"><span/> A better kind of everyday</p><h1>Good bread.<br/><em>Good things.</em></h1><p className="hero-text">Meet LeCrust brown bread: a wholesome, easy-to-love loaf for toast, sandwiches and everyday meals.</p><div className="hero-actions"><a className="button dark" href="#breads">Meet the breads <ArrowRight size={17}/></a><a className="text-link" href="#story">Our approach <ArrowDown size={15}/></a></div><div className="hero-note"><span className="note-line"/><span>Made for everyday moments<br/><b>Fresh ideas for your breakfast table.</b></span></div></div><div className="hero-visual product-hero"><img src="/images/lecrust-brown-bread-front.jpg" alt="Front of a LeCrust 400 gram sliced brown bread pack"/><div className="hero-stamp"><span>GOODNESS</span><strong>IN EVERY</strong><span>SLICE · LECRUST</span></div><div className="image-caption">A good start<br/>to the day.</div></div><div className="vertical-label">LECRUST BREAD · MADE FOR EVERYDAY</div></section>
      <section className="intro" id="story"><span className="section-index">01 / OUR WAY</span><p>Everyday bread should bring a little more <em>goodness</em> to the table. LeCrust makes familiar favourites for breakfast, lunch and everything in between.</p><a className="round-link" href="#breads" aria-label="Explore our breads"><ArrowDown/></a></section>
      <section className="breads" id="breads"><div className="section-heading"><div><span className="section-index">02 / FROM LECRUST</span><h2>Find your <em>everyday loaf.</em></h2></div><p>Two brown bread favourites,<br/>ready for your next good meal.</p></div><div className="bread-grid">{products.map(p => <article className="bread-card" key={p.no}><div className="product-pair"><figure className="bread-photo"><img src={p.front} alt={`Front of LeCrust ${p.name} packaging`} loading="lazy"/><figcaption>Front</figcaption><span className="bread-tag">{p.tag}</span><span className="bread-number">{p.no}</span></figure><figure className="bread-photo"><img src={p.back} alt={`Back of LeCrust ${p.name} packaging`} loading="lazy"/><figcaption>Back</figcaption></figure></div><div className="bread-info"><div><h3>{p.name}</h3><span className="bread-type">{p.type}</span></div><p>{p.desc}</p><a href="#enquire" aria-label={`Enquire about ${p.name}`}><ArrowUpRight/></a></div></article>)}</div></section>
      <section className="manifesto"><div className="manifesto-img"><img src="/images/lecrust-no-maida-bread-front.jpg" alt="LeCrust no-maida brown bread pack" loading="lazy"/></div><div className="manifesto-copy"><span className="section-index">03 / THE LECRUST PROMISE</span><h2>Goodness for<br/><em>everyday living.</em></h2><p>From a quick morning toast to a generous sandwich, LeCrust brown bread brings a satisfying, high-fibre option to the meals you already love. Check the pack for full ingredient and nutrition information.</p><a className="text-link" href="#enquire">Ask us about our breads <ArrowRight size={16}/></a><span className="manifesto-mark">L.</span></div></section>
      <section className="enquiry" id="enquire"><div className="enquiry-copy"><span className="section-index">04 / SAY HELLO</span><h2>Let’s make<br/>something <em>good.</em></h2><p>Want to know more about our breads or discuss an order? We’d love to hear from you.</p><div className="contact-lines"><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={`tel:+91${contact.phone}`}>+91 {contact.phone}</a></div><a className="whatsapp-link" href={`https://wa.me/91${contact.phone}`} target="_blank" rel="noreferrer"><span className="wa-dot">✳</span> WhatsApp us <ArrowUpRight size={15}/></a></div><form className="contact-form" onSubmit={submit}><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="What should we call you?"/></label><label>Email address<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label><label>I’m interested in<select value={form.interest} onChange={e=>setForm({...form,interest:e.target.value})}><option value="">Choose one (optional)</option><option>Brown bread</option><option>Wholesale / retail supply</option><option>Events and catering</option><option>Something else</option></select></label><label>Your message<textarea required rows="3" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell us a little about it…"/></label><button className="button dark" type="submit">Send your enquiry <ArrowRight size={17}/></button>{sent && <small className="form-note">Your enquiry is ready in your email app.</small>}</form></section>
    </main><footer><a className="brand" href="#home">Le<span>Crust</span><i>.</i></a><span>Good bread for everyday moments.</span><div className="footer-right"><a href={`mailto:${contact.email}`}>{contact.email}</a><a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={16}/> Instagram</a><span>© {new Date().getFullYear()} LeCrust</span></div></footer><a className="floating-wa" href={`https://wa.me/91${contact.phone}`} target="_blank" rel="noreferrer" aria-label="WhatsApp LeCrust" title="WhatsApp LeCrust">✳</a>
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
