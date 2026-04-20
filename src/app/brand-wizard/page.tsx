'use client'

import React, { useState, useEffect } from 'react'

// ─── Types ──────────────────────────────────────────────────────────────────

type WebsiteType = 'showcase' | 'launch-pad' | 'authority' | 'foundation'
type GoalType = 'showcase' | 'launch' | 'authority' | 'findable'

interface WizardData {
  brandName: string; yourName: string; email: string; industry: string
  goal: GoalType | ''; websiteType: WebsiteType | ''; addOns: string[]
}

// ─── Data ───────────────────────────────────────────────────────────────────

const ADD_ONS = [
  { id: 'extra-pages', label: '+2 Extra Pages', price: 49, group: 'PAGES & CONTENT', desc: 'Two more pages beyond your base package — good for FAQs, team pages, or case studies.' },
  { id: 'copy-rewrite', label: 'Copy Rewrite', price: 39, group: 'PAGES & CONTENT', desc: "Full rewrite of all copy if the first pass doesn't land. One round is included in the base." },
  { id: 'extra-revision', label: 'Extra Revision Round', price: 39, group: 'PAGES & CONTENT', desc: 'An extra design or copy pass, beyond your included revision round.' },
  { id: 'custom-domain', label: 'Custom Domain + SSL', price: 19, group: 'DESIGN & TECH', desc: 'We acquire your domain, set it up, and install the SSL certificate. Takes ~15 minutes.' },
  { id: 'animations', label: 'Sticky Header / Animations', price: 39, group: 'DESIGN & TECH', desc: 'Scroll effects, micro-interactions, and a sticky navigation bar that follows the user.' },
  { id: 'custom-fonts', label: 'Custom Fonts + Colors', price: 29, group: 'DESIGN & TECH', desc: 'Brand-specific typography and a custom color palette beyond the template defaults.' },
  { id: 'contact-form', label: 'Contact Form + Auto-Email', price: 49, group: 'DESIGN & TECH', desc: 'Working contact form that emails you whenever someone submits. SMTP setup included.' },
  { id: 'multi-step-form', label: 'Multi-Step Form', price: 79, group: 'DESIGN & TECH', desc: 'Multi-page lead generation form — great for consultations, bookings, or applications.' },
  { id: 'google-analytics', label: 'Google Analytics 4', price: 29, group: 'SEO & ANALYTICS', desc: 'GA4 with conversion tracking. See where visitors come from and what they click. Essential if you run ads.' },
  { id: 'local-schema', label: 'Local Business Schema', price: 29, group: 'SEO & ANALYTICS', desc: 'Structured data markup that helps Google show your hours, rating, and location directly in search results.' },
  { id: 'google-business', label: 'Google Business Setup', price: 49, group: 'SEO & ANALYTICS', desc: 'Full Google Business Profile setup + optimization. The #1 driver of local foot traffic.' },
  { id: 'seo-blog-post', label: 'SEO Blog Post (1 post)', price: 39, group: 'SEO & ANALYTICS', desc: 'One AI-written blog post optimized for search. Great for targeting a specific keyword.' },
  { id: 'blog-mdx', label: 'Blog (MDX)', price: 97, group: 'BLOG & CMS', desc: 'A blog section with MDX support. Free-tier friendly — you write posts in Markdown, no code.' },
  { id: 'blog-sanity', label: 'Blog + Sanity CMS', price: 97, group: 'BLOG & CMS', desc: 'Full Sanity CMS with image pipeline and multi-editor support. $29/mo hosting extra.' },
  { id: 'blog-posts-extra', label: 'Additional Blog Post', price: 25, group: 'BLOG & CMS', desc: "One extra blog post. Good for ongoing publishing or seeding initial content." },
  { id: 'user-auth', label: 'User Login System', price: 39, group: 'BACKEND', desc: 'Member-only pages, client portals, or gated content. Requires $39/mo for hosting.' },
  { id: 'database', label: 'Database (Postgres)', price: 49, group: 'BACKEND', desc: 'Neon Postgres for custom data, forms, and app features. Requires $29/mo hosting.' },
  { id: 'stripe', label: 'Payment Processing (Stripe)', price: 79, group: 'BACKEND', desc: 'Stripe checkout, invoices, or subscriptions. Setup fee + at-cost hosting.' },
  { id: 'rush', label: 'Rush Delivery (< 48hrs)', price: 99, group: 'EXTRAS', desc: 'Same-day or next-day delivery. Only available if confirmed before your deposit.' },
  { id: 'weekend', label: 'Weekend / Holiday Delivery', price: 59, group: 'EXTRAS', desc: 'Delivery on a Saturday, Sunday, or recognized holiday.' },
]
const ADDON_GROUPS = ['PAGES & CONTENT', 'DESIGN & TECH', 'SEO & ANALYTICS', 'BLOG & CMS', 'BACKEND', 'EXTRAS']

const INDUSTRIES = [
  'Coaching / Consulting', 'Wedding Vendor', 'Restaurant / Bar', 'E-commerce / Retail',
  'Tech / SaaS', 'Creative / Artist', 'Health / Wellness', 'Real Estate',
  'Photographer / Videographer', 'Event / Planning', 'Other',
]

const BASE_PRICE = 297
const STEPS = ['BRAND', 'GOAL', 'TYPE', 'ADD-ONS', 'REVIEW']

