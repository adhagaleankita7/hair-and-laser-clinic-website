import { useEffect, useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CalendarDays, ChevronRight, Clock3, HeartPulse, MapPin, Menu, Phone, Sparkles, Stethoscope, X } from 'lucide-react'
import './App.css'

const phoneDisplay = '099702 93612'
const phoneLink = 'tel:+919970293612'
const whatsappNumber = '919970293612'
const address = 'Lokmat Bhawan, A Wing, 205, Ramdaspeth, Nagpur, Maharashtra 440010, India.'

const dentalServices = [
  { title: 'Dental Implants', description: 'Dental implant treatment is planned around your oral health, comfort and individual needs. The team discusses the treatment process, expected stages and suitable options before care begins.' },
  { title: 'Root Canal Treatment', description: 'Root canal treatment may be considered when the inner part of a tooth is affected. Every plan begins with an examination and a clear discussion of the appropriate treatment path.' },
  { title: 'Smile Designing', description: 'Smile designing explores dental options that may enhance the appearance of teeth. Recommendations are based on your oral condition and the goals you discuss with the dentist.' },
  { title: 'Advanced Gum Surgeries', description: 'Gum health is an important part of overall oral care. The clinic offers assessment and treatment planning for advanced gum conditions after a complete clinical evaluation.' },
  { title: 'Full Mouth Rehabilitation', description: 'Full mouth rehabilitation combines restorative planning for teeth, gums and bite function. Your treatment plan is developed after examination and discussion of suitable options.' },
]

const skinServices = [
  { title: 'PRP Treatment', short: 'A platelet-rich plasma procedure planned for your individual hair and scalp needs.' },
  { title: 'HydraFacial', short: 'A structured facial treatment focused on cleansing and refreshing the skin.' },
  { title: 'Hollywood Facial', short: 'An advanced cosmetic facial experience designed around skin appearance and comfort.' },
  { title: 'Chemical Peels', short: 'A clinician-guided skin treatment selected according to your skin concerns.' },
  { title: 'OxyGeneo Treatment', short: 'A revitalizing facial treatment option for a refreshed-looking complexion.' },
  { title: 'Depigmentation Treatment', short: 'Care focused on uneven pigmentation concerns after individual assessment.' },
  { title: 'Glutathione Therapy', short: 'A therapy option that is discussed and selected with professional guidance.' },
  { title: 'Photodynamic Therapy', short: 'A specialist-led treatment approach considered for suitable skin concerns.' },
]

const images = {
  hero: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1800&q=85',
  dental: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1400&q=85',
  skin: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=85',
  doctor: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1000&q=85',
  clinic: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=85',
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])
  return null
}

function PageShell({ title, description, children }) {
  useEffect(() => {
    document.title = `${title} | i-Dent Skin, Hair and Laser Clinic`
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta) }
    meta.content = description
  }, [title, description])
  return <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>{children}</motion.main>
}

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])
  const links = [['/', 'Home'], ['/about', 'About'], ['/dental-care', 'Dental Care'], ['/skin-hair', 'Skin & Hair'], ['/gallery', 'Gallery'], ['/contact', 'Contact']]
  return (
    <header className="header">
      <div className="header-inner">
        <NavLink className="brand" to="/" aria-label="i-Dent clinic home">
          <span className="brand-mark">i<span>D</span></span>
          <span className="brand-copy"><strong>i-Dent</strong><small>Skin · Hair · Laser Clinic</small></span>
        </NavLink>
        <nav className={open ? 'nav nav-open' : 'nav'} aria-label="Primary navigation">
          {links.map(([to, label]) => <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>)}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={phoneLink} aria-label={`Call ${phoneDisplay}`}><Phone size={17} /></a>
          <NavLink className="button button-small" to="/contact">Book Appointment</NavLink>
          <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand brand-light"><span className="brand-mark">i<span>D</span></span><span className="brand-copy"><strong>i-Dent</strong><small>Skin · Hair · Laser Clinic</small></span></div>
          <p>Personalized dental, skin and hair care in the heart of Nagpur.</p>
        </div>
        <div><h3>Explore</h3><NavLink to="/about">About the Doctor</NavLink><NavLink to="/dental-care">Dental Care</NavLink><NavLink to="/skin-hair">Skin & Hair Care</NavLink><NavLink to="/gallery">Gallery</NavLink></div>
        <div><h3>Popular Treatments</h3><NavLink to="/dental-care">Dental Implants</NavLink><NavLink to="/dental-care">Smile Designing</NavLink><NavLink to="/skin-hair">HydraFacial</NavLink><NavLink to="/skin-hair">PRP Treatment</NavLink></div>
        <div className="footer-contact"><h3>Visit the Clinic</h3><p><MapPin size={16} /> Lokmat Bhawan, A Wing, 205, Ramdaspeth, Nagpur 440010</p><a href={phoneLink}><Phone size={16} /> {phoneDisplay}</a><p><Clock3 size={16} /> Mon–Fri: 11 AM–8 PM<br />Sat: 11 AM–5 PM · Sun: Closed</p></div>
      </div>
      <div className="footer-bottom"><div className="container"><span>© {new Date().getFullYear()} i-Dent Skin, Hair and Laser Clinic</span><span>Care with confidence.</span></div></div>
    </footer>
  )
}

