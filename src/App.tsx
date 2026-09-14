import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, ChevronDown, Factory, Menu, Phone, Mail, MapPin, X, Wrench, Cog, Gauge, ShieldCheck } from 'lucide-react';
import { clients, products } from './data';

const site = {
  phone1: '+91 9711200181', phone2: '+91 7718867181', email: 'info@masgroup.in'
};

function usePageTitle(title: string, description?: string) {
  useEffect(() => {
    document.title = `${title} | MAS Group`;
    const m = document.querySelector('meta[name="description"]');
    if (m && description) m.setAttribute('content', description);
  }, [title, description]);
}

function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const location = useLocation();
  useEffect(() => { setMobileOpen(false); setProductsOpen(false); }, [location.pathname]);
  return <>
    <header className="mobile-topbar">
      <Link className="brand" to="/" aria-label="MAS Group home"><img src="/images/00_brand/mas_group_cover_logo.png" alt="MAS Group" /></Link>
      <button className="menu-btn" onClick={() => setMobileOpen(v => !v)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button>
    </header>
    {mobileOpen && <div className="sidebar-backdrop" onClick={() => setMobileOpen(false)}/>}
    <aside className={`sidebar${mobileOpen ? ' sidebar-open' : ''}`}>
      <Link className="brand sidebar-brand" to="/" aria-label="MAS Group home"><img src="/images/00_brand/mas_group_cover_logo.png" alt="MAS Group" /></Link>
      <nav className="sidebar-nav" aria-label="Primary">
        <NavLink to="/about">About</NavLink>
        <div className="sidebar-products">
          <button className={location.pathname.startsWith('/products') ? 'active' : ''} onClick={() => setProductsOpen(v => !v)} aria-expanded={productsOpen}>Products <ChevronDown size={15} className={productsOpen ? 'chevron-open' : ''}/></button>
          {productsOpen && <div className="sidebar-submenu">
            <Link to="/products">All Products</Link>
            {products.map(p => <Link key={p.slug} to={`/products/${p.slug}`}>{p.name}</Link>)}
          </div>}
        </div>
        <NavLink to="/capabilities">Capabilities</NavLink>
        <NavLink to="/clients">Clients</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <Link className="button button-primary sidebar-cta" to="/contact">Discuss Your Requirement</Link>
    </aside>
  </>;
}

function Footer(){ return <footer className="footer">
  <div className="container footer-grid">
    <div><img className="footer-logo" src="/images/00_brand/mas_group_contact_logo.png" alt="MAS Group"/><p>Engineering precision into every coil.</p><p className="muted-light">Rolling mills and strip processing line equipment — from design through commissioning and support.</p></div>
    <div><h4>Products</h4>{products.slice(0,6).map(p=><Link key={p.slug} to={`/products/${p.slug}`}>{p.name}</Link>)}</div>
    <div><h4>Company</h4><Link to="/about">About MAS</Link><Link to="/capabilities">Capabilities</Link><Link to="/clients">Clients</Link><Link to="/contact">Contact</Link></div>
    <div><h4>Contact</h4><a href={`mailto:${site.email}`}>{site.email}</a><a href={`tel:${site.phone1.replace(/\s/g,'')}`}>{site.phone1}</a><a href={`tel:${site.phone2.replace(/\s/g,'')}`}>{site.phone2}</a><p className="muted-light">Bahadurgarh & Faridabad, Haryana, India</p></div>
  </div>
  <div className="container footer-bottom"><span>© {new Date().getFullYear()} MAS Group</span><span>Engineering your steel processing future — one coil at a time.</span></div>
</footer> }

function Layout(){ const {pathname}=useLocation(); useEffect(()=>{window.scrollTo({top:0, behavior:'smooth'});},[pathname]); return <div className="app-shell"><Sidebar/><div className="main-col"><main><Routes>
<Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/products" element={<ProductsPage/>}/><Route path="/products/:slug" element={<ProductPage/>}/><Route path="/capabilities" element={<Capabilities/>}/><Route path="/clients" element={<Clients/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/>
</Routes></main><Footer/></div></div> }