const TYPES: Record<WebsiteType, { name: string; tagline: string; what: string; bestFor: string; why: string; features: string[]; pages: string }> = {
  'showcase': {
    name: 'THE SHOWCASE', tagline: 'PORTFOLIO // IMAGE-FIRST // MASONRY',
    what: 'An elegant portfolio site built around your work. Image-first, minimal text, designed to make people say "wow" before they read a word.',
    bestFor: 'Photographers, videographers, artists, makeup artists, wedding planners, interior designers — anyone whose work IS the product.',
    why: 'Your audience decides in 3 seconds whether to keep browsing. The Showcase puts your best work front and center and builds trust before you\'ve said a word.',
    features: ['Masonry or full-bleed gallery', 'Light/dark toggle for photos', 'Case study pages', 'Project inquiry form'],
    pages: 'Home · Portfolio · About · Contact',
  },
  'launch-pad': {
    name: 'THE LAUNCH PAD', tagline: 'SINGLE PAGE // DARK // CONVERSION',
    what: 'A single, focused page designed to do one thing — capture interest and convert it. No navigation maze, no about page. Just a hook and a CTA.',
    bestFor: 'Product launches (alcohol brands, consumer goods), pre-launch email capture, event registration, lead magnets, webinar signups.',
    why: 'Most visitors scan, not read. The Launch Pad removes every distraction and guides them to one action. Confident, direct, impossible to ignore.',
    features: ['Full-viewport hero shot', 'Email capture CTA', 'Social proof strip', 'One-page scroll structure'],
    pages: 'Home (single page)',
  },
  'authority': {
    name: 'THE AUTHORITY', tagline: 'EDITORIAL // BLOG // THOUGHT LEADER',
    what: 'A multi-page content site for thought leaders, coaches, and experts who publish regularly. Positions you as the go-to person in your field.',
    bestFor: 'Business coaches, wellness coaches, consultants, speakers, authors, podcasters — anyone building an audience through content.',
    why: 'The best marketing for a service business is proving you know your stuff. The Authority lets prospects see your expertise before they ever call.',
    features: ['Blog / content hub', 'About page + credentials', 'Services pages', 'Email newsletter signup'],
    pages: 'Home · About · Services · Blog · Contact',
  },
  'foundation': {
    name: 'THE FOUNDATION', tagline: 'LOCAL BUSINESS // CLEAN // FAST',
    what: 'A clean, complete website for small businesses that just need to exist online and be findable. Not flashy — just professional, fast, and ready to share.',
    bestFor: 'Restaurants, bars, salons, small service businesses (plumbers, electricians), local shops — anywhere customers find you via Google.',
    why: 'More people Google a business than check their Instagram. The Foundation makes sure there is a real website with hours, address, and contact info.',
    features: ['4-page complete site', 'Google Maps embed', 'Contact form + phone', 'Mobile-first + local SEO'],
    pages: 'Home · About · Services · Contact',
  },
}

const GOALS = [
  { id: 'showcase', type: 'showcase' as WebsiteType, label: 'SHOWCASE MY WORK', sub: 'I want people to see what I do and be impressed enough to book or buy.' },
  { id: 'launch', type: 'launch-pad' as WebsiteType, label: 'LAUNCH SOMETHING NEW', sub: "I'm launching a product, event, or service and need a page that converts." },
  { id: 'authority', type: 'authority' as WebsiteType, label: 'BUILD MY AUTHORITY', sub: 'I coach, consult, or publish content and want to prove I know my stuff.' },
  { id: 'findable', type: 'foundation' as WebsiteType, label: 'BE FINDABLE ONLINE', sub: 'I just need a real website so people can find and contact me.' },
]

// ─── Design system ──────────────────────────────────────────────────────────

const C = {
  bg: '#06060A', surface: '#0C0C14', surfaceHi: '#121220',
  border: '#1E1E32', borderBright: '#2A2A48',
  amber: '#FFB300', amberGlow: 'rgba(255,179,0,0.15)',
  green: '#00CC44', greenGlow: 'rgba(0,204,68,0.12)',
  cyan: '#00AACC',
  text: '#7A8A7A', textBright: '#C0D0C0', textDim: '#2E3E2E',
}
const MONO = "'JetBrains Mono', 'Courier New', monospace"
const PIXEL = "'Press Start 2P', monospace"
const VT = "'VT323', monospace"

// ─── Pixel chicken sprite (10×12 grid, scale px per cell) ───────────────────

const CHICKEN_PIXELS = [
  '..RR......','..RWWW....', '.WWWWWB...','.WWKWWBB..',
  '.WWWWWWW..',  'WWWWWWWW..','WWWWWWWW..','.WWWWWWW..',
  '..WWWWWW..','..WWWWW...','...Y.Y....','...Y.Y....',
]
const PIXEL_COLORS: Record<string, string> = { R:'#E55B51', W:'#F5E6C8', K:'#111111', B:'#F9C34A', Y:'#F9C34A' }