function SectionHeading({ eyebrow, title, text, align = 'left' }) {
  return <div className={`section-heading ${align === 'center' ? 'text-center' : ''}`}>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{text && <p>{text}</p>}</div>
}

function Home() {
  return (
    <PageShell title="Home" description="Dental, skin and hair care at i-Dent Skin, Hair and Laser Clinic in Nagpur.">
      <section className="hero">
        <div className="hero-image" style={{ backgroundImage: `url("${images.hero}")` }} role="img" aria-label="Premium dental and skincare clinic environment" />
        <div className="hero-overlay" />
        <motion.div className="container hero-content" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="hero-kicker">Dental · Skin · Hair</span>
          <h1>Where Healthy Smiles Meet <em>Radiant Skin</em></h1>
          <p>Discover personalized dental, skin and hair care with a focus on comfort, confidence and care.</p>
          <div className="hero-buttons"><NavLink className="button" to="/contact">Book an Appointment <ArrowRight size={17} /></NavLink><NavLink className="button button-light" to="/dental-care">Explore Our Treatments</NavLink></div>
        </motion.div>
      </section>
      <section className="welcome section"><div className="container welcome-grid"><SectionHeading eyebrow="Welcome" title="A considered approach to every aspect of your care" /><div className="welcome-copy"><p>Welcome to Dr. Namrata Jingarwar’s i-Dent Skin, Hair and Laser Clinic, where dental care and aesthetic treatments come together in one convenient Nagpur clinic.</p><p>Our approach begins with understanding your concerns, explaining your options and creating a treatment journey tailored to you.</p><NavLink className="text-link" to="/about">Meet Dr. Namrata Jingarwar <ArrowRight size={16} /></NavLink></div></div></section>
      <section className="treatment-section section"><div className="container"><SectionHeading eyebrow="Our Expertise" title="Care for your smile and skin" text="Thoughtfully selected treatments for dental health and aesthetic concerns." align="center" /><div className="category-grid">
        <article className="category-card"><div className="category-image dental-image"><span>01</span></div><div className="category-body"><span className="category-icon"><Stethoscope /></span><h3>Dental Care</h3><ul>{dentalServices.map((item) => <li key={item.title}>{item.title}</li>)}</ul><NavLink className="text-link" to="/dental-care">Explore Dental Care <ArrowRight size={16} /></NavLink></div></article>
        <article className="category-card"><div className="category-image skin-image"><span>02</span></div><div className="category-body"><span className="category-icon"><Sparkles /></span><h3>Skin & Hair Care</h3><ul>{skinServices.slice(0, 6).map((item) => <li key={item.title}>{item.title}</li>)}</ul><NavLink className="text-link" to="/skin-hair">Explore Skin & Hair Care <ArrowRight size={16} /></NavLink></div></article>
      </div></div></section>
      <section className="why section"><div className="container why-grid"><div className="why-image"><img src={images.clinic} alt="Bright and professional illustrative clinic interior" loading="lazy" /><div className="image-caption"><HeartPulse /> Patient-focused care</div></div><div className="why-content"><SectionHeading eyebrow="The i-Dent Experience" title="Care that feels personal" /><div className="benefit-grid">{[['Personalized Care', 'Every care journey begins with individual assessment and open discussion.'], ['Dental and Skin Services', 'Explore dental and aesthetic services in one convenient clinic.'], ['Patient-Focused Approach', 'Clear communication and comfort are central to the experience.'], ['Convenient Nagpur Location', 'Located in Ramdaspeth at Lokmat Bhawan.']].map(([title, copy]) => <div className="benefit" key={title}><span><ChevronRight size={18} /></span><div><h3>{title}</h3><p>{copy}</p></div></div>)}</div></div></div></section>
      <section className="cta-band"><div className="container cta-inner"><div><span className="eyebrow">Begin your journey</span><h2>Your Journey to a Confident Smile and Radiant Skin Starts Here.</h2></div><NavLink className="button button-light" to="/contact">Book Your Appointment <CalendarDays size={18} /></NavLink></div></section>
      <section className="location section"><div className="container location-grid"><div><SectionHeading eyebrow="Find us" title="Visit our Nagpur clinic" text="Appointments and enquiries are warmly welcomed." /><div className="location-details"><p><MapPin /> <span><strong>Address</strong>{address}</span></p><p><Clock3 /> <span><strong>Opening Hours</strong>Mon–Fri: 11 AM–8 PM<br />Sat: 11 AM–5 PM · Sun: Closed</span></p></div><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Lokmat+Bhawan+Ramdaspeth+Nagpur" target="_blank" rel="noreferrer">Get Directions <ArrowRight size={16} /></a></div><div className="map-wrap"><iframe title="Map showing i-Dent clinic in Ramdaspeth, Nagpur" src="https://www.google.com/maps?q=Lokmat%20Bhawan%20Ramdaspeth%20Nagpur&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div></section>
    </PageShell>
  )
}

