import { ArrowRight, ArrowUpRight, Box, Check, CircleAlert, Globe2, ImagePlus, LayoutTemplate, PackagePlus, PencilLine, Rocket, Sparkles, WandSparkles } from 'lucide-react'
import { WorkspaceShell } from '@/components/forge/workspace-shell'

const summary = [
  { title: 'Website status', value: 'In progress', detail: '2 pages ready to publish', icon: Globe2 },
  { title: 'Products', value: '12', detail: '3 drafts to review', icon: Box },
  { title: 'Brand completion', value: '82%', detail: 'Looking great so far', icon: Sparkles },
  { title: 'Business profile', value: 'Complete', detail: 'All essentials added', icon: LayoutTemplate },
]

const activities = [
  { title: 'Homepage generated', detail: 'A new homepage draft is ready to review.', time: 'Just now' },
  { title: 'Storefront updated', detail: 'Your featured collection is now live.', time: '2h ago' },
  { title: 'Product description improved', detail: 'Copy refined for Everyday Mug.', time: 'Yesterday' },
  { title: 'Business card created', detail: 'A print-ready card is in Assets.', time: 'Mon' },
]

const quickActions = [
  { label: 'Generate website', icon: WandSparkles },
  { label: 'Add product', icon: PackagePlus },
  { label: 'Improve homepage', icon: PencilLine },
  { label: 'Create business card', icon: ImagePlus },
  { label: 'Publish website', icon: Rocket },
]

const recommendations = ['Add your business hours', 'Upload a logo', 'Create your first product', 'Generate an FAQ', 'Improve your SEO']

export default function WorkspacePage() {
  return <WorkspaceShell><main className="dashboard">
    <section className="welcome-row"><div><p className="dashboard-kicker">Tuesday, June 10</p><h1>Good morning, Sarah.</h1><p>Let&apos;s continue building your business.</p></div><button className="button button-primary"><WandSparkles size={15} />Ask Forge</button></section>
    <section className="forge-focus-card"><div className="focus-copy"><span className="focus-mark"><Sparkles size={16} /></span><div><p className="focus-label">Your next best step</p><h2>Give visitors a reason to come in.</h2><p>Adding your opening hours makes North Street Studio easier to find and trust.</p></div></div><button className="focus-action">Add business hours <ArrowRight size={15} /></button><div className="focus-progress"><span>Business presence</span><div className="progress-track"><i /></div><strong>82% complete</strong></div></section>
    <section className="summary-grid" aria-label="Business summary">{summary.map(({ title, value, detail, icon: Icon }) => <article className="summary-card" key={title}><div className="summary-card-top"><span className="summary-card-title">{title}</span><Icon className="summary-icon" size={17} /></div><div className="summary-value">{value}</div><div className="summary-detail">{detail}</div></article>)}</section>
    <div className="section-row"><div><p className="section-overline">Build something useful</p><h2>Quick actions</h2></div></div>
    <section className="quick-grid">{quickActions.map(({ label, icon: Icon }, index) => <button className={`quick-action ${index === 0 ? 'quick-action-featured' : ''}`} key={label}><Icon size={19} /><span>{label}</span>{index === 0 && <small>Start here</small>}</button>)}</section>
    <div className="section-row"><div><p className="section-overline">Here&apos;s what changed</p><h2>Recent AI activity</h2></div><a href="#">View all <ArrowUpRight size={13} /></a></div>
    <section className="activity-layout"><article className="activity-card"><div className="activity-list">{activities.map(({ title, detail, time }) => <div className="activity-item" key={title}><span className="activity-mark"><Check size={14} /></span><span className="activity-text"><strong>{title}</strong><span>{detail}</span></span><time className="activity-time">{time}</time></div>)}</div></article><aside className="recommendations-card"><div className="recommendation-heading"><span className="recommendation-spark"><WandSparkles size={15} /></span><div><h2>Small wins, big impact</h2><p>Forge has a few ideas for you.</p></div></div>{recommendations.map(item => <button className="recommendation" key={item}><CircleAlert className="recommendation-icon" size={16} /><span>{item}</span><ArrowRight size={13} /></button>)}</aside></section>
    <div className="section-row"><div><p className="section-overline">Keep the momentum</p><h2>Your presence is taking shape</h2></div></div>
    <section className="lower-grid"><article className="chart-card"><div className="chart-title-row"><div><h3>Presence health</h3><p>Progress across your online business.</p></div><span className="chart-growth">+18% this month</span></div><div className="dashboard-chart"><svg viewBox="0 0 640 180" preserveAspectRatio="none" aria-label="An upward trend chart"><defs><linearGradient id="growth" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#9fceae" stopOpacity=".48" /><stop offset="1" stopColor="#9fceae" stopOpacity="0" /></linearGradient></defs><path d="M0 143 C49 131 66 141 103 124 S164 110 202 114 S260 95 305 104 S362 74 401 87 S467 58 516 62 S575 34 640 18 L640 180 L0 180Z" fill="url(#growth)" /><path d="M0 143 C49 131 66 141 103 124 S164 110 202 114 S260 95 305 104 S362 74 401 87 S467 58 516 62 S575 34 640 18" fill="none" stroke="var(--forest)" strokeWidth="3" /></svg></div></article><article className="empty-state"><span className="empty-icon"><Sparkles size={19} /></span><h3>Your next win starts here</h3><p>Tell Forge what you want to improve and get a focused, helpful plan.</p><button className="button button-secondary">Start a conversation</button></article></section>
  </main></WorkspaceShell>
}
