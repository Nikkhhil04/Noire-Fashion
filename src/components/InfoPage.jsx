import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

const pageCopy = {
    '/about': {
        eyebrow: 'NOIRE / THE HOUSE',
        title: <>The house<br /><em>of quiet confidence.</em></>,
        intro: 'NOIRE was born from a simple idea — that modern luxury does not need to announce itself.',
        body: 'We create considered pieces defined by precise tailoring, tactile materials and silhouettes designed to move beyond seasons. Every garment is an invitation to live with intention: fewer things, better made, and always entirely your own.',
        image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=85',
        imageAlt: 'Noire fashion editorial portrait',
    },
    '/terms-privacy': {
        eyebrow: 'NOIRE / TERMS + PRIVACY',
        title: <>The fine<br /><em>print, considered.</em></>,
        intro: 'A clear understanding makes every exchange better.',
        body: 'By using this website, you agree to use it for lawful purposes and to respect the intellectual property of NOIRE. We collect only the information needed to provide our services, process orders and share updates you have requested. We do not sell personal information. For questions about an order, your details or these terms, our client services team is here to help.',
        image: 'https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?auto=format&fit=crop&w=1400&q=85',
        imageAlt: 'Noire editorial portrait in a considered setting',
    },
    '/search': {
        eyebrow: 'NOIRE / SEARCH',
        title: <>Find your<br /><em>next piece.</em></>,
        intro: 'Search the collection, the lookbook and the world of NOIRE.',
        body: 'Explore considered tailoring, after-dark essentials and modern leather. Search is ready for the next chapter of your wardrobe.',
        image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1400&q=85',
        imageAlt: 'Noire collection garments',
    },
    '/account': {
        eyebrow: 'NOIRE / ACCOUNT',
        title: <>Your world,<br /><em>in focus.</em></>,
        intro: 'Your account is the place for orders, saved pieces and private releases.',
        body: 'This prototype keeps the experience simple. Return to the collection to discover pieces, or join the Noire letter for early access and considered stories.',
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85',
        imageAlt: 'Neutral fashion editorial detail',
    },
    '/account/sign-in': {
        eyebrow: 'NOIRE / ACCOUNT',
        title: <>Welcome<br /><em>back.</em></>,
        intro: 'Sign in to access your orders and saved pieces.',
        body: 'This is a prototype sign-in flow. Enter any email and password to continue.',
        image: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1400&q=85',
        imageAlt: 'Noire fashion editorial portrait',
    },
    '/bag': {
        eyebrow: 'NOIRE / YOUR BAG',
        title: <>Nothing here,<br /><em>for now.</em></>,
        intro: 'Your considered selections will appear here.',
        body: 'Explore the latest collection and add a piece to begin your order. Complimentary shipping is included on orders over ₹20,000.',
        image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1400&q=85',
        imageAlt: 'Structured black leather bag',
    },
    '/faq': {
        eyebrow: 'NOIRE / CLIENT SERVICES',
        title: <>Questions,<br /><em>answered.</em></>,
        intro: 'A few useful details before your next order.',
        body: 'How do I care for my pieces? Follow the care label and choose professional cleaning for tailored or silk garments. How long does delivery take? Orders are prepared within two business days. Can I change my order? Contact us as soon as possible and we will do our best. Do you offer gift packaging? Yes, every order can be wrapped on request. How can I contact NOIRE? Use the Noire letter form and our team will reply shortly.',
        image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85',
        imageAlt: 'Noire fashion editorial detail',
    },
    '/size-guide': {
        eyebrow: 'NOIRE / SIZE GUIDE',
        title: <>Find your<br /><em>right fit.</em></>,
        intro: 'Our cuts are designed with ease and movement in mind.',
        body: 'Measure around the fullest part of your chest, waist and hips. When between sizes, choose the larger size for a more relaxed fit. For personal fitting advice, contact client services.',
        image: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1400&q=85',
        imageAlt: 'Fashion fitting detail',
    },
}

const sizes = [['XS', '32–34', '26–28', '34–36'], ['S', '34–36', '28–30', '36–38'], ['M', '36–38', '30–32', '38–40'], ['L', '38–40', '32–34', '40–42'], ['XL', '40–42', '34–36', '42–44']]
const faqItems = ['How do I care for my NOIRE pieces?', 'How long does delivery take?', 'Can I change or cancel my order?', 'Do you offer gift packaging?', 'How can I contact NOIRE?']

export default function InfoPage({ path, navigateHome, navigate, bagCount = 0 }) {
    const content = pageCopy[path] || pageCopy['/about']
    return <main className={`info-page ${path === '/size-guide' ? 'info-page-table' : ''}`}>
        <div className="info-page-image"><img src={content.image} alt={content.imageAlt} /></div>
        <Reveal className="info-page-copy"><p className="eyebrow">{content.eyebrow}</p><h1>{content.title}</h1><p className="info-lead">{content.intro}</p><p className="info-body">{content.body}</p>{path === '/faq' && <div className="faq-list">{faqItems.map((question, index) => <details key={question}><summary><span>0{index + 1}</span>{question}</summary><p>{['Follow the care label and choose professional cleaning for tailored or silk garments.', 'Orders are prepared within two business days and dispatched with tracking.', 'Contact client services as soon as possible and we will do our best to help.', 'Yes, every order can be wrapped on request.', 'Use the Noire letter form and our team will reply shortly.'][index]}</p></details>)}</div>}{path === '/size-guide' && <div className="size-chart"><div className="size-chart-head"><span>SIZE</span><span>CHEST (IN)</span><span>WAIST (IN)</span><span>HIPS (IN)</span></div>{sizes.map((size) => <div className="size-chart-row" key={size[0]}>{size.map((value) => <span key={value}>{value}</span>)}</div>)}</div>}{path === '/account' && <button className="gold-button info-action" onClick={() => navigate('/account/sign-in')}>SIGN IN / CREATE ACCOUNT <ArrowUpRight size={15} /></button>}{path === '/account/sign-in' && <form className="sign-in-form" onSubmit={(event) => event.preventDefault()}><label htmlFor="signin-email">Email</label><input id="signin-email" type="email" placeholder="Email address" required /><label htmlFor="signin-password">Password</label><input id="signin-password" type="password" placeholder="Password" required /><button className="gold-button info-action" type="submit">SIGN IN <ArrowUpRight size={15} /></button></form>}{path === '/bag' && <><p className="bag-sign-in">Please sign in to continue and view your saved selections.</p><button className="gold-button info-action" onClick={() => navigate('/account')}>SIGN IN TO CONTINUE <ArrowUpRight size={15} /></button>{bagCount > 0 && <p className="bag-count-copy">{bagCount} item{bagCount === 1 ? '' : 's'} waiting in your bag.</p>}</>} {path !== '/account' && path !== '/bag' && path !== '/account/sign-in' && <button className="text-button" onClick={() => navigateHome('collection')}><ArrowLeft size={17} /> RETURN TO NOIRE <ArrowUpRight size={15} /></button>}</Reveal>
    </main>
}