function PixelChicken({ scale = 3, style, flipX }: { scale?: number; style?: React.CSSProperties; flipX?: boolean }) {
  return (
    <svg width={10*scale} height={12*scale} viewBox={`0 0 ${10*scale} ${12*scale}`}
      style={{ imageRendering: 'pixelated', display: 'block', transform: flipX ? 'scaleX(-1)' : undefined, ...style }}>
      {CHICKEN_PIXELS.map((row, y) => row.split('').map((c, x) =>
        c === '.' ? null : <rect key={`${x}-${y}`} x={x*scale} y={y*scale} width={scale} height={scale} fill={PIXEL_COLORS[c]} />
      ))}
    </svg>
  )
}

// ─── Pixel confetti burst ────────────────────────────────────────────────────

function PixelConfetti() {
  const colors = [C.amber, C.green, C.cyan, '#FF4444', '#FFFFFF', '#FFD700', '#FF88CC']
  return (
    <>
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} style={{
          position: 'absolute', width: 5, height: 5,
          background: colors[i % colors.length],
          left: `${(i * 9) - 30}px`, bottom: '110%',
          animation: `confetti-fly 0.7s ease-out ${i * 0.04}s forwards`,
          pointerEvents: 'none',
        }} />
      ))}
    </>
  )
}

// ─── Walking chicken strip ───────────────────────────────────────────────────

function WalkingChicken({ celebrating }: { celebrating: boolean }) {
  return (
    <div style={{
      position: 'fixed', bottom: 52, left: 0, right: 0,
      height: 60, pointerEvents: 'none', zIndex: 45,
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', bottom: 0,
        animation: 'walk-across 14s linear infinite',
      }}>
        <div style={{
          position: 'relative',
          animation: celebrating ? 'celebrate 0.75s cubic-bezier(0.36,0.07,0.19,0.97) forwards' : 'bob 0.38s ease-in-out infinite',
        }}>
          <PixelChicken scale={5} />
          {celebrating && <PixelConfetti />}
        </div>
      </div>
    </div>
  )
}

// ─── Global CSS ──────────────────────────────────────────────────────────────

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&family=JetBrains+Mono:wght@400;500;700&display=swap');`

const GLOBAL_CSS = `
* { box-sizing: border-box; }
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: #06060A; }
::-webkit-scrollbar-thumb { background: #1E1E32; border-radius: 2px; }

body::after {
  content: '';
  position: fixed; inset: 0;
  background: repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.035) 3px,rgba(0,0,0,0.035) 4px);
  pointer-events: none; z-index: 9999;
}

@keyframes blink { 0%,49%{opacity:1} 50%,100%{opacity:0} }
@keyframes slideUp { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
@keyframes walk-across { from{left:-80px} to{left:calc(100vw + 80px)} }
@keyframes bob { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-5px)} }
@keyframes celebrate {
  0%   {transform:translateY(0)    rotate(0deg)   scale(1);   filter:none}
  18%  {transform:translateY(-36px) rotate(-22deg) scale(1.5); filter:drop-shadow(0 0 16px #FFB300)}
  35%  {transform:translateY(-26px) rotate(18deg)  scale(1.4); filter:drop-shadow(0 0 12px #FFB300)}
  52%  {transform:translateY(-32px) rotate(-12deg) scale(1.45);filter:drop-shadow(0 0 14px #FFB300)}
  70%  {transform:translateY(-10px) rotate(5deg)   scale(1.15);filter:drop-shadow(0 0 8px #FFB300)}
  88%  {transform:translateY(-2px)  rotate(-2deg)  scale(1.02);filter:none}
  100% {transform:translateY(0)    rotate(0deg)   scale(1);   filter:none}
}
@keyframes confetti-fly {
  0%   {transform:translate(0,0)           scale(1) rotate(0deg);   opacity:1}
  40%  {opacity:1}
  100% {transform:translate(var(--dx,4px),var(--dy,-48px)) scale(0.4) rotate(var(--dr,60deg)); opacity:0}
}

.wiz-in   { animation: slideUp 0.22s ease; }
.wiz-input {
  background: #06060A !important; border: 1px solid #1E1E32 !important;
  border-left: 3px solid #00CC44 !important; color: #C0D0C0 !important;
  font-family: 'JetBrains Mono', monospace !important;
  outline: none !important; transition: border-color 0.15s, box-shadow 0.15s !important;
}
.wiz-input:focus { border-color: #FFB300 !important; border-left-color: #FFB300 !important; box-shadow: 0 0 0 2px rgba(255,179,0,0.1) !important; }
.wiz-input::placeholder { color: #2E3E2E !important; }
.wiz-input option { background: #06060A; color: #C0D0C0; }
.wiz-card:hover { border-color: #2A2A48 !important; }
.btn-amber:hover { background: #CC8C00 !important; box-shadow: 0 0 20px rgba(255,179,0,0.35) !important; }
.btn-ghost:hover { border-color: #00CC44 !important; color: #C0D0C0 !important; }
.cursor::after { content:'▋'; animation: blink 1s step-end infinite; color: #FFB300; margin-left:3px; font-size:0.75em; }
.glow-a { text-shadow: 0 0 12px rgba(255,179,0,0.55); }
.glow-g { text-shadow: 0 0 8px rgba(0,204,68,0.45); }
.pulse-a { box-shadow: 0 0 0 1px #FFB300, 0 0 20px rgba(255,179,0,0.15); }
`

// ─── Main component ──────────────────────────────────────────────────────────