function SectionHead({eyebrow,title,copy}:{eyebrow:string,title:string,copy?:string}){return <div className="section-head"><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{copy&&<p>{copy}</p>}</div>}

function Home(){ usePageTitle('Steel Processing Line Equipment','MAS Group designs, manufactures, commissions and supports rolling mills and steel strip processing lines.'); return <>
<section className="hero" style={{backgroundImage:'linear-gradient(90deg, rgba(6,21,50,.97) 0%, rgba(6,21,50,.78) 48%, rgba(6,21,50,.28) 100%), url(/images/00_brand/cover_factory_background.webp)'}}>
<div className="container hero-inner"><div className="hero-copy"><div className="eyebrow red">Steel Processing Line Equipment</div><h1>Engineering<br/>Precision Into<br/><span>Every Coil</span></h1><p>MAS Group designs, manufactures, commissions and supports rolling mills and strip processing lines for the steel industry — from standalone equipment to integrated greenfield and modernization projects.</p><div className="button-row"><Link className="button button-primary" to="/products">Explore Our Products <ArrowRight size={18}/></Link><Link className="button button-outline-light" to="/contact">Discuss Your Requirement</Link></div></div>
<div className="hero-badges"><span>Design</span><span>Manufacturing</span><span>Commissioning</span><span>Support</span></div></div></section>
<section className="section"><div className="container intro-grid"><div><SectionHead eyebrow="MAS Group" title="Engineering Solutions for Flat Steel Processing"/><p className="lead">An engineering-driven organization focused on the design, manufacturing and turnkey execution of rolling mills and strip processing lines.</p><p>Our capabilities cover complete cold rolling and strip processing systems, including greenfield projects, revamping, modernization and performance upgrades of existing plants.</p><Link className="text-link" to="/about">About MAS Group <ArrowRight size={17}/></Link></div><div className="metric-panel"><div><strong>115,000+</strong><span>sq. ft. fabrication facilities</span></div><div><strong>End-to-End</strong><span>Design → Manufacturing → Commissioning → Support</span></div><div><strong>Greenfield + Revamp</strong><span>New lines and modernization of existing plants</span></div></div></div></section>
<section className="section section-soft"><div className="container"><SectionHead eyebrow="Product Portfolio" title="Rolling Mills & Steel Processing Lines" copy="Engineered systems across cold rolling, surface preparation, coating, finishing, inspection and coil processing."/><div className="product-grid">{products.map(p=><ProductCard key={p.slug} p={p}/>)}</div></div></section>
<section className="section dark-section"><div className="container capabilities-grid"><div><SectionHead eyebrow="Capabilities" title="From Concept to Commissioning" copy="Integrated engineering capability throughout the equipment lifecycle."/><Link className="button button-outline-light" to="/capabilities">Explore Our Capabilities</Link></div><div className="cap-list"><Cap icon={<Cog/>} t="Design & Engineering" c="Engineering and equipment design for rolling mills, process lines, upgrades and auxiliary systems."/><Cap icon={<Factory/>} t="Manufacturing" c="Fabrication and equipment manufacturing supported by modern production facilities."/><Cap icon={<Wrench/>} t="Commissioning" c="Site execution and commissioning support for new lines and modernization projects."/><Cap icon={<Gauge/>} t="Revamping & Modernization" c="Upgrade existing systems for new requirements, automation, reliability and performance."/></div></div></section>
<section className="global-section" style={{backgroundImage:'linear-gradient(rgba(4,18,43,.84),rgba(4,18,43,.88)),url(/images/00_brand/global_performance_map.webp)'}}><div className="container"><div className="global-copy"><div className="eyebrow red">Global Performance</div><h2>Engineered for Global Performance</h2><p>MAS Group combines engineering, manufacturing, execution and support capabilities to serve the requirements of the global steel processing industry.</p></div></div></section>
<section className="section"><div className="container"><SectionHead eyebrow="Our Clients" title="Trusted Across the Steel Industry" copy="A selection of organizations presented in the MAS Group corporate brochure."/><LogoGrid limit={18}/><div className="center"><Link className="text-link" to="/clients">View client portfolio <ArrowRight size={17}/></Link></div></div></section>
<CTA/>
</> }

