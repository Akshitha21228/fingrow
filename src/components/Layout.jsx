// import {useEffect,useState} from 'react'
// import {Link,NavLink,useLocation} from 'react-router-dom'
// import {ArrowRight,Menu,X,Mail,Phone,MapPin,Linkedin,Instagram,Facebook,MessageCircle} from 'lucide-react'
// import {Brand,Button} from './UI'
// import {config} from '../config'
// import {services} from '../services'
// const nav=[{to:'/',label:'Home'},{to:'/about',label:'About Us'},{to:'/services',label:'Financial Services'},{to:'/#how-it-works',label:'How It Works'},{to:'/contact',label:'Contact Us'}]
// export function Header(){
//   const [open,setOpen]=useState(false), loc=useLocation()
//   useEffect(()=>setOpen(false),[loc.pathname,loc.hash])
//   useEffect(()=>{if(!open)return;function close(e){if(e.key==='Escape')setOpen(false)}document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close)},[open])
//   return <header className="header"><div className="container nav-inner"><Brand/><nav className="desktop-nav" aria-label="Main navigation">{nav.map(n=>n.to.includes('#')?<Link key={n.to} to={n.to} className={loc.hash==='#how-it-works'?'active':''}>{n.label}</Link>:<NavLink end={n.to==='/'} key={n.to} to={n.to}>{n.label}</NavLink>)}</nav><Button to="/contact?apply=1" className="header-cta">Apply Now <ArrowRight size={17}/></Button><button type="button" className="menu-toggle" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button></div>{open&&<nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">{nav.map(n=><Link key={n.to} onClick={()=>setOpen(false)} to={n.to}>{n.label}</Link>)}<Button to="/contact?apply=1" onClick={()=>setOpen(false)}>Apply Now <ArrowRight size={16}/></Button></nav>}</header>
// }
// export function Footer(){
//   const socialIcons={LinkedIn:Linkedin,Instagram,Facebook}
//   return <footer className="footer"><div className="container footer-grid"><div><Brand light/><p className="footer-summary">Helping individuals and businesses explore their next financial step with clarity and confidence.</p><div className="socials">{config.socials.map(({name,url})=>{const Icon=socialIcons[name];return url?<a key={name} aria-label={name} href={url} target="_blank" rel="noreferrer"><Icon size={18}/></a>:<span key={name} title={name+' link pending confirmation'} aria-label={name+' unavailable'}><Icon size={18}/></span>})}</div></div><div><h3>Quick links</h3>{nav.map(n=><Link key={n.to} to={n.to}>{n.label}</Link>)}</div><div><h3>Financial services</h3>{services.slice(0,5).map(s=><Link key={s.slug} to={'/services/'+s.slug}>{s.title}</Link>)}<Link to="/services">All services <ArrowRight size={13}/></Link></div><div><h3>Get in touch</h3><div className="footer-contact"><Mail size={17}/>{config.email?<a href={'mailto:'+config.email}>{config.email}</a>:<span>Email to be confirmed</span>}</div><div className="footer-contact"><Phone size={17}/>{config.phone?<a href={'tel:'+config.phone}>{config.phone}</a>:<span>Phone to be confirmed</span>}</div><div className="footer-contact"><MapPin size={17}/><span>{config.address||'Office address to be confirmed'}</span></div></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Fingrow Financial Solutions.</span><div><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></div></div><div className="container footer-note">Financing categories are draft offerings pending business confirmation. Eligibility, approval, rates and terms depend on the applicable lender and product.</div></footer>
// }
// export function FloatingContact(){
//   const [open,setOpen]=useState(false)
//   useEffect(()=>{if(!open)return;const close=e=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[open])
//   if(config.whatsapp)return <a className="whatsapp" href={'https://wa.me/'+config.whatsapp+'?text='+encodeURIComponent('Hello Fingrow, I would like to enquire about financing options.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={26}/></a>
//   return <div className="floating-wrap">{open&&<div className="floating-panel" role="status"><strong>Connect with Fingrow</strong><p>WhatsApp number is awaiting confirmation.</p><Link to="/contact" onClick={()=>setOpen(false)} className="text-link">Contact page <ArrowRight size={15}/></Link></div>}<button className="whatsapp" type="button" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-label="WhatsApp contact information">{open?<X/>:<MessageCircle size={26}/>}</button></div>
// }
// export function ScrollManager(){
//   const loc=useLocation()
//   useEffect(()=>{if(loc.hash){const t=setTimeout(()=>document.getElementById(loc.hash.slice(1))?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}),80);return()=>clearTimeout(t)}window.scrollTo({top:0,behavior:'instant'})},[loc.pathname,loc.hash])
//   return null
// }

import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Instagram,
  Facebook,
  MessageCircle,
} from 'lucide-react'

import { Brand, Button } from './UI'
import { config } from '../config'
import { services } from '../services'