function InnerHero({ eyebrow, title, copy, image, align = 'left' }) {
  return <section className={`inner-hero ${align === 'center' ? 'inner-hero-center' : ''}`} style={{ '--inner-image': `url("${image}")` }}><div className="inner-overlay" /><motion.div className="container inner-hero-content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{copy && <p>{copy}</p>}</motion.div></section>
}

function About() {
  return <PageShell title="About the Doctor" description="Meet Dr. Namrata Jingarwar and learn about her patient-focused dental, skin and hair clinic in Nagpur."><InnerHero eyebrow="About the Doctor" title="Meet Dr. Namrata Jingarwar" image={images.doctor} /><section className="section"><div className="container doctor-grid"><div className="doctor-image"><img src={images.doctor} alt="Portrait area for Dr. Namrata Jingarwar" loading="lazy" /><div className="doctor-caption"><span>Dr. Namrata Jingarwar</span><small>i-Dent Skin, Hair and Laser Clinic</small></div></div><div className="doctor-copy"><SectionHeading eyebrow="Our Philosophy" title="Care built around the person" /><p>Dr. Namrata Jingarwar’s clinic brings dental, skin and hair care together in a considered, patient-friendly environment.</p><p>The care philosophy focuses on listening carefully, understanding individual concerns and explaining available options clearly. Each treatment journey should feel informed, comfortable and respectful.</p><div className="principles"><div><span>01</span><h3>Listen</h3><p>Begin with your concerns and goals.</p></div><div><span>02</span><h3>Assess</h3><p>Understand each case before recommending a plan.</p></div><div><span>03</span><h3>Care</h3><p>Support comfort and clear communication throughout.</p></div></div></div></div></section><section className="quote-section"><div className="container"><Sparkles /><blockquote>“Thoughtful care begins with understanding the person, not only the concern.”</blockquote><span>Clinic Philosophy</span></div></section></PageShell>
}