function ProductCard({p}:{p:(typeof products)[number]}){return <Link className="product-card" to={`/products/${p.slug}`}><div className="product-image"><img src={p.hero} alt={`${p.name} engineering render`} loading="lazy"/></div><div className="product-content"><span>{p.subtitle}</span><h3>{p.name}</h3><p>{p.summary}</p><div className="card-link">View technical details <ArrowRight size={17}/></div></div></Link>}
function Cap({icon,t,c}:{icon:React.ReactNode,t:string,c:string}){return <div className="cap-item"><div className="cap-icon">{icon}</div><div><h3>{t}</h3><p>{c}</p></div></div>}
function CTA(){return <section className="cta"><div className="container cta-inner"><div><div className="eyebrow">Start a Technical Discussion</div><h2>Have a Steel Processing Requirement?</h2><p>Share your strip dimensions, material, production target and process requirement with our engineering team.</p></div><Link className="button button-light" to="/contact">Discuss Your Requirement <ArrowRight size={18}/></Link></div></section>}

function About(){usePageTitle('About MAS Group');return <><PageHero eyebrow="About MAS Group" title="Engineering-Driven. Execution-Focused." copy="Rolling mills and steel processing lines engineered from concept through commissioning and support."/>
<section className="section"><div className="container about-grid"><div><SectionHead eyebrow="Who We Are" title="Engineering for the Steel Processing Industry"/><p className="lead">MAS Group is an engineering-driven organization dedicated to design, manufacturing and turnkey execution for rolling mills and strip processing lines.</p><p>Backed by advanced design centers, modern fabrication facilities exceeding 115,000 sq. ft. and a multidisciplinary engineering team, MAS Group focuses on equipment built for precision, reliability and long-term performance.</p><p>Capabilities extend from greenfield execution of integrated Cold Rolling Mill and Process Line complexes to revamping, modernization and performance upgrading of existing plants.</p></div><div className="photo-frame"><img src="/images/01_chairman/chairman_portrait.webp" alt="MAS Group chairman"/><div><strong>Chairman’s Desk</strong><p>Supporting customers not merely as suppliers, but as trusted engineering partners.</p></div></div></div></section>
<section className="section section-soft"><div className="container"><SectionHead eyebrow="What We Deliver" title="Integrated Project Capability"/><div className="four-grid"><Info t="Greenfield Projects" c="Integrated rolling mill and process line complexes from engineering through execution."/><Info t="Revamping" c="Modernization and performance upgrading of existing rolling and processing equipment."/><Info t="Standalone Equipment" c="Specialized machines and auxiliary systems for new and existing lines."/><Info t="Lifecycle Support" c="Engineering, manufacturing, commissioning and technical support."/></div></div></section><CTA/></>}
function Info({t,c}:{t:string,c:string}){return <div className="info-card"><div className="red-rule"/><h3>{t}</h3><p>{c}</p></div>}

function ProductsPage(){usePageTitle('Rolling Mills & Steel Processing Lines');return <><PageHero eyebrow="Product Range" title="Rolling Mills & Steel Processing Lines" copy="Equipment across the flat steel processing value chain — from pickling and cold rolling through cleaning, coating, levelling, slitting and finishing."/><section className="section section-soft"><div className="container"><div className="product-grid">{products.map(p=><ProductCard key={p.slug} p={p}/>)}</div></div></section><CTA/></>}