const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Financial Services' },
  // { to: '/#how-it-works', label: 'How It Works' },
  { to: '/contact', label: 'Contact Us' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const loc = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [loc.pathname, loc.hash])

  useEffect(() => {
    if (!open) return

    function close(e) {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [open])

  return (
    <header className="header">
      <div className="container nav-inner">
        <Brand />

        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(n =>
            n.to.includes('#') ? (
              <Link
                key={n.to}
                to={n.to}
                className={loc.hash === '#how-it-works' ? 'active' : ''}
              >
                {n.label}
              </Link>
            ) : (
              <NavLink
                end={n.to === '/'}
                key={n.to}
                to={n.to}
              >
                {n.label}
              </NavLink>
            )
          )}
        </nav>

        <Button to="/contact?apply=1" className="header-cta">
          Apply Now <ArrowRight size={17} />
        </Button>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(v => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav
          className="mobile-nav"
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {nav.map(n => (
            <Link
              key={n.to}
              onClick={() => setOpen(false)}
              to={n.to}
            >
              {n.label}
            </Link>
          ))}

          <Button to="/contact?apply=1" onClick={() => setOpen(false)}>
            Apply Now <ArrowRight size={16} />
          </Button>
        </nav>
      )}
    </header>
  )
}

export function Footer() {
  const socialIcons = {
    LinkedIn: Linkedin,
    Instagram,
    Facebook,
  }

  return (
    <footer className="footer">
      <div className="container footer-grid">

        {/* Brand and social links */}
        <div className="footer-brand">
          <Brand light />

          <p className="footer-summary">
            Helping individuals and businesses explore their next
            financial step with clarity and confidence.
          </p>

          <div className="socials">
            {config.socials.map(({ name, url }) => {
              const Icon = socialIcons[name]

              if (!Icon) return null

              return url ? (
                <a
                  key={name}
                  aria-label={name}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon size={18} />
                </a>
              ) : (
                <span
                  key={name}
                  title={name + ' link pending confirmation'}
                  aria-label={name + ' unavailable'}
                >
                  <Icon size={18} />
                </span>
              )
            })}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3>Quick Links</h3>

          {nav.map(n => (
            <Link key={n.to} to={n.to}>
              {n.label}
            </Link>
          ))}
        </div>

        {/* Financial services */}
        <div>
          <h3>Financial Services</h3>

          {services.slice(0, 5).map(s => (
            <Link key={s.slug} to={'/services/' + s.slug}>
              {s.title}
            </Link>
          ))}

          <Link to="/services">
            All Services <ArrowRight size={13} />
          </Link>
        </div>

        {/* Contact information */}
        <div className="footer-address">
          <h3>Get in Touch</h3>

          <div className="footer-contact">
            <Mail size={17} />
            {config.email ? (
              <a href={'mailto:' + config.email}>{config.email}</a>
            ) : (
              <span>Email to be confirmed</span>
            )}
          </div>

          <div className="footer-contact">
            <Phone size={17} />
            {config.phone ? (
              <a href={'tel:' + config.phone}>{config.phone}</a>
            ) : (
              <span>Phone to be confirmed</span>
            )}
          </div>

          <div className="footer-contact">
            <MapPin size={17} />
            <span>
              No. 35, 1st Cross,
              2nd Sector,
              HSR Layout,
              Bengaluru – 560102,
              Karnataka, India.
            </span>
          </div>
        </div>
      </div>

      {/* Copyright and legal links */}
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Fingrow Financial Solutions.
          All rights reserved.
        </span>

        <div>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>
      </div>

      <div className="container footer-note">
        Financing categories are draft offerings pending business
        confirmation. Eligibility, approval, rates and terms depend
        on the applicable lender and product.
      </div>

      {/* Developer credit */}
      <div className="container developer-credit">
        <span>Designed & Developed by</span>

        <a
          href="https://www.instagram.com/venbhav_digital_marketing?evlk=ZmNzaDM4b2lwYzB5"
          target="_blank"
          rel="noreferrer"
        >
          @venbhav digital marketing agency
        </a>

        <span className="developer-separator">|</span>

        <a href="tel:9959107995">
          9959107995
        </a>
      </div>
    </footer>
  )
}

export function FloatingContact() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    const close = e => {
      if (e.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  if (config.whatsapp) {
    return (
      <a
        className="whatsapp"
        href={
          'https://wa.me/' +
          config.whatsapp +
          '?text=' +
          encodeURIComponent(
            'Hello Fingrow, I would like to enquire about financing options.'
          )
        }
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={26} />
      </a>
    )
  }

  return (
    <div className="floating-wrap">
      {open && (
        <div className="floating-panel" role="status">
          <strong>Connect with Fingrow</strong>
          <p>WhatsApp number is awaiting confirmation.</p>

          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="text-link"
          >
            Contact page <ArrowRight size={15} />
          </Link>
        </div>
      )}

      <button
        className="whatsapp"
        type="button"
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        aria-label="WhatsApp contact information"
      >
        {open ? <X /> : <MessageCircle size={26} />}
      </button>
    </div>
  )
}

export function ScrollManager() {
  const loc = useLocation()

  useEffect(() => {
    if (loc.hash) {
      const t = setTimeout(() => {
        document
          .getElementById(loc.hash.slice(1))
          ?.scrollIntoView({
            behavior: window.matchMedia(
              '(prefers-reduced-motion: reduce)'
            ).matches
              ? 'auto'
              : 'smooth',
          })
      }, 80)

      return () => clearTimeout(t)
    }

    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [loc.pathname, loc.hash])

  return null
}