export default function BrandWizard() {
  const [step, setStep] = useState(1)
  const [celebrating, setCelebrating] = useState(false)
  const [bootLine, setBootLine] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const [data, setData] = useState<WizardData>({
    brandName: '', yourName: '', email: '', industry: '',
    goal: '', websiteType: '', addOns: [],
  })

  const BOOT_LINES = ['> CHKN BRAND WIZARD v2.0 LOADED', '> INITIALIZING CLIENT BRIEF ENGINE ...', '> ALL SYSTEMS GO.']
  useEffect(() => {
    if (step === 1 && bootLine < BOOT_LINES.length) {
      const t = setTimeout(() => setBootLine(b => b + 1), 320)
      return () => clearTimeout(t)
    }
  }, [bootLine, step])

  function update(p: Partial<WizardData>) { setData(prev => ({ ...prev, ...p })) }
  function toggleAddOn(id: string) {
    setData(prev => ({ ...prev, addOns: prev.addOns.includes(id) ? prev.addOns.filter(a => a !== id) : [...prev.addOns, id] }))
  }

  function goNext() {
    if (celebrating) return
    setCelebrating(true)
    setTimeout(() => { setCelebrating(false); setStep(s => Math.min(s + 1, 5)) }, 780)
  }
  function goBack() { setStep(s => Math.max(s - 1, 1)) }

  const addOnsTotal = data.addOns.reduce((s, id) => s + (ADD_ONS.find(x => x.id === id)?.price || 0), 0)
  const total = BASE_PRICE + addOnsTotal
  const deliveryDate = new Date(); deliveryDate.setDate(deliveryDate.getDate() + 2)
  const deliveryStr = deliveryDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  const filled = Math.round((step / 5) * 20)
  const progressBar = `[${'='.repeat(filled)}${'-'.repeat(20 - filled)}]`

  const canNext =
    (step === 1 && !!data.brandName && !!data.email) ||
    (step === 2 && !!data.goal) ||
    (step === 3 && !!data.websiteType) ||
    step === 4 ||
    step === 5

  // ── Submitted ─────────────────────────────────────────────────────────────

  if (submitted) return (
    <div style={{ minHeight: '100vh', background: C.bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <style>{FONTS + GLOBAL_CSS}</style>
      <div style={{ maxWidth: 440, width: '100%', textAlign: 'center' }}>
        <PixelChicken scale={6} style={{ margin: '0 auto 28px', filter: 'drop-shadow(0 0 16px rgba(255,179,0,0.6))' }} />
        <div style={{ fontFamily: PIXEL, fontSize: 11, color: C.amber, marginBottom: 20, lineHeight: 2 }} className="glow-a">BRIEF RECEIVED!</div>
        <div style={{ fontFamily: MONO, fontSize: 12, color: C.text, marginBottom: 32, lineHeight: 1.8 }}>
          {'> TRANSMISSION SENT SUCCESSFULLY'}<br />
          {'> PROPOSAL INCOMING WITHIN 24 HOURS'}<br />
          {'> AWAIT FURTHER INSTRUCTIONS.'}<span className="cursor" style={{ fontFamily: MONO, fontSize: 12, color: C.amber }} />
        </div>
        <div style={{ border: `1px solid ${C.amber}`, borderLeft: `3px solid ${C.amber}`, background: C.surface, padding: 24, textAlign: 'left' }} className="pulse-a">
          <div style={{ fontFamily: PIXEL, fontSize: 7, color: C.text, marginBottom: 12 }}>// PACKAGE SUMMARY</div>
          <div style={{ fontFamily: VT, fontSize: 26, color: C.textBright, marginBottom: 2 }}>{data.brandName}</div>
          <div style={{ fontFamily: MONO, fontSize: 11, color: C.text, textTransform: 'uppercase', marginBottom: 16 }}>{data.websiteType}</div>
          <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontFamily: PIXEL, fontSize: 7, color: C.text }}>TOTAL</span>
            <span style={{ fontFamily: PIXEL, fontSize: 16, color: C.amber }} className="glow-a">${total}</span>
          </div>
          <div style={{ fontFamily: MONO, fontSize: 10, color: C.textDim, marginTop: 8 }}>50% TO START · 50% ON DELIVERY · {deliveryStr.toUpperCase()}</div>
        </div>
      </div>
    </div>
  )

  // ── Main wizard ───────────────────────────────────────────────────────────

  return (
    <div style={{ minHeight: '100vh', background: C.bg }}>
      <style>{FONTS + GLOBAL_CSS}</style>

      {/* Header */}
      <header style={{ position:'fixed',top:0,left:0,right:0,zIndex:50,background:`${C.bg}EE`,backdropFilter:'blur(14px)',borderBottom:`1px solid ${C.border}` }}>
        <div style={{ maxWidth:660,margin:'0 auto',padding:'0 20px',height:52,display:'flex',alignItems:'center',justifyContent:'space-between',gap:16 }}>
          <div style={{ display:'flex',alignItems:'center',gap:10,flexShrink:0 }}>
            <PixelChicken scale={2} />
            <div>
              <div style={{ fontFamily:PIXEL,fontSize:7,color:C.amber,lineHeight:1.5 }} className="glow-a">CHKN</div>
              <div style={{ fontFamily:MONO,fontSize:8,color:C.textDim,letterSpacing:'0.1em' }}>BRAND WIZARD</div>
            </div>
          </div>
          <div style={{ flex:1,minWidth:0 }}>
            <div style={{ fontFamily:MONO,fontSize:8,color:C.green,marginBottom:4 }} className="glow-g">{progressBar} {step}/5</div>
            <div style={{ display:'flex',gap:3 }}>
              {STEPS.map((_, i) => <div key={i} style={{ flex:1,height:3,borderRadius:1,background:i<step?C.amber:i===step-1?C.green:C.border,transition:'background 0.3s' }} />)}
            </div>
          </div>
          <div style={{ flexShrink:0 }}><span style={{ fontFamily:PIXEL,fontSize:7,color:C.amber }}>{STEPS[step-1]}</span></div>
        </div>
      </header>

      {/* Walking chicken */}
      <WalkingChicken celebrating={celebrating} />

      {/* Main content */}
      <main style={{ maxWidth:660,margin:'0 auto',padding:'80px 20px 116px' }}>
        <div key={step} className="wiz-in">

          {/* ══ STEP 1: BRAND ══ */}
          {step === 1 && (
            <div>
              <div style={{ fontFamily:MONO,fontSize:11,color:C.green,lineHeight:2,minHeight:72,marginBottom:20 }} className="glow-g">
                {BOOT_LINES.slice(0,bootLine).map((l,i) => <div key={i}>{l}</div>)}
              </div>
              <div style={{ fontFamily:VT,fontSize:48,color:C.textBright,lineHeight:1,marginBottom:8 }} className="cursor">TELL US ABOUT YOUR BRAND</div>
              <div style={{ fontFamily:MONO,fontSize:12,color:C.text,marginBottom:36,lineHeight:1.7 }}>{'// Takes about 2 minutes. This helps us set up your project correctly.'}</div>
              <div style={{ display:'flex',flexDirection:'column',gap:16 }}>
                <TF label="BRAND / BUSINESS NAME" required>
                  <input type="text" value={data.brandName} onChange={e=>update({brandName:e.target.value})} placeholder="e.g. Mara Hollow Photography" style={INPUT} className="wiz-input" />
                </TF>
                <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
                  <TF label="YOUR NAME"><input type="text" value={data.yourName} onChange={e=>update({yourName:e.target.value})} placeholder="Alex Chen" style={INPUT} className="wiz-input" /></TF>
                  <TF label="EMAIL" required><input type="email" value={data.email} onChange={e=>update({email:e.target.value})} placeholder="alex@example.com" style={INPUT} className="wiz-input" /></TF>
                </div>
                <TF label="INDUSTRY">
                  <select value={data.industry} onChange={e=>update({industry:e.target.value})} style={{...INPUT,cursor:'pointer'}} className="wiz-input">
                    <option value="">SELECT INDUSTRY</option>
                    {INDUSTRIES.map(i=><option key={i} value={i}>{i.toUpperCase()}</option>)}
                  </select>
                </TF>
              </div>
            </div>
          )}

          {/* ══ STEP 2: GOAL ══ */}
          {step === 2 && (
            <div>
              <div style={{ fontFamily:MONO,fontSize:11,color:C.green,marginBottom:12 }} className="glow-g">{'> QUERY: PRIMARY OBJECTIVE?'}</div>
              <div style={{ fontFamily:VT,fontSize:48,color:C.textBright,lineHeight:1,marginBottom:8 }}>WHAT DOES YOUR SITE NEED TO DO?</div>
              <div style={{ fontFamily:MONO,fontSize:12,color:C.text,marginBottom:36 }}>{'// Pick the one that fits best. This guides everything.'}</div>
              <div style={{ display:'flex',flexDirection:'column',gap:8 }}>
                {GOALS.map(g => {
                  const sel = data.goal === g.id
                  return (
                    <button key={g.id} onClick={()=>update({goal:g.id as GoalType,websiteType:g.type})}
                      style={{ display:'flex',alignItems:'flex-start',gap:14,width:'100%',padding:'15px 18px',textAlign:'left',
                        background:sel?'rgba(255,179,0,0.07)':C.surface,border:`1px solid ${sel?C.amber:C.border}`,borderLeft:`4px solid ${sel?C.amber:C.border}`,
                        cursor:'pointer',transition:'all 0.18s ease',boxShadow:sel?`0 0 22px rgba(255,179,0,0.1)`:undefined }}
                      className="wiz-card">
                      <span style={{ fontFamily:MONO,fontSize:13,color:sel?C.amber:C.textDim,minWidth:28,marginTop:2 }}>{sel?'[X]':'[ ]'}</span>
                      <div style={{ flex:1 }}>
                        <div style={{ fontFamily:PIXEL,fontSize:9,color:sel?C.amber:C.textBright,marginBottom:8,lineHeight:1.9 }} className={sel?'glow-a':''}>{g.label}</div>
                        <div style={{ fontFamily:MONO,fontSize:12,color:C.text,lineHeight:1.6 }}>{'// '}{g.sub}</div>
                        {sel && <div style={{ marginTop:10,padding:'7px 10px',background:'rgba(255,179,0,0.06)',borderLeft:`2px solid ${C.amber}`,fontFamily:MONO,fontSize:11,color:C.amber,animation:'slideUp 0.2s ease' }}>
                          {'> RECOMMENDED: '}{TYPES[g.type].name}
                        </div>}
                      </div>
                      {sel && <PixelChicken scale={3} style={{ flexShrink:0,filter:'drop-shadow(0 0 6px rgba(255,179,0,0.5))' }} />}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* ══ STEP 3: TYPE — select + inline dropdown, no modal ══ */}
          {step === 3 && (
            <div>
              <div style={{ fontFamily:MONO,fontSize:11,color:C.green,marginBottom:12 }} className="glow-g">{'> LOADING WEBSITE TYPE MODULES ...'}</div>
              <div style={{ fontFamily:VT,fontSize:48,color:C.textBright,lineHeight:1,marginBottom:8 }}>PICK YOUR WEBSITE TYPE</div>
              <div style={{ fontFamily:MONO,fontSize:12,color:C.text,marginBottom:36 }}>{'// Select one — what it includes drops down below. Then hit Next.'}</div>
              <div style={{ display:'flex',flexDirection:'column',gap:8 }}>
                {(Object.keys(TYPES) as WebsiteType[]).map(type => {
                  const cfg = TYPES[type]
                  const sel = data.websiteType === type
                  return (
                    <div key={type}>
                      <button onClick={()=>update({websiteType:type})}
                        style={{ width:'100%',textAlign:'left',display:'flex',alignItems:'center',gap:14,padding:'15px 18px',
                          background:sel?'rgba(255,179,0,0.07)':C.surface,border:`1px solid ${sel?C.amber:C.border}`,borderLeft:`4px solid ${sel?C.amber:C.border}`,
                          borderBottom:sel?'none':undefined,cursor:'pointer',transition:'all 0.18s ease',boxShadow:sel?`0 0 24px rgba(255,179,0,0.1)`:undefined }}
                        className="wiz-card">
                        <span style={{ fontFamily:MONO,fontSize:13,color:sel?C.amber:C.textDim,minWidth:28 }}>{sel?'[X]':'[ ]'}</span>
                        <div style={{ flex:1 }}>
                          <div style={{ display:'flex',alignItems:'baseline',gap:12,marginBottom:4,flexWrap:'wrap' }}>
                            <span style={{ fontFamily:PIXEL,fontSize:9,color:sel?C.amber:C.textBright,lineHeight:1.9 }} className={sel?'glow-a':''}>{cfg.name}</span>
                            <span style={{ fontFamily:MONO,fontSize:9,color:C.textDim }}>{'$ '+cfg.tagline}</span>
                          </div>
                          <div style={{ fontFamily:MONO,fontSize:11,color:C.text }}>{'// '}{cfg.what.slice(0,72)}{'...'}</div>
                        </div>
                        <span style={{ fontFamily:MONO,fontSize:11,color:sel?C.amber:C.textDim,flexShrink:0 }}>{sel?'▼':' ▶'}</span>
                      </button>

                      {/* Inline dropdown — only shown when selected */}
                      {sel && (
                        <div style={{ background:'rgba(255,179,0,0.04)',border:`1px solid ${C.amber}`,borderTop:'none',borderLeft:`4px solid ${C.amber}`,padding:20,animation:'slideUp 0.2s ease' }}>
                          <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:16,marginBottom:16 }}>
                            <div>
                              <div style={{ fontFamily:PIXEL,fontSize:6,color:C.amber,marginBottom:8 }}>// WHAT IT IS</div>
                              <div style={{ fontFamily:MONO,fontSize:11,color:C.text,lineHeight:1.7 }}>{cfg.what}</div>
                            </div>
                            <div>
                              <div style={{ fontFamily:PIXEL,fontSize:6,color:C.amber,marginBottom:8 }}>// BEST FOR</div>
                              <div style={{ fontFamily:MONO,fontSize:11,color:C.text,lineHeight:1.7 }}>{cfg.bestFor}</div>
                            </div>
                          </div>
                          <div style={{ marginBottom:14 }}>
                            <div style={{ fontFamily:PIXEL,fontSize:6,color:C.amber,marginBottom:8 }}>// WHY IT WORKS</div>
                            <div style={{ fontFamily:MONO,fontSize:11,color:C.text,lineHeight:1.7 }}>{cfg.why}</div>
                          </div>
                          <div style={{ display:'flex',gap:24,flexWrap:'wrap' }}>
                            <div style={{ flex:1,minWidth:160 }}>
                              <div style={{ fontFamily:PIXEL,fontSize:6,color:C.amber,marginBottom:8 }}>// INCLUDED</div>
                              {cfg.features.map((f,i) => (
                                <div key={i} style={{ fontFamily:MONO,fontSize:11,color:C.text,marginBottom:4 }}><span style={{ color:C.green }}>✓ </span>{f}</div>
                              ))}
                            </div>
                            <div>
                              <div style={{ fontFamily:PIXEL,fontSize:6,color:C.amber,marginBottom:8 }}>// PAGES</div>
                              <div style={{ fontFamily:MONO,fontSize:11,color:C.text,lineHeight:1.8 }}>{cfg.pages}</div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* ══ STEP 4: ADD-ONS ══ */}
          {step === 4 && (
            <div>
              <div style={{ fontFamily:MONO,fontSize:11,color:C.green,marginBottom:12 }} className="glow-g">{'> OPTIONAL MODULES AVAILABLE'}</div>
              <div style={{ fontFamily:VT,fontSize:48,color:C.textBright,lineHeight:1,marginBottom:8 }}>ENHANCE YOUR PACKAGE</div>
              <div style={{ fontFamily:MONO,fontSize:12,color:C.text,marginBottom:36 }}>{'// All optional. Check one and see exactly what it means.'}</div>
              <div style={{ display:'flex',flexDirection:'column',gap:20,paddingBottom:80 }}>
                {ADDON_GROUPS.map(group => {
                  const items = ADD_ONS.filter(a => a.group === group)
                  if (!items.length) return null
                  return (
                    <div key={group}>
                      <div style={{ fontFamily:PIXEL,fontSize:7,color:C.cyan,letterSpacing:'0.07em',marginBottom:8,paddingLeft:4,borderLeft:`2px solid ${C.cyan}` }}>{group}</div>
                      <div style={{ display:'flex',flexDirection:'column',gap:4 }}>
                        {items.map(a => {
                          const on = data.addOns.includes(a.id)
                          return (
                            <div key={a.id}>
                              <button onClick={()=>toggleAddOn(a.id)}
                                style={{ width:'100%',display:'flex',alignItems:'center',gap:12,padding:'12px 15px',textAlign:'left',cursor:'pointer',
                                  background:on?'rgba(255,179,0,0.06)':C.surface,border:`1px solid ${on?C.amber:C.border}`,borderLeft:`3px solid ${on?C.amber:C.border}`,
                                  borderBottom:on?'none':undefined,transition:'all 0.15s' }}>
                                <span style={{ fontFamily:MONO,fontSize:12,color:on?C.amber:C.textDim,minWidth:28 }}>{on?'[X]':'[ ]'}</span>
                                <span style={{ fontFamily:MONO,fontSize:12,color:on?C.textBright:C.text,flex:1 }}>{a.label}</span>
                                <span style={{ fontFamily:MONO,fontSize:12,color:on?C.amber:C.textDim }}>{on?`+$${a.price}`:`$${a.price}`}</span>
                              </button>
                              {on && (
                                <div style={{ padding:'10px 15px 12px 52px',background:'rgba(255,179,0,0.03)',border:`1px solid ${C.amber}`,borderTop:'none',borderLeft:`3px solid ${C.amber}`,fontFamily:MONO,fontSize:11,color:C.text,lineHeight:1.7,animation:'slideUp 0.18s ease' }}>
                                  <span style={{ color:C.amber }}>{'> '}</span>{a.desc}
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Step 4 sticky bar */}
              <div style={{ position:'fixed',bottom:0,left:0,right:0,zIndex:50,background:`${C.bg}F2`,backdropFilter:'blur(16px)',borderTop:`1px solid ${C.amber}`,boxShadow:`0 -4px 24px rgba(255,179,0,0.07)`,padding:'11px 20px' }}>
                <div style={{ maxWidth:660,margin:'0 auto',display:'flex',alignItems:'center',justifyContent:'space-between',gap:16 }}>
                  <div style={{ display:'flex',alignItems:'center',gap:20 }}>
                    <button onClick={goBack} style={{ fontFamily:MONO,fontSize:11,color:C.text,background:'none',border:'none',cursor:'pointer',padding:0 }} className="btn-ghost">{'< BACK'}</button>
                    <div>
                      <div style={{ fontFamily:PIXEL,fontSize:6,color:C.textDim,marginBottom:3 }}>RUNNING TOTAL</div>
                      <div style={{ fontFamily:PIXEL,fontSize:14,color:C.amber }} className="glow-a">${total}</div>
                    </div>
                    {addOnsTotal > 0 && <div style={{ fontFamily:MONO,fontSize:10,color:C.textDim }}>${BASE_PRICE} base + ${addOnsTotal}</div>}
                  </div>
                  <button onClick={goNext} disabled={celebrating}
                    style={{ fontFamily:PIXEL,fontSize:8,color:C.bg,padding:'12px 18px',background:C.amber,border:'none',cursor:'pointer',letterSpacing:'0.05em',transition:'all 0.2s',opacity:celebrating?0.6:1 }}
                    className="btn-amber">
                    REVIEW {'>>'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ══ STEP 5: REVIEW ══ */}
          {step === 5 && (
            <div>
              <div style={{ fontFamily:MONO,fontSize:11,color:C.green,marginBottom:12 }} className="glow-g">{'> COMPILING YOUR BRIEF ...'}</div>
              <div style={{ fontFamily:VT,fontSize:48,color:C.textBright,lineHeight:1,marginBottom:8 }}>REVIEW YOUR BRIEF</div>
              <div style={{ fontFamily:MONO,fontSize:12,color:C.text,marginBottom:36 }}>{"// Here's what we'll build. Submit when ready."}</div>
              <div style={{ display:'flex',flexDirection:'column',gap:10,marginBottom:16 }}>

                <Block>
                  <Label>// CLIENT + PROJECT</Label>
                  <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:20,marginTop:12 }}>
                    <div>
                      <div style={{ fontFamily:VT,fontSize:28,color:C.textBright,marginBottom:2 }}>{data.brandName||'—'}</div>
                      <div style={{ fontFamily:MONO,fontSize:11,color:C.text }}>{data.yourName} · {data.email}</div>
                      {data.industry && <div style={{ fontFamily:MONO,fontSize:10,color:C.textDim,marginTop:3 }}>{data.industry}</div>}
                    </div>
                    <div>
                      <div style={{ fontFamily:PIXEL,fontSize:8,color:C.amber,lineHeight:2 }} className="glow-a">
                        {data.websiteType ? TYPES[data.websiteType as WebsiteType].name : '—'}
                      </div>
                    </div>
                  </div>
                </Block>

                {data.websiteType && (
                  <Block>
                    <Label>// INCLUDED PAGES</Label>
                    <div style={{ fontFamily:MONO,fontSize:12,color:C.text,marginTop:10,lineHeight:1.7 }}>
                      {TYPES[data.websiteType as WebsiteType].pages}
                    </div>
                  </Block>
                )}

                {data.addOns.length > 0 && (
                  <Block>
                    <Label>// ADD-ONS</Label>
                    <div style={{ marginTop:10,display:'flex',flexDirection:'column',gap:5 }}>
                      {data.addOns.map(id => {
                        const a = ADD_ONS.find(x=>x.id===id)
                        return a ? (
                          <div key={id} style={{ display:'flex',justifyContent:'space-between',fontFamily:MONO,fontSize:12 }}>
                            <span style={{ color:C.text }}>{a.label}</span>
                            <span style={{ color:C.amber }}>+${a.price}</span>
                          </div>
                        ) : null
                      })}
                    </div>
                  </Block>
                )}

                <Block>
                  <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center' }}>
                    <div><Label>// DELIVERY</Label><div style={{ fontFamily:MONO,fontSize:11,color:C.text,marginTop:8,lineHeight:1.8 }}>48-HOUR DELIVERY · {deliveryStr.toUpperCase()}<br />2 REVISION ROUNDS INCLUDED</div></div>
                  </div>
                </Block>

                {/* CTA block */}
                <div style={{ border:`1px solid ${C.amber}`,borderLeft:`3px solid ${C.amber}`,background:C.surface,padding:24 }} className="pulse-a">
                  <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:16 }}>
                    <div>
                      <Label>// TOTAL</Label>
                      <div style={{ fontFamily:PIXEL,fontSize:22,color:C.amber,marginTop:8,lineHeight:1.4 }} className="glow-a">${total}</div>
                    </div>
                    <div style={{ textAlign:'right',fontFamily:MONO,fontSize:11,color:C.textDim,lineHeight:1.8 }}>
                      <div>50% TO START</div><div>50% ON DELIVERY</div>
                    </div>
                  </div>
                  <div style={{ fontFamily:MONO,fontSize:11,color:C.text,marginBottom:20,lineHeight:1.7 }}>
                    {">"} We'll review your brief and send a proposal within 24 hours.<br />
                    {">"} Two revision rounds included. No surprises.
                  </div>
                  <button onClick={()=>setSubmitted(true)}
                    style={{ width:'100%',padding:'16px 0',fontFamily:PIXEL,fontSize:9,color:C.bg,background:C.amber,border:'none',cursor:'pointer',letterSpacing:'0.06em',transition:'all 0.2s' }}
                    className="btn-amber">
                    SEND MY BRIEF {'>>'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Default nav footer (steps 1-3, 5) */}
      {step !== 4 && (
        <div style={{ position:'fixed',bottom:0,left:0,right:0,zIndex:50,background:`${C.bg}F2`,backdropFilter:'blur(16px)',borderTop:`1px solid ${C.border}`,padding:'11px 20px' }}>
          <div style={{ maxWidth:660,margin:'0 auto',display:'flex',alignItems:'center',justifyContent:'space-between' }}>
            {step > 1
              ? <button onClick={goBack} style={{ fontFamily:MONO,fontSize:12,color:C.text,background:'none',border:'none',cursor:'pointer',padding:0 }} className="btn-ghost">{'<'} BACK</button>
              : <div />}
            {step < 5 && (
              <button onClick={goNext} disabled={!canNext||celebrating}
                style={{ fontFamily:PIXEL,fontSize:8,color:C.bg,padding:'12px 18px',background:C.amber,border:'none',cursor:'pointer',letterSpacing:'0.05em',transition:'all 0.2s',opacity:!canNext||celebrating?0.3:1 }}
                className="btn-amber">
                NEXT {'>>'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Mini helpers ────────────────────────────────────────────────────────────

function TF({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <div style={{ fontFamily:PIXEL,fontSize:6,color:'#7A8A7A',letterSpacing:'0.07em',marginBottom:8,display:'flex',gap:6,alignItems:'center' }}>
        {label}{required && <span style={{ color:'#FFB300' }}>*</span>}
      </div>
      {children}
    </div>
  )
}

function Block({ children }: { children: React.ReactNode }) {
  return <div style={{ border:`1px solid #1E1E32`,borderLeft:`3px solid #1E1E32`,background:'#0C0C14',padding:20 }}>{children}</div>
}

function Label({ children }: { children: React.ReactNode }) {
  return <div style={{ fontFamily:PIXEL,fontSize:6,color:'#7A8A7A',letterSpacing:'0.07em' }}>{children}</div>
}

const INPUT: React.CSSProperties = {
  width: '100%', padding: '12px 14px', fontSize: 13, lineHeight: 1.5,
}