function ProductPage(){const {slug}=useParams(); const p=products.find(x=>x.slug===slug); const nav=useNavigate(); usePageTitle(p?.name || 'Products',p?.summary); useEffect(()=>{if(!p) nav('/products',{replace:true})},[p,nav]); if(!p)return null; const related=products.filter(x=>x.slug!==p.slug).slice(0,3); return <>
<section className="product-hero"><div className="container product-hero-grid"><div><div className="eyebrow">Steel Processing Equipment</div><h1>{p.name}</h1><h2>{p.subtitle}</h2><p>{p.summary}</p><Link className="button button-primary" to="/contact">Discuss Your Requirement <ArrowRight size={18}/></Link></div><div className="machine-stage"><img src={p.hero} alt={`${p.name} engineering render`}/></div></div></section>
<section className="section"><div className="container product-detail-grid"><div><SectionHead eyebrow="Overview" title={`Engineered ${p.name}`}/>{p.longDescription.map((x,i)=><p key={i} className={i===0?'lead':''}>{x}</p>)}</div><div className="highlight-box"><h3>Key Capabilities</h3>{p.highlights.map(x=><div key={x} className="highlight-row"><ShieldCheck size={20}/><span>{x}</span></div>)}</div></div></section>
<section className="section section-soft"><div className="container"><SectionHead eyebrow="Technical Data" title="Technical Specifications"/><div className="spec-wrap"><table className="spec-table"><thead><tr><th>Parameter</th><th>Specification</th></tr></thead><tbody>{p.specs.map(([a,b])=><tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody></table></div><p className="spec-note">Specifications shown are brochure reference values. Final configuration depends on the application and project engineering.</p></div></section>
{p.gallery.length>0&&<section className="section"><div className="container"><SectionHead eyebrow="Product Images" title="Engineering & Installation Gallery"/><div className="gallery">{p.gallery.map((x,i)=><img key={x} src={x} loading="lazy" alt={`${p.name} ${i+1}`}/>)}</div></div></section>}
<section className="section section-soft"><div className="container"><SectionHead eyebrow="Related Solutions" title="Explore More MAS Equipment"/><div className="product-grid three">{related.map(r=><ProductCard key={r.slug} p={r}/>)}</div></div></section><CTA/></>}

function Capabilities(){usePageTitle('Capabilities');return <><PageHero eyebrow="Capabilities" title="Engineering Across the Project Lifecycle" copy="From equipment design and manufacturing to commissioning, modernization and support."/><section className="section"><div className="container capability-pages"><CapBlock n="01" t="Design & Engineering" c="MAS Group develops engineering solutions for rolling mills, strip processing lines and specialized equipment. Engineering scope supports new installations as well as revamping and modernization of existing plants."/><CapBlock n="02" t="Manufacturing" c="Modern fabrication facilities exceeding 115,000 sq. ft. support the manufacture and assembly of equipment for rolling mills and steel processing lines."/><CapBlock n="03" t="Commissioning" c="Site execution and commissioning support help transition engineered systems from manufacturing to operating production equipment."/><CapBlock n="04" t="Revamping & Modernization" c="Existing mills and process lines can be upgraded to address new production requirements, equipment obsolescence, automation improvements or performance enhancement."/><CapBlock n="05" t="Support" c="Technical support for delivered machinery and systems forms part of MAS Group’s lifecycle engineering approach."/></div></section><CTA/></>}
function CapBlock({n,t,c}:{n:string,t:string,c:string}){return <div className="cap-block"><div className="cap-number">{n}</div><div><h2>{t}</h2><p>{c}</p></div></div>}

function Clients(){usePageTitle('Our Clients');return <><PageHero eyebrow="Track Record" title="Our Clients" copy="Organizations presented in the MAS Group corporate brochure across steel, metals and industrial engineering."/><section className="section"><div className="container"><LogoGrid/><p className="spec-note center-text">Logos are presented in the “Our Clients” context used in the corporate brochure. Project-specific scope and dates are not implied here.</p></div></section><CTA/></>}
function LogoGrid({limit}:{limit?:number}){const arr=limit?clients.slice(0,limit):clients; return <div className="logo-grid">{arr.map(x=><div className="logo-cell" key={x}><img src={`/images/13_clients/${x}.png`} alt={x.replaceAll('_',' ')} loading="lazy"/></div>)}</div>}

function Contact(){usePageTitle('Contact'); const [form,setForm]=useState({name:'',company:'',email:'',country:'',product:'',details:''}); const submit=(e:React.FormEvent)=>{e.preventDefault(); const subject=encodeURIComponent(`Website enquiry - ${form.product||'Steel processing requirement'} - ${form.company||form.name}`); const body=encodeURIComponent(`Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\nCountry: ${form.country}\nProduct/Line: ${form.product}\n\nRequirement:\n${form.details}`); window.location.href=`mailto:${site.email}?subject=${subject}&body=${body}`}; return <><PageHero eyebrow="Contact MAS Group" title="Let’s Build Stronger Futures Together" copy="Tell us about your rolling mill, processing line, modernization project or specialized equipment requirement."/>
<section className="section"><div className="container contact-grid"><form className="contact-form" onSubmit={submit}><h2>Discuss Your Requirement</h2><div className="form-grid"><label>Name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Company<input value={form.company} onChange={e=>setForm({...form,company:e.target.value})}/></label><label>Email<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Country<input value={form.country} onChange={e=>setForm({...form,country:e.target.value})}/></label><label className="full">Product / Line<select value={form.product} onChange={e=>setForm({...form,product:e.target.value})}><option value="">Select a product</option>{products.map(p=><option key={p.slug}>{p.name}</option>)}<option>Revamp / Modernization</option><option>Other</option></select></label><label className="full">Requirement<textarea required rows={6} value={form.details} onChange={e=>setForm({...form,details:e.target.value})} placeholder="Strip width, thickness, material grade, target speed/capacity and project scope..."/></label></div><button className="button button-primary" type="submit">Prepare Email Enquiry <ArrowRight size={18}/></button><p className="form-note">This opens your email client and sends the enquiry to {site.email}. No form data is stored by this website.</p></form>
<div className="contact-cards"><ContactCard icon={<Mail/>} t="Email" lines={[site.email]}/><ContactCard icon={<Phone/>} t="Telephone" lines={[site.phone1,site.phone2]}/><ContactCard icon={<MapPin/>} t="Delhi Office" lines={['SSG Majesty Mall, Plot No. 2, 2F-225, Road No. 43, Guru Harkishan Marg, Pitampura, Delhi – 110034, India']}/><ContactCard icon={<MapPin/>} t="Mumbai Office" lines={['Centurion Business Park, 1304 & 1305, Plot No. A 84/85, SG Barve Rd, Wagle Industrial Estate, Thane, Maharashtra 400604, India']}/><ContactCard icon={<Factory/>} t="Works" lines={['45th km Stone, Delhi-Rohtak Road, Rohad, Bahadurgarh, Dist. Jhajjar – 124501, Haryana, India','Plot No. 82,83 & 90,91, Sector-59, Phase-II, Ballabhgarh, Haryana, India']}/></div></div></section></>}
function ContactCard({icon,t,lines}:{icon:React.ReactNode,t:string,lines:string[]}){return <div className="contact-card"><div className="contact-icon">{icon}</div><div><h3>{t}</h3>{lines.map(x=><p key={x}>{x}</p>)}</div></div>}
function PageHero({eyebrow,title,copy}:{eyebrow:string,title:string,copy:string}){return <section className="page-hero"><div className="container"><div className="eyebrow red">{eyebrow}</div><h1>{title}</h1><p>{copy}</p></div></section>}
function NotFound(){return <section className="section"><div className="container center not-found"><h1>404</h1><p>We couldn’t find that page.</p><Link className="button button-primary" to="/">Return Home</Link></div></section>}
export default function App(){return <Layout/>}
