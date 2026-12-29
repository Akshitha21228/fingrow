// import { motion, useReducedMotion } from 'framer-motion'
// import { Link } from 'react-router-dom'
// import { ArrowRight, TrendingUp, ArrowUpRight } from 'lucide-react'

// export function Brand({light=false}) {
//   return <Link to="/" className={'brand '+(light?'brand-light':'')} aria-label="Fingrow Financial Solutions home"><span className="brand-mark"><TrendingUp size={27} strokeWidth={2.6}/></span><span><strong>Fingrow<span>.</span></strong><small>FINANCIAL SOLUTIONS</small></span></Link>
// }
// export function Button({to,children,secondary=false,light=false,className='',...props}) {
//   const cls='btn '+(secondary?'btn-secondary ':light?'btn-light ':'btn-primary ')+className
//   return to?<Link className={cls} to={to} {...props}>{children}</Link>:<button className={cls} {...props}>{children}</button>
// }
// export function Reveal({children,className='',delay=0}) {
//   const reduced=useReducedMotion()
//   return <motion.div className={className} initial={reduced?false:{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.14}} transition={{duration:0.48,delay,ease:[.22,.61,.36,1]}}>{children}</motion.div>
// }
// export function Eyebrow({children}) {return <span className="eyebrow"><span/>{children}</span>}
// export function SectionIntro({eyebrow,title,description,center=false}) {
//   return <div className={'section-intro '+(center?'centered':'')}>{eyebrow&&<Eyebrow>{eyebrow}</Eyebrow>}<h2>{title}</h2>{description&&<p>{description}</p>}</div>
// }
// export function ServiceCard({service,index=0}) {
//   const Icon=service.icon
//   return <Reveal delay={(index%4)*.045} className="service-card"><Link to={'/services/'+service.slug} className="service-link"><div className="service-top"><span className="icon-tile"><Icon size={25} strokeWidth={1.8}/></span><ArrowUpRight className="service-arrow" size={20}/></div><h3>{service.title}</h3><p>{service.summary}</p><span className="text-link">Learn more <ArrowRight size={15}/></span></Link></Reveal>
// }
// export function PageBanner({label,title,description}) {
//   return <section className="page-banner"><div className="container"><Link to="/" className="breadcrumb">Home</Link><span className="breadcrumb-separator"> / </span><span className="breadcrumb">{label}</span><h1>{title}</h1><p>{description}</p></div></section>
// }
// export function Photo({name,alt,className='',...props}) {
//   const ids={hero:'4308011',advisor:'8068759',about:'8069749'}
//   const remote='https://images.pexels.com/photos/'+ids[name]+'/pexels-photo-'+ids[name]+'.jpeg?auto=compress&cs=tinysrgb&w=1500'
//   return <img className={className} src={import.meta.env.BASE_URL+'images/'+name+'.jpg'} alt={alt} onError={e=>{if(e.currentTarget.dataset.fallback!=='true'){e.currentTarget.dataset.fallback='true';e.currentTarget.src=remote}else{e.currentTarget.classList.add('image-unavailable')}}} {...props}/>
// }

// import { motion, useReducedMotion } from 'framer-motion'
// import { Link } from 'react-router-dom'
// import { ArrowRight, ArrowUpRight } from 'lucide-react'

// // Brand logo
// export function Brand({ light = false }) {
//   return (
//     <Link
//       to="/"
//       className={`brand ${light ? 'brand-light' : ''}`}
//       aria-label="Fingrow Financial Solutions home"
//     >
//       <img
//         src="/images/logo.jpeg"
//         alt="Fingrow Financial Solutions"
//         className="brand-logo"
//       />
//     </Link>
//   )
// }

// // Reusable button
// export function Button({
//   to,
//   children,
//   secondary = false,
//   light = false,
//   className = '',
//   ...props
// }) {
//   const cls =
//     'btn ' +
//     (secondary
//       ? 'btn-secondary '
//       : light
//         ? 'btn-light '
//         : 'btn-primary ') +
//     className