function DentalCare() {
  return <PageShell title="Dental Care" description="Dental implants, root canal treatment, smile designing, gum surgery and full mouth rehabilitation in Nagpur."><InnerHero eyebrow="Dental Care" title="Beautiful Smiles Begin with Expert Care" copy="Personalized dental care, clear guidance and a reassuring experience." image={images.dental} /><section className="section dental-list"><div className="container">{dentalServices.map((service, index) => <article className="service-detail" key={service.title}><div className={`service-detail-image service-dental-${index + 1}`}><span>{String(index + 1).padStart(2, '0')}</span></div><div className="service-detail-copy"><span className="eyebrow">Dental Treatment</span><h2>{service.title}</h2><p>{service.description}</p><h3>What to expect</h3><p>A clinical assessment helps determine whether the treatment is suitable. The process, alternatives and aftercare are discussed before treatment begins.</p><NavLink className="button button-outline" to="/contact">Enquire about this treatment <ArrowRight size={17} /></NavLink></div></article>)}</div></section></PageShell>
}

function SkinHairCare() {
  const skinImages = ['photo-1570172619644-dfd03ed5d881', 'photo-1515377905703-c4788e51af15', 'photo-1616394584738-fc6e612e71b9', 'photo-1598440947619-2c35fc9aa908']
  return <PageShell title="Skin & Hair Care" description="Explore PRP, HydraFacial, chemical peels, OxyGeneo and other skin and hair treatments in Nagpur."><InnerHero eyebrow="Skin & Hair Care" title="Reveal Your Natural Radiance" copy="Professional aesthetic care designed around your skin, comfort and goals." image={images.skin} align="center" /><section className="section"><div className="container"><SectionHeading eyebrow="Treatment Menu" title="Personalized skin and hair solutions" text="Suitable treatment options are determined after individual consultation." align="center" /><div className="skin-grid">{skinServices.map((service, index) => <article className="skin-card" key={service.title}><div className="skin-card-image"><img src={`https://images.unsplash.com/${skinImages[index % skinImages.length]}?auto=format&fit=crop&w=900&q=82`} alt={`${service.title} illustrative treatment`} loading="lazy" /><span>{String(index + 1).padStart(2, '0')}</span></div><div className="skin-card-body"><h3>{service.title}</h3><p>{service.short}</p><NavLink className="text-link" to="/contact">Enquire <ArrowRight size={15} /></NavLink></div></article>)}</div></div></section></PageShell>
}

