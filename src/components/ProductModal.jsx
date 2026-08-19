import { AnimatePresence, motion } from 'framer-motion'
import { Check, Plus, X } from 'lucide-react'
import { useState } from 'react'

export default function ProductModal({ product, onClose, onAdd }) {
    const [size, setSize] = useState('M')
    return <AnimatePresence>{product && <motion.div className="modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
        <motion.div className="product-modal" role="dialog" aria-modal="true" aria-label={product.name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }}>
            <button className="modal-close" aria-label="Close product details" onClick={onClose}><X size={20} /></button><img src={product.image} alt={product.name} />
            <div className="modal-content"><p className="eyebrow">{product.category}</p><h2>{product.name}</h2><p className="modal-price">{product.price}</p><p className="modal-copy">{product.description}</p><p className="option-label">COLOUR <span>{product.colors[0]}</span></p><div className="color-options">{product.colors.map((color) => <button key={color} aria-label={`Select ${color}`} className="color-dot" title={color} />)}</div><p className="option-label">SIZE</p><div className="size-options">{['S', 'M', 'L', 'XL'].map((item) => <button key={item} className={size === item ? 'selected' : ''} onClick={() => setSize(item)}>{item}</button>)}</div><button className="gold-button modal-add" onClick={() => { onAdd(); onClose() }}>ADD TO BAG <Plus size={16} /></button><p className="modal-note"><Check size={14} /> Complimentary shipping on orders over ₹20,000</p></div>
        </motion.div>
    </motion.div>}</AnimatePresence>
}