//   return to ? (
//     <Link className={cls} to={to} {...props}>
//       {children}
//     </Link>
//   ) : (
//     <button className={cls} {...props}>
//       {children}
//     </button>
//   )
// }

// // Scroll reveal animation
// export function Reveal({ children, className = '', delay = 0 }) {
//   const reduced = useReducedMotion()

//   return (
//     <motion.div
//       className={className}
//       initial={reduced ? false : { opacity: 0, y: 18 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.14 }}
//       transition={{
//         duration: 0.48,
//         delay,
//         ease: [0.22, 0.61, 0.36, 1],
//       }}
//     >
//       {children}
//     </motion.div>
//   )
// }

// // Section eyebrow
// export function Eyebrow({ children }) {
//   return (
//     <span className="eyebrow">
//       <span />
//       {children}
//     </span>
//   )
// }

// // Section heading
// export function SectionIntro({
//   eyebrow,
//   title,
//   description,
//   center = false,
// }) {
//   return (
//     <div className={'section-intro ' + (center ? 'centered' : '')}>
//       {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}

//       <h2>{title}</h2>

//       {description && <p>{description}</p>}
//     </div>
//   )
// }

// // Service card
// export function ServiceCard({ service, index = 0 }) {
//   const Icon = service.icon

//   return (
//     <Reveal
//       delay={(index % 4) * 0.045}
//       className="service-card"
//     >
//       <Link
//         to={'/services/' + service.slug}
//         className="service-link"
//       >
//         <div className="service-top">
//           <span className="icon-tile">
//             <Icon size={25} strokeWidth={1.8} />
//           </span>

//           <ArrowUpRight
//             className="service-arrow"
//             size={20}
//           />
//         </div>

//         <h3>{service.title}</h3>

//         <p>{service.summary}</p>

//         <span className="text-link">
//           Learn more
//           <ArrowRight size={15} />
//         </span>
//       </Link>
//     </Reveal>
//   )
// }

// // Inner page banner
// export function PageBanner({
//   label,
//   title,
//   description,
// }) {
//   return (
//     <section className="page-banner">
//       <div className="container">
//         <Link to="/" className="breadcrumb">
//           Home
//         </Link>

//         <span className="breadcrumb-separator"> / </span>

//         <span className="breadcrumb">{label}</span>

//         <h1>{title}</h1>

//         <p>{description}</p>
//       </div>
//     </section>
//   )
// }

// // Reusable image component
// export function Photo({
//   name,
//   alt,
//   className = '',
//   ...props
// }) {
//   const ids = {
//     hero: '4308011',
//     advisor: '8068759',
//     about: '8069749',
//   }

//   const remote =
//     'https://images.pexels.com/photos/' +
//     ids[name] +
//     '/pexels-photo-' +
//     ids[name] +
//     '.jpeg?auto=compress&cs=tinysrgb&w=1500'

//   return (
//     <img
//       className={className}
//       src={import.meta.env.BASE_URL + 'images/' + name + '.jpg'}
//       alt={alt}
//       onError={(e) => {
//         if (e.currentTarget.dataset.fallback !== 'true') {
//           e.currentTarget.dataset.fallback = 'true'
//           e.currentTarget.src = remote
//         } else {
//           e.currentTarget.classList.add('image-unavailable')
//         }
//       }}
//       {...props}
//     />
//   )
// }
// import { motion, useReducedMotion } from 'framer-motion'
// import { Link } from 'react-router-dom'
// import { ArrowRight, ArrowUpRight } from 'lucide-react'