function Gallery() {
  const [selected, setSelected] = useState(null)
  const gallery = [[images.clinic, 'Illustrative clinic environment'], [images.dental, 'Illustrative dental treatment setting'], [images.skin, 'Illustrative skincare setting'], ['https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=82', 'Illustrative dental equipment'], ['https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=1000&q=82', 'Illustrative clinical care environment'], ['https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=1000&q=82', 'Illustrative professional clinic portrait']]
  return <PageShell title="Gallery" description="Explore illustrative clinic, dental and skincare imagery for i-Dent Skin, Hair and Laser Clinic."><InnerHero eyebrow="The Clinic" title="A Calm, Contemporary Environment" copy="A visual preview of the kind of care and setting you can expect." image={images.clinic} /><section className="section gallery-section"><div className="container"><SectionHeading eyebrow="Gallery" title="Inside i-Dent" text="Images are illustrative placeholders and can be replaced with clinic-approved photography." align="center" /><div className="gallery-grid">{gallery.map(([src, alt], index) => <button className={`gallery-item gallery-item-${index + 1}`} type="button" key={src} onClick={() => setSelected({ src, alt })} aria-label={`View image: ${alt}`}><img src={src} alt={alt} loading="lazy" /><span>View <ArrowRight size={16} /></span></button>)}</div></div></section>{selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image preview" onClick={() => setSelected(null)}><button type="button" aria-label="Close image preview" onClick={() => setSelected(null)}><X /></button><img src={selected.src} alt={selected.alt} /></div>}</PageShell>
}

function AppointmentForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', treatment: '', date: '', message: '' })
  const [errors, setErrors] = useState({})
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value })
  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name'
    if (!/^[+0-9 ()-]{7,18}$/.test(form.phone)) nextErrors.phone = 'Please enter a valid mobile number'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Please enter a valid email'
    if (!form.treatment) nextErrors.treatment = 'Please select a treatment'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    const text = ['Hello i-Dent Clinic,', '', 'I would like to make an appointment enquiry.', `Name: ${form.name}`, `Mobile: ${form.phone}`, `Email: ${form.email || 'Not provided'}`, `Treatment: ${form.treatment}`, `Preferred date: ${form.date || 'Not specified'}`, `Message: ${form.message || 'Not specified'}`].join('\n')
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }
  const options = [...dentalServices.map((item) => item.title), ...skinServices.map((item) => item.title)]
  return <form className="appointment-form" onSubmit={submit} noValidate><div className="form-heading"><span>Appointment Enquiry</span><h2>Tell us how we can help</h2></div><div className="form-grid"><label>Patient Name<input name="name" value={form.name} onChange={update} placeholder="Your full name" aria-invalid={!!errors.name} />{errors.name && <small>{errors.name}</small>}</label><label>Mobile Number<input name="phone" value={form.phone} onChange={update} placeholder="Your mobile number" aria-invalid={!!errors.phone} />{errors.phone && <small>{errors.phone}</small>}</label><label>Email Address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" aria-invalid={!!errors.email} />{errors.email && <small>{errors.email}</small>}</label><label>Preferred Date<input name="date" type="date" value={form.date} onChange={update} /></label><label className="full">Treatment Required<select name="treatment" value={form.treatment} onChange={update} aria-invalid={!!errors.treatment}><option value="">Select a treatment</option>{options.map((item) => <option key={item} value={item}>{item}</option>)}</select>{errors.treatment && <small>{errors.treatment}</small>}</label><label className="full">Message<textarea name="message" value={form.message} onChange={update} placeholder="Share any concerns or preferred appointment details" rows="4" /></label></div><button className="button form-button" type="submit">Send Enquiry on WhatsApp <ArrowRight size={17} /></button><p className="form-note">This opens WhatsApp to send your enquiry. No appointment is confirmed automatically.</p></form>
}

function Contact() {
  return <PageShell title="Contact Us" description="Contact i-Dent Skin, Hair and Laser Clinic in Ramdaspeth, Nagpur or send an appointment enquiry."><InnerHero eyebrow="Contact Us" title="We Would Be Happy to Hear from You" copy="Speak with the clinic or send an appointment enquiry." image={images.clinic} /><section className="section contact-section"><div className="container contact-grid"><div className="contact-info"><SectionHeading eyebrow="Get in Touch" title="Visit i-Dent Clinic" /><div className="contact-detail"><MapPin /><div><span>Address</span><p>{address}</p></div></div><div className="contact-detail"><Phone /><div><span>Phone</span><a href={phoneLink}>{phoneDisplay}</a></div></div><div className="contact-detail"><Clock3 /><div><span>Opening Hours</span><p>Mon–Fri: 11:00 AM–8:00 PM<br />Sat: 11:00 AM–5:00 PM<br />Sun: Closed</p></div></div><div className="contact-actions"><a className="button" href={phoneLink}><Phone size={17} /> Call Now</a><a className="button button-outline" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">WhatsApp</a></div></div><AppointmentForm /></div></section><section className="contact-map"><iframe title="Map to i-Dent Skin, Hair and Laser Clinic" src="https://www.google.com/maps?q=Lokmat%20Bhawan%20Ramdaspeth%20Nagpur&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></section></PageShell>
}

function App() {
  return <BrowserRouter><ScrollToTop /><Header /><AnimatePresence mode="wait"><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/dental-care" element={<DentalCare />} /><Route path="/skin-hair" element={<SkinHairCare />} /><Route path="/gallery" element={<Gallery />} /><Route path="/contact" element={<Contact />} /></Routes></AnimatePresence><Footer /></BrowserRouter>
}

export default App
