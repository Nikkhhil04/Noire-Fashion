import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'

const links = [['New Collection', 'collection'], ['Journal', 'journal'], ['Lookbook', 'lookbook'], ['About', '/about']]

export default function Navbar({ scrolled, bagCount, menuOpen, setMenuOpen, scrollTo, navigate }) {
    const handleLink = (event, target) => {
        event.preventDefault()
        if (target.startsWith('/')) navigate(target)
        else scrollTo(target)
    }

    return <>
        <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
            <button className="mobile-icon" aria-label="Open navigation" onClick={() => setMenuOpen(true)}><Menu size={21} /></button>
            <a className="wordmark" href="#top" onClick={(event) => { event.preventDefault(); scrollTo('top') }}>NOIRE</a>
            <nav className="desktop-nav" aria-label="Primary navigation">{links.map(([label, id]) => <a key={id} href={id.startsWith('/') ? id : `/#${id}`} onClick={(event) => handleLink(event, id)}>{label}</a>)}</nav>
            <div className="nav-actions"><button title="Search" aria-label="Search" onClick={() => navigate('/search')}><Search size={19} /></button><button title="Account" className="account-button" aria-label="Account" onClick={() => navigate('/account')}><UserRound size={19} /></button><button title="Shopping bag" aria-label={`Shopping bag, ${bagCount} items`} className="bag-button" onClick={() => navigate('/bag')}><ShoppingBag size={19} />{bagCount > 0 && <span>{bagCount}</span>}</button></div>
            <button title="Shopping bag" className="mobile-bag" aria-label={`Shopping bag, ${bagCount} items`} onClick={() => navigate('/bag')}><ShoppingBag size={20} />{bagCount > 0 && <span>{bagCount}</span>}</button>
        </header>
        <AnimatePresence>{menuOpen && <motion.div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mobile-menu-top"><span>MENU</span><button aria-label="Close navigation" onClick={() => setMenuOpen(false)}><X size={24} /></button></div>
            <nav>{links.concat([['Contact', 'newsletter']]).map(([label, id], index) => <motion.a key={`${label}-${id}`} href={id.startsWith('/') ? id : `/#${id}`} initial={{ opacity: 0, x: -25 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.07 }} onClick={(event) => { event.preventDefault(); setMenuOpen(false); handleLink(event, id) }}>{label}<span>↗</span></motion.a>)}</nav>
            <p>Contemporary luxury, considered.</p>
        </motion.div>}</AnimatePresence></>
}