// // Brand logo — inline styles guarantee correct sizing regardless of CSS overrides
// export function Brand({ light = false }) {
//   return (
//     <Link
//       to="/"
//       className={`brand ${light ? 'brand-light' : ''}`}
//       aria-label="Fingrow Financial Solutions home"
//       style={{
//         display: 'inline-flex',
//         alignItems: 'center',
//         flexShrink: 0,
//         textDecoration: 'none',
//         height: '48px',
//         overflow: 'hidden',
//       }}
//     >
//       <img
//         src="/images/logo.jpeg"
//         alt="Fingrow Financial Solutions"
//         className="brand-logo"
//         style={{
//           display: 'block',
//           width: 'auto',
//           height: '48px',
//           maxWidth: '140px',
//           maxHeight: '48px',
//           objectFit: 'contain',
//           objectPosition: 'left center',
//           background: 'transparent',
//         }}
//         onError={(e) => {
//           if (e.currentTarget.dataset.fallback !== 'true') {
//             e.currentTarget.dataset.fallback = 'true'
//             e.currentTarget.src = '/images/logo.png'
//           }
//         }}
//       />
//     </Link>
//   )
// }

// // Reusable button
// export function Button({
//   to,
//   children,
//   secondary = false,
//   light = false,
//   className = '',
//   ...props
// }) {
//   const cls =
//     'btn ' +
//     (secondary
//       ? 'btn-secondary '
//       : light
//         ? 'btn-light '
//         : 'btn-primary ') +
//     className

//   return to ? (
//     <Link className={cls} to={to} {...props}>
//       {children}
//     </Link>
//   ) : (
//     <button className={cls} {...props}>
//       {children}
//     </button>
//   )
// }

// // Scroll reveal animation
// export function Reveal({ children, className = '', delay = 0 }) {
//   const reduced = useReducedMotion()

//   return (
//     <motion.div
//       className={className}
//       initial={reduced ? false : { opacity: 0, y: 18 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.14 }}
//       transition={{
//         duration: 0.48,
//         delay,
//         ease: [0.22, 0.61, 0.36, 1],
//       }}
//     >
//       {children}
//     </motion.div>
//   )
// }

// // Section eyebrow
// export function Eyebrow({ children }) {
//   return (
//     <span className="eyebrow">
//       <span />
//       {children}
//     </span>
//   )
// }

// // Section heading
// export function SectionIntro({
//   eyebrow,
//   title,
//   description,
//   center = false,
// }) {
//   return (
//     <div className={'section-intro ' + (center ? 'centered' : '')}>
//       {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}

//       <h2>{title}</h2>

//       {description && <p>{description}</p>}
//     </div>
//   )
// }

// // Service card
// export function ServiceCard({ service, index = 0 }) {
//   const Icon = service.icon

//   return (
//     <Reveal
//       delay={(index % 4) * 0.045}
//       className="service-card"
//     >
//       <Link
//         to={'/services/' + service.slug}
//         className="service-link"
//       >
//         <div className="service-top">
//           <span className="icon-tile">
//             <Icon size={25} strokeWidth={1.8} />
//           </span>

//           <ArrowUpRight
//             className="service-arrow"
//             size={20}
//           />
//         </div>

//         <h3>{service.title}</h3>

//         <p>{service.summary}</p>

//         <span className="text-link">
//           Learn more
//           <ArrowRight size={15} />
//         </span>
//       </Link>
//     </Reveal>
//   )
// }

// // Inner page banner
// export function PageBanner({
//   label,
//   title,
//   description,
// }) {
//   return (
//     <section className="page-banner">
//       <div className="container">
//         <Link to="/" className="breadcrumb">
//           Home
//         </Link>

//         <span className="breadcrumb-separator"> / </span>

//         <span className="breadcrumb">{label}</span>

//         <h1>{title}</h1>

//         <p>{description}</p>
//       </div>
//     </section>
//   )
// }

// // Reusable image component
// export function Photo({
//   name,
//   alt,
//   className = '',
//   ...props
// }) {
//   const ids = {
//     hero: '4308011',
//     advisor: '8068759',
//     about: '8069749',
//   }

//   const remote =
//     'https://images.pexels.com/photos/' +
//     ids[name] +
//     '/pexels-photo-' +
//     ids[name] +
//     '.jpeg?auto=compress&cs=tinysrgb&w=1500'

