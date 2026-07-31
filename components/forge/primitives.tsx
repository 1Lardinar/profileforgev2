'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Check, ChevronDown, Moon, Search, Sparkles, Sun } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export function Brand({ light = false }: { light?: boolean }) {
  return <Link className="forge-brand" href="/"><span className="forge-mark"><Sparkles size={16} /></span><span className={light ? 'brand-light' : ''}>Forge</span></Link>
}

export function ThemeToggle() {
  const [dark, setDark] = useState(false)
  useEffect(() => setDark(document.documentElement.classList.contains('dark')), [])
  function toggleTheme() { document.documentElement.classList.toggle('dark'); setDark(!dark) }
  return <button aria-label="Toggle theme" className="button button-secondary button-icon" onClick={toggleTheme}>{dark ? <Sun size={16} /> : <Moon size={16} />}</button>
}

export function PrimaryLink({ href, children, className = '' }: { href: string; children: React.ReactNode; className?: string }) {
  return <Link className={`button button-primary ${className}`} href={href}>{children}<ArrowRight size={15} /></Link>
}

export function PageHeader() {
  return <header className="site-nav"><Brand /><nav aria-label="Primary navigation" className="nav-links"><a href="#features">Platform</a><a href="#how-it-works">How it works</a><a href="#pricing">Pricing</a></nav><div className="nav-actions"><ThemeToggle /><Link className="button button-quiet" href="/login">Log in</Link><PrimaryLink href="/signup">Build my business</PrimaryLink></div></header>
}

export function ProductPreview() {
  return <div className="product-preview" aria-label="Preview of the Forge workspace"><div className="preview-bar"><i className="preview-dot" /><i className="preview-dot" /><i className="preview-dot" /></div><div className="preview-body"><aside className="preview-sidebar"><div className="forge-brand"><span className="forge-mark"><Sparkles size={13} /></span><span>Forge</span></div><p className="preview-word">Workspace</p>{['Overview', 'AI Builder', 'Website', 'Products', 'Brand'].map((item, index) => <div className={`preview-nav-item ${index === 0 ? 'active' : ''}`} key={item}><span>◦</span>{item}</div>)}</aside><div className="preview-main"><div className="preview-title">Good morning, Sarah.</div><div className="preview-subtitle">Here is what your business is building today.</div><div className="preview-grid"><div className="preview-card"><span>Website</span><strong>Live</strong></div><div className="preview-card"><span>Products</span><strong>12</strong></div><div className="preview-card"><span>Brand score</span><strong>82%</strong></div></div><div className="preview-chart"><div className="chart-line"><svg viewBox="0 0 600 100" preserveAspectRatio="none"><path d="M0 78 C65 65 75 71 130 59 S210 75 260 43 S340 63 380 33 S460 45 510 18 S565 30 600 8" fill="none" stroke="currentColor" strokeWidth="3" color="var(--forest)" /><path d="M0 78 C65 65 75 71 130 59 S210 75 260 43 S340 63 380 33 S460 45 510 18 S565 30 600 8 L600 100 L0 100Z" fill="rgba(22,92,66,.11)" /></svg></div></div></div></div></div>
}

export function AnimatedCard({ children, className = '' }: { children: React.ReactNode; className?: string }) { return <motion.div className={className} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -3 }} transition={{ duration: .24 }}>{children}</motion.div> }

export function SocialButtons() { return <div className="social-grid"><button className="button button-secondary" type="button">Google</button><button className="button button-secondary" type="button">Apple</button></div> }

export function SearchButton() { return <button className="search-button" type="button"><Search size={14} /><span>Search workspace</span><kbd className="search-key">⌘ K</kbd></button> }

export function UserButton() { return <button className="user-button" type="button"><span className="user-picture">SO</span><span className="user-details"><strong>Sarah O&apos;Neil</strong><span>Owner</span></span><ChevronDown size={13} /></button> }

export function SuccessMark() { return <span className="activity-mark"><Check size={14} /></span> }
