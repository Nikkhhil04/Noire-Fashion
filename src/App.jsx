import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Camera, Heart, MoveRight, Pin, Send } from 'lucide-react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import ProductModal from './components/ProductModal'
import Reveal from './components/Reveal'
import InfoPage from './components/InfoPage'
import { collections, lookbook, products } from './data/products'
import './App.css'

function App() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [selectedProduct, setSelectedProduct] = useState(null)
    const [bagCount, setBagCount] = useState(0)
    const [email, setEmail] = useState('')
    const [newsletterState, setNewsletterState] = useState('idle')
    const [route, setRoute] = useState(() => window.location.pathname || '/')

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40)
        const handlePopState = () => { setRoute(window.location.pathname || '/'); window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' })) }
        window.addEventListener('scroll', handleScroll)
        window.addEventListener('popstate', handlePopState)
        if (window.location.pathname !== '/') window.scrollTo({ top: 0, behavior: 'instant' })
        return () => { window.removeEventListener('scroll', handleScroll); window.removeEventListener('popstate', handlePopState) }
    }, [])

    const navigate = (path) => { window.history.pushState({}, '', path); setRoute(path); window.scrollTo({ top: 0, behavior: 'instant' }) }
    const scrollTo = (id) => {
        if (route !== '/') { window.history.pushState({}, '', `/#${id}`); setRoute('/'); window.requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })); return }
        window.history.pushState({}, '', `/#${id}`)
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
    const subscribe = (event) => {
        event.preventDefault()
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setNewsletterState('error')
        setNewsletterState('success')
    }

    return <div id="top" className="site-shell min-h-screen">
        <Navbar {...{ scrolled, bagCount, menuOpen, setMenuOpen, scrollTo, navigate }} />
        {route !== '/' ? <InfoPage path={route} navigateHome={scrollTo} navigate={navigate} bagCount={bagCount} /> : <main>
            <section className="hero" aria-labelledby="hero-title">
                <div className="hero-image" /><div className="hero-shade" />
                <div className="hero-content">
                    <motion.p className="eyebrow hero-eyebrow" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 }}>NOIRE — FW26</motion.p>
                    <motion.h1 id="hero-title" initial={{ opacity: 0, y: 45 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .42, duration: 1, ease: [0.22, 1, 0.36, 1] }}>The art of<br /><em>simplicity.</em></motion.h1>
                    <motion.p className="hero-copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }}>Designed for the moments that matter.</motion.p>
                    <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}><button className="gold-button" onClick={() => scrollTo('collection')}>EXPLORE COLLECTION <ArrowDownRight size={16} /></button><button className="text-button light" onClick={() => scrollTo('story')}>DISCOVER NOIRE <MoveRight size={16} /></button></motion.div>
                </div>
                <div className="hero-footer"><span>CONTEMPORARY LUXURY / 2026</span><span className="scroll-cue"><span /> SCROLL TO EXPLORE</span></div>
            </section>

            <section id="collection" className="section collection-section"><Reveal className="section-heading"><div><p className="eyebrow">01 / THE NEW CHAPTER</p><h2>New<br /><em>collection</em></h2></div><p className="section-intro">FW26 — Form, function, feeling.<br />A study in restraint and movement.</p></Reveal><div id="collections" className="collection-grid">{collections.map((item, index) => <Reveal key={item.title} delay={index * .1}><article className="collection-card"><div className="collection-image"><img src={item.image} alt={item.title} loading="lazy" /><span className="image-index">0{index + 1}</span></div><div className="collection-info"><div><h3>{item.title}</h3><p>{item.copy}</p></div><button className="circle-arrow" aria-label={`Explore ${item.title}`} onClick={() => scrollTo('featured')}><ArrowUpRight size={19} /></button></div></article></Reveal>)}</div></section>

            <section id="journal" className="statement"><div className="statement-line" /><Reveal><p className="eyebrow">05 / THE NOIRE JOURNAL</p><blockquote>“Clothing should not compete for attention.<br /><em>It should command it.</em>”</blockquote><p className="statement-caption">— THE NOIRE MANIFESTO, 2026</p></Reveal><div className="statement-line" /></section>

            <section id="featured" className="section featured-section"><Reveal className="section-heading"><div><p className="eyebrow">02 / CONSIDERED PIECES</p><h2>Featured<br /><em>pieces</em></h2></div><button className="text-button" onClick={() => scrollTo('collection')}>VIEW ALL PIECES <MoveRight size={17} /></button></Reveal><div className="product-grid">{products.map((product, index) => <Reveal key={product.id} delay={index * .08}><article className="product-card"><div className="product-image"><img src={product.image} alt={product.name} loading="lazy" /><button aria-label={`Add ${product.name} to favorites`} className="heart-button"><Heart size={18} /></button><button className="view-overlay" onClick={() => setSelectedProduct(product)}>VIEW PRODUCT <ArrowUpRight size={16} /></button></div><div className="product-info"><div><p className="product-category">{product.category}</p><h3>{product.name}</h3></div><p className="product-price">{product.price}</p></div></article></Reveal>)}</div></section>

            <section id="lookbook" className="lookbook-section"><div className="section lookbook-intro"><Reveal><p className="eyebrow">03 / FW26 — AFTER DARK</p><h2>The Noire<br /><em>lookbook</em></h2></Reveal><Reveal delay={.15}><p>For the hours that stay with you.<br />A visual study of the collection in motion.</p><button className="text-button light">VIEW LOOKBOOK <MoveRight size={17} /></button></Reveal></div><div className="lookbook-grid">{lookbook.map((look, index) => <Reveal key={look.title} delay={index * .05} className={look.className}><figure className="lookbook-item"><img src={look.image} alt={look.title} loading="lazy" /><figcaption>{look.title}<ArrowUpRight size={15} /></figcaption></figure></Reveal>)}</div></section>

            <section id="story" className="story-section"><div className="story-image"><img src="https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1400&q=85" alt="Noire garments in a quiet studio" loading="lazy" /></div><Reveal className="story-copy"><p className="eyebrow">04 / THE PHILOSOPHY</p><h2>Less, but<br /><em>never less.</em></h2><p>NOIRE was born from a simple idea — that modern luxury does not need to announce itself.</p><p>We create considered pieces defined by precise tailoring, tactile materials and silhouettes designed to move beyond seasons.</p><button className="text-button" onClick={() => scrollTo('newsletter')}>OUR STORY <MoveRight size={17} /></button></Reveal></section>

            <section id="newsletter" className="newsletter-section"><Reveal><p className="eyebrow">THE NOIRE LETTER</p><h2>Stay in the<br /><em>know.</em></h2><p>Be the first to discover new collections, private releases<br className="desktop-only" /> and stories from NOIRE.</p><form onSubmit={subscribe} noValidate><label htmlFor="email">Email address</label><div className="email-row"><input id="email" type="email" placeholder="Enter your email" value={email} onChange={(event) => { setEmail(event.target.value); setNewsletterState('idle') }} aria-invalid={newsletterState === 'error'} /><button className="gold-button" type="submit">{newsletterState === 'success' ? 'JOINED' : 'JOIN'} <Send size={15} /></button></div>{newsletterState === 'error' && <span className="form-message error">Please enter a valid email address.</span>}{newsletterState === 'success' && <span className="form-message success">Thank you. You are on the list.</span>}</form><small>No noise. Only what matters.</small></Reveal></section>
        </main>}
        <footer className="footer"><div className="footer-brand"><a className="wordmark" href="/#top" onClick={(event) => { event.preventDefault(); scrollTo('top') }}>NOIRE</a><p>Contemporary luxury<br />for considered lives.</p></div><div className="footer-links"><div><p className="footer-label">EXPLORE</p><a href="/#collection" onClick={(event) => { event.preventDefault(); scrollTo('collection') }}>New Collection</a><a href="/#journal" onClick={(event) => { event.preventDefault(); scrollTo('journal') }}>Journal</a><a href="/#lookbook" onClick={(event) => { event.preventDefault(); scrollTo('lookbook') }}>Lookbook</a><a href="/about" onClick={(event) => { event.preventDefault(); navigate('/about') }}>About</a></div><div><p className="footer-label">CLIENT SERVICES</p><a href="/#newsletter" onClick={(event) => { event.preventDefault(); scrollTo('newsletter') }}>Contact</a><a href="/size-guide" onClick={(event) => { event.preventDefault(); navigate('/size-guide') }}>Size Guide</a><a href="/faq" onClick={(event) => { event.preventDefault(); navigate('/faq') }}>FAQ</a></div><div><p className="footer-label">FOLLOW</p><a href="https://instagram.com" target="_blank" rel="noreferrer"><Camera size={15} /> Instagram</a><a href="https://pinterest.com" target="_blank" rel="noreferrer"><Pin size={15} /> Pinterest</a><a href="https://facebook.com" target="_blank" rel="noreferrer"><span className="facebook-icon" aria-hidden="true">f</span> Facebook</a></div></div><div className="footer-bottom"><span className="footer-copyright">© 2026 NOIRE</span><div className="footer-legal"><button className="footer-cta" onClick={() => navigate('/terms-privacy')}>Terms & Privacy</button></div><span className="footer-signoff">Made by Nikhil Gupta</span></div></footer>
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={() => setBagCount((count) => count + 1)} />
    </div>
}

export default App