//   return (
//     <img
//       className={className}
//       src={import.meta.env.BASE_URL + 'images/' + name + '.jpg'}
//       alt={alt}
//       onError={(e) => {
//         if (e.currentTarget.dataset.fallback !== 'true') {
//           e.currentTarget.dataset.fallback = 'true'
//           e.currentTarget.src = remote
//         } else {
//           e.currentTarget.classList.add('image-unavailable')
//         }
//       }}
//       {...props}
//     />
//   )
// }

import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

// Brand logo
export function Brand({ light = false }) {
  return (
    <Link
      to="/"
      className={`brand ${light ? 'brand-light' : ''}`}
      aria-label="Fingrow Financial Solutions home"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        flexShrink: 0,
        textDecoration: 'none',
        height: '48px',
        overflow: 'hidden',
      }}
    >
      <img
        src="/images/logo.jpeg"
        alt="Fingrow Financial Solutions"
        className="brand-logo"
        style={{
          display: 'block',
          width: 'auto',
          height: '48px',
          maxWidth: '140px',
          maxHeight: '48px',
          objectFit: 'contain',
          objectPosition: 'left center',
          background: 'transparent',
        }}
        onError={(e) => {
          if (e.currentTarget.dataset.fallback !== 'true') {
            e.currentTarget.dataset.fallback = 'true'
            e.currentTarget.src = '/images/logo.png'
          }
        }}
      />
    </Link>
  )
}

// Reusable button
export function Button({
  to,
  children,
  secondary = false,
  light = false,
  className = '',
  ...props
}) {
  const cls =
    'btn ' +
    (secondary
      ? 'btn-secondary '
      : light
        ? 'btn-light '
        : 'btn-primary ') +
    className

  return to ? (
    <Link className={cls} to={to} {...props}>
      {children}
    </Link>
  ) : (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}

// Scroll reveal animation
export function Reveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.48,
        delay,
        ease: [0.22, 0.61, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

// Section eyebrow
export function Eyebrow({ children }) {
  return (
    <span className="eyebrow">
      <span />
      {children}
    </span>
  )
}

// Section heading
export function SectionIntro({
  eyebrow,
  title,
  description,
  center = false,
}) {
  return (
    <div className={'section-intro ' + (center ? 'centered' : '')}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}

      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </div>
  )
}

// Service card
// All homepage service cards open the main Services page
export function ServiceCard({ service, index = 0 }) {
  const Icon = service.icon

  return (
    <Reveal
      delay={(index % 4) * 0.045}
      className="service-card"
    >
      <Link
        to="/services"
        className="service-link"
      >
        <div className="service-top">
          <span className="icon-tile">
            <Icon size={25} strokeWidth={1.8} />
          </span>

          <ArrowUpRight
            className="service-arrow"
            size={20}
          />
        </div>

        <h3>{service.title}</h3>

        <p>{service.summary}</p>

        <span className="text-link">
          Learn more
          <ArrowRight size={15} />
        </span>
      </Link>
    </Reveal>
  )
}

// Inner page banner
export function PageBanner({
  label,
  title,
  description,
}) {
  return (
    <section className="page-banner">
      <div className="container">
        <Link to="/" className="breadcrumb">
          Home
        </Link>

        <span className="breadcrumb-separator"> / </span>

        <span className="breadcrumb">{label}</span>

        <h1>{title}</h1>

        <p>{description}</p>
      </div>
    </section>
  )
}

// Reusable image component
export function Photo({
  name,
  alt,
  className = '',
  ...props
}) {
  const ids = {
    hero: '4308011',
    advisor: '8068759',
    about: '8069749',
  }

  const remote =
    'https://images.pexels.com/photos/' +
    ids[name] +
    '/pexels-photo-' +
    ids[name] +
    '.jpeg?auto=compress&cs=tinysrgb&w=1500'

  return (
    <img
      className={className}
      src={import.meta.env.BASE_URL + 'images/' + name + '.jpg'}
      alt={alt}
      onError={(e) => {
        if (e.currentTarget.dataset.fallback !== 'true') {
          e.currentTarget.dataset.fallback = 'true'
          e.currentTarget.src = remote
        } else {
          e.currentTarget.classList.add('image-unavailable')
        }
      }}
      {...props}
    />
  )
}
