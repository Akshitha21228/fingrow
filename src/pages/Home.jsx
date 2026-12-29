
// import {
//   ArrowDownRight,
//   ArrowRight,
//   CheckCircle2,
//   ShieldCheck,
// } from 'lucide-react'

// import { Button, Eyebrow, Photo, Reveal } from '../components/UI'

// import {
//   ServicesSection,
//   WhySection,
//   ProcessSection,
//   AboutSection,
//   FAQSection,
//   FinalCTA,
// } from '../components/Sections'

// import './Home.css'

// const financialSolutions = [
//   'Personal Loan',
//   'Business Loan',
//   'Vehicle Loan',
//   'Home Loan',
//   'Education Loan',
//   'Gold Loan',
//   'Loan Against Property',
//   'Working Capital',
// ]

// export default function Home() {
//   return (
//     <>
//       {/* ================= HERO SECTION ================= */}

//       <section className="home-hero">

//         {/* Background Image */}

//         <div className="home-hero-background">
//           <Photo
//             name="hero"
//             alt="Indian couple discussing their financial plans"
//           />
//         </div>

//         {/* Navy Overlay */}

//         <div className="home-hero-overlay" />

//         {/* Hero Content */}

//         <div className="container home-hero-content">

//           <Reveal className="home-hero-copy">

//             <Eyebrow>
//               SMART FINANCIAL SOLUTIONS
//             </Eyebrow>

//             {/* Fixed Heading */}

//             <h1>
//               Find the perfect Financial Solutions for Your
//             </h1>

//             {/* Automatically Rotating Loan Names */}

//             <div
//               className="rotating-text-window"
//               aria-label="Available financial solutions"
//             >
//               <div className="rotating-text-list">

//                 {[
//                   ...financialSolutions,
//                   financialSolutions[0],
//                 ].map((service, index) => (

//                   <div
//                     className="rotating-text-item"
//                     key={`${service}-${index}`}
//                     aria-hidden={
//                       index === financialSolutions.length
//                     }
//                   >
//                     {service}
//                   </div>

//                 ))}

//               </div>
//             </div>

//             {/* Description */}

//             <p className="home-hero-description">
//               From personal goals to business ambitions,
//               Fingrow Financial Solutions helps you explore
//               financing options with clarity, confidence
//               and dedicated guidance.
//             </p>

//             {/* Buttons */}

//             <div className="home-hero-actions">

//               <Button to="/services">
//                 Explore Loan Options
//                 <ArrowRight size={19} />
//               </Button>

//               <Button to="/contact" secondary>
//                 Talk to an Expert
//                 <ArrowDownRight size={18} />
//               </Button>

//             </div>

//             {/* Trust Indicators */}

//             <div className="home-hero-trust">

//               <span>
//                 <CheckCircle2 size={17} />
//                 Personalised Guidance
//               </span>

//               <span>
//                 <ShieldCheck size={17} />
//                 Simple Process
//               </span>

//               <span>
//                 <CheckCircle2 size={17} />
//                 Transparent Communication
//               </span>

//             </div>

//           </Reveal>

//         </div>

//         {/* Bottom Hero Text */}

//         <div className="home-hero-bottom">

//           <span>
//             YOUR GOALS. OUR GUIDANCE.
//           </span>

//           <span>
//             EXPLORE FINANCIAL POSSIBILITIES
//             <ArrowRight size={15} />
//           </span>

//         </div>

//       </section>

//       {/* ================= OTHER SECTIONS ================= */}

//       <ServicesSection />

//       <WhySection />

//       <ProcessSection />

//       <AboutSection />

//       <FAQSection />

//       <FinalCTA />

//     </>
//   )
// }

// import {
//   ArrowDownRight,
//   ArrowRight,
//   CheckCircle2,
//   ShieldCheck,
//   Layers3,
//   FileCheck2,
//   Headset,
// } from 'lucide-react'

// import {
//   Button,
//   Eyebrow,
//   Reveal,
// } from '../components/UI'

// import {
//   ServicesSection,
//   WhySection,
//   ProcessSection,
//   AboutSection,
//   FAQSection,
//   FinalCTA,
// } from '../components/Sections'

// import './Home.css'

// const financialSolutions = [
//   'Personal Loan',
//   'Business Loan',
//   'Vehicle Loan',
//   'Home Loan',
//   'Education Loan',
//   'Gold Loan',
//   'Loan Against Property',
//   'Working Capital',
// ]

// export default function Home() {

//   const [solutionIndex, setSolutionIndex] = useState(0)
//   const [typedText, setTypedText] = useState('')
//   const [isDeleting, setIsDeleting] = useState(false)

//   // Typewriter animation

//   useEffect(() => {

//     const currentSolution = financialSolutions[solutionIndex]

//     let typingSpeed = isDeleting ? 45 : 100

//     if (!isDeleting && typedText === currentSolution) {
//       typingSpeed = 1600
//     }

//     if (isDeleting && typedText === '') {
//       setIsDeleting(false)

//       setSolutionIndex((prev) =>
//         (prev + 1) % financialSolutions.length
//       )

//       return
//     }

//     const timer = setTimeout(() => {

//       if (!isDeleting) {

//         setTypedText(
//           currentSolution.substring(0, typedText.length + 1)
//         )

//       } else {

//         setTypedText(
//           currentSolution.substring(0, typedText.length - 1)
//         )

//       }

//       if (!isDeleting && typedText === currentSolution) {
//         setIsDeleting(true)
//       }

//     }, typingSpeed)

//     return () => clearTimeout(timer)

//   }, [typedText, isDeleting, solutionIndex])

//   return (
//     <>

//       {/* ================= HERO SECTION ================= */}

//       <section className="home-hero">

//         {/* Full Background Image */}

//         <div className="home-hero-background">
// {/* 
//           <img
//             src="/hero.png"
//             alt="Indian couple planning their financial future"
//             fetchPriority="high"
//           /> */}
//           <img
//   src="/images/hero.png"
//   alt="Indian couple planning their financial future"
//   fetchPriority="high"
// />

//         </div>

//         {/* Navy Overlay */}

//         <div className="home-hero-overlay" />

//         {/* Hero Content */}

//         <div className="container home-hero-content">

//           <Reveal className="home-hero-copy">

//             <Eyebrow>
//               SMART FINANCIAL SOLUTIONS
//             </Eyebrow>

//             {/* Fixed Heading */}

//             <h1>
//               Find the perfect Financial Solutions for Your
//             </h1>

//             {/* Typewriter Financial Services */}

//             <div
//               className="typing-text-wrapper"
//               aria-label={`Financial solution: ${financialSolutions[solutionIndex]}`}
//             >

//               <span className="typing-text">
//                 {typedText}
//               </span>

//               <span className="typing-cursor" aria-hidden="true">
//                 |
//               </span>

//             </div>

//             {/* Description */}

//             <p className="home-hero-description">
//               From personal goals to business ambitions,
//               Fingrow Financial Solutions helps you explore
//               financing options with clarity, confidence
//               and dedicated guidance.
//             </p>

//             {/* Hero Buttons */}

//             <div className="home-hero-actions">

//               <Button to="/services">
//                 Explore Loan Options
//                 <ArrowRight size={19} />
//               </Button>

//               <Button to="/contact" secondary>
//                 Talk to an Expert
//                 <ArrowDownRight size={18} />
//               </Button>

//             </div>

//             {/* Trust Indicators */}

//             <div className="home-hero-trust">

//               <span>
//                 <CheckCircle2 size={17} />
//                 Personalised Guidance
//               </span>

//               <span>
//                 <ShieldCheck size={17} />
//                 Simple Process
//               </span>

//               <span>
//                 <CheckCircle2 size={17} />
//                 Transparent Communication
//               </span>

//             </div>

//           </Reveal>

//         </div>

//         {/* Bottom Hero Text */}

//         <div className="home-hero-bottom">

//           <span>
//             YOUR GOALS. OUR GUIDANCE.
//           </span>

//           <span>
//             EXPLORE FINANCIAL POSSIBILITIES
//             <ArrowRight size={15} />
//           </span>

//         </div>

//       </section>



// {/* ================= FINANCIAL INTRO SECTION ================= */}

// <section className="financial-intro">

//   <div className="container financial-intro-grid">

//     {/* LEFT CONTENT */}

//     <Reveal className="financial-intro-content">

//       <Eyebrow>
//         YOUR FINANCIAL JOURNEY, SIMPLIFIED
//       </Eyebrow>

//       <h2>
//         Your Financial Needs.
//         <span> Our Commitment.</span>
//         The Right Solutions.
//       </h2>

//       <p className="financial-intro-description">
//         At Fingrow Financial Solutions, we believe finding
//         the right financial support should be a straightforward
//         experience. We help individuals and businesses explore
//         financing options suited to their goals, requirements
//         and financial circumstances.
//       </p>

//       {/* BENEFITS */}

//       <div className="financial-intro-features">

//         <div className="intro-feature">

//           <div className="intro-feature-icon">
//             <Layers3 size={23} />
//           </div>

//           <div>
//             <h3>Multiple Financial Options</h3>

//             <p>
//               Explore personal, business, home, education
//               and vehicle financing options in one place.
//             </p>
//           </div>

//         </div>

//         <div className="intro-feature">

//           <div className="intro-feature-icon">
//             <FileCheck2 size={23} />
//           </div>

//           <div>
//             <h3>A Simpler Application Journey</h3>

//             <p>
//               Get guidance through the enquiry and
//               application process with clear communication
//               at every step.
//             </p>
//           </div>

//         </div>

//         <div className="intro-feature">

//           <div className="intro-feature-icon">
//             <Headset size={23} />
//           </div>

//           <div>
//             <h3>Dedicated Assistance</h3>

//             <p>
//               Receive support to understand available
//               options and the next steps involved.
//             </p>
//           </div>

//         </div>

//       </div>

//       <div className="financial-intro-link">
//         <Button to="/about">
//           Discover Fingrow
//           <ArrowRight size={18} />
//         </Button>
//       </div>

//     </Reveal>

//     {/* RIGHT IMAGE */}

//     <Reveal className="financial-intro-visual" delay={0.15}>

//       <div className="financial-intro-image">

//         <img
//           src="/images/hero.png"
//           alt="Indian customers exploring financial options together"
//           loading="lazy"
//         />

//         <div className="financial-image-overlay" />

//         <div className="financial-image-caption">
//           <span className="image-caption-icon">
//             <ShieldCheck size={22} />
//           </span>

//           <div>
//             <strong>Guidance You Can Trust</strong>
//             <p>Supporting your financial journey.</p>
//           </div>
//         </div>

//       </div>

//       <div className="financial-image-decoration" />

//     </Reveal>

//   </div>

// </section>

//       {/* ================= OTHER SECTIONS ================= */}

//       <ServicesSection />

//       <WhySection />

//       <ProcessSection />

//       <AboutSection />

//       <FAQSection />

//       <FinalCTA />

//     </>
//   )
// }

// import { useEffect, useState } from 'react'

// import {
//   ArrowDownRight,
//   ArrowRight,
//   CheckCircle2,
//   ShieldCheck,
//   Layers3,
//   FileCheck2,
//   Headset,
// } from 'lucide-react'

// import {
//   Button,
//   Eyebrow,
//   Reveal,
// } from '../components/UI'

// import {
//   ServicesSection,
//   WhySection,
//   ProcessSection,
//   AboutSection,
//   FAQSection,
//   FinalCTA,
// } from '../components/Sections'

// import './Home.css'

// const financialSolutions = [
//   'Personal Loan',
//   'Business Loan',
//   'Vehicle Loan',
//   'Home Loan',
//   'Education Loan',
//   'Gold Loan',
//   'Loan Against Property',
//   'Working Capital',
// ]

// export default function Home() {
//   const [solutionIndex, setSolutionIndex] = useState(0)
//   const [typedText, setTypedText] = useState('')
//   const [isDeleting, setIsDeleting] = useState(false)

//   // Typewriter animation
//   useEffect(() => {
//     const currentSolution = financialSolutions[solutionIndex]

//     let typingSpeed = isDeleting ? 45 : 100

//     if (!isDeleting && typedText === currentSolution) {
//       typingSpeed = 1600
//     }

//     if (isDeleting && typedText === '') {
//       setIsDeleting(false)
//       setSolutionIndex(
//         (prev) => (prev + 1) % financialSolutions.length
//       )
//       return
//     }

//     const timer = setTimeout(() => {
//       if (!isDeleting) {
//         setTypedText(
//           currentSolution.substring(0, typedText.length + 1)
//         )
//       } else {
//         setTypedText(
//           currentSolution.substring(0, typedText.length - 1)
//         )
//       }

//       if (!isDeleting && typedText === currentSolution) {
//         setIsDeleting(true)
//       }
//     }, typingSpeed)

//     return () => clearTimeout(timer)
//   }, [typedText, isDeleting, solutionIndex])

//   return (
//     <>
//       {/* ================= HERO SECTION ================= */}

//       <section className="home-hero">
//         {/* Background Image */}
//         <div className="home-hero-background">
//           <img
//             src="/images/hero.png"
//             alt="Indian couple planning their financial future"
//             fetchPriority="high"
//           />
//         </div>

//         {/* Navy Overlay */}
//         <div className="home-hero-overlay" />

//         {/* Hero Content */}
//         <div className="container home-hero-content">
//           <Reveal className="home-hero-copy">
//             <Eyebrow>
//               SMART FINANCIAL SOLUTIONS
//             </Eyebrow>

//             <h1>
//               Find the perfect Financial Solutions for Your
//             </h1>

//             {/* Typewriter Financial Services */}
//             <div
//               className="typing-text-wrapper"
//               aria-label={`Financial solution: ${financialSolutions[solutionIndex]}`}
//             >
//               <span className="typing-text">
//                 {typedText}
//               </span>

//               <span className="typing-cursor" aria-hidden="true">
//                 |
//               </span>
//             </div>

//             <p className="home-hero-description">
//               From personal goals to business ambitions,
//               Fingrow Financial Solutions helps you explore
//               financing options with clarity, confidence
//               and dedicated guidance.
//             </p>

//             {/* Hero Buttons */}
//             <div className="home-hero-actions">
//               <Button to="/services">
//                 Explore Loan Options
//                 <ArrowRight size={19} />
//               </Button>

//               <Button to="/contact" secondary>
//                 Talk to an Expert
//                 <ArrowDownRight size={18} />
//               </Button>
//             </div>

//             {/* Trust Indicators */}
//             <div className="home-hero-trust">
//               <span>
//                 <CheckCircle2 size={17} />
//                 Personalised Guidance
//               </span>

//               <span>
//                 <ShieldCheck size={17} />
//                 Simple Process
//               </span>

//               <span>
//                 <CheckCircle2 size={17} />
//                 Transparent Communication
//               </span>
//             </div>
//           </Reveal>
//         </div>

//         {/* Bottom Hero Text */}
//         <div className="home-hero-bottom">
//           <span>
//             YOUR GOALS. OUR GUIDANCE.
//           </span>

//           <span>
//             EXPLORE FINANCIAL POSSIBILITIES
//             <ArrowRight size={15} />
//           </span>
//         </div>
//       </section>

//       {/* ================= FINANCIAL INTRO SECTION ================= */}

//       <section className="financial-intro">
//         <div className="container financial-intro-grid">
//           {/* LEFT CONTENT */}
//           <Reveal className="financial-intro-content">
//             <Eyebrow>
//               YOUR FINANCIAL JOURNEY, SIMPLIFIED
//             </Eyebrow>

//             <h2>
//               Your Financial Needs.
//               <span> Our Commitment.</span>
//               The Right Solutions.
//             </h2>

//             <p className="financial-intro-description">
//               At Fingrow Financial Solutions, we believe finding
//               the right financial support should be a straightforward
//               experience. We help individuals and businesses explore
//               financing options suited to their goals, requirements
//               and financial circumstances.
//             </p>

//             {/* BENEFITS */}
//             <div className="financial-intro-features">
//               <div className="intro-feature">
//                 <div className="intro-feature-icon">
//                   <Layers3 size={23} />
//                 </div>

//                 <div>
//                   <h3>Multiple Financial Options</h3>
//                   <p>
//                     Explore personal, business, home, education
//                     and vehicle financing options in one place.
//                   </p>
//                 </div>
//               </div>

//               <div className="intro-feature">
//                 <div className="intro-feature-icon">
//                   <FileCheck2 size={23} />
//                 </div>

//                 <div>
//                   <h3>A Simpler Application Journey</h3>
//                   <p>
//                     Get guidance through the enquiry and
//                     application process with clear communication
//                     at every step.
//                   </p>
//                 </div>
//               </div>

//               <div className="intro-feature">
//                 <div className="intro-feature-icon">
//                   <Headset size={23} />
//                 </div>

//                 <div>
//                   <h3>Dedicated Assistance</h3>
//                   <p>
//                     Receive support to understand available
//                     options and the next steps involved.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="financial-intro-link">
//               <Button to="/about">
//                 Discover Fingrow
//                 <ArrowRight size={18} />
//               </Button>
//             </div>
//           </Reveal>

//           {/* RIGHT IMAGE */}
//           <Reveal
//             className="financial-intro-visual"
//             delay={0.15}
//           >
//             <div className="financial-intro-image">
//               <img
//                 src="/images/handshake.png"
//                 alt="Customers exploring financial options"
//                 loading="lazy"
//               />

//               <div className="financial-image-overlay" />

//               <div className="financial-image-caption">
//                 <span className="image-caption-icon">
//                   <ShieldCheck size={22} />
//                 </span>

//                 <div>
//                   <strong>Guidance You Can Trust</strong>
//                   <p>
//                     Supporting your financial journey.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="financial-image-decoration" />
//           </Reveal>
//         </div>
//       </section>


// {/* ================= FINGROW STATISTICS BANNER ================= */}

// <section className="stats-banner">
//   <div className="container stats-banner-container">

//     <div className="stats-heading">
//       <span>OUR GROWING REACH</span>
//       <h2>Numbers That Reflect Our Journey</h2>
//     </div>

//     <div className="stats-grid">

//       <div className="stat-item">
//         <h3>28</h3>
//         <p>Total States</p>
//       </div>

//       <div className="stat-item">
//         <h3>14</h3>
//         <p>Number of Products</p>
//       </div>

//       <div className="stat-item">
//         <h3>130+</h3>
//         <p>Lending Partners</p>
//       </div>

//       <div className="stat-item">
//         <h3>100+</h3>
//         <p>Team Members</p>
//       </div>

//       <div className="stat-item">
//         <h3>125 Cr</h3>
//         <p>Business Value / Yr</p>
//       </div>

//     </div>
//   </div>
// </section>

//       {/* ================= OTHER HOMEPAGE SECTIONS ================= */}

//       <ServicesSection />

//       {/* <WhySection /> */}

//       <ProcessSection />

//       <AboutSection />

//       <FAQSection />

//       <FinalCTA />
//     </>
//   )
// }

import { useEffect, useState } from 'react'

import {
  ArrowDownRight,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Layers3,
  FileCheck2,
  Headset,
  Handshake,
  Boxes,
  BadgeCheck,
  LockKeyhole,
  TrendingUp,
  Wallet,
} from 'lucide-react'

import {
  Button,
  Eyebrow,
  Reveal,
} from '../components/UI'

import {
  ServicesSection,
  ProcessSection,
  AboutSection,
  FAQSection,
  FinalCTA,
} from '../components/Sections'

import './Home.css'

const financialSolutions = [
  'Personal Loan',
  'Business Loan',
  'Vehicle Loan',
  'Home Loan',
  'Education Loan',
  'Gold Loan',
  'Loan Against Property',
  'Working Capital',
]

const associateBenefits = [
  {
    icon: Handshake,
    title: 'Easy Onboarding',
  },
  {
    icon: Boxes,
    title: 'Multiple Products',
  },
  {
    icon: BadgeCheck,
    title: 'Streamlined Approvals',
  },
  {
    icon: LockKeyhole,
    title: 'Secure Data Handling',
  },
  {
    icon: TrendingUp,
    title: 'Business Growth',
  },
  {
    icon: Wallet,
    title: 'Payment Support',
  },
]

export default function Home() {
  const [solutionIndex, setSolutionIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  // Typewriter animation
  useEffect(() => {
    const currentSolution = financialSolutions[solutionIndex]

    let typingSpeed = isDeleting ? 45 : 100

    if (!isDeleting && typedText === currentSolution) {
      typingSpeed = 1600
    }

    if (isDeleting && typedText === '') {
      setIsDeleting(false)
      setSolutionIndex(
        (prev) => (prev + 1) % financialSolutions.length
      )
      return
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setTypedText(
          currentSolution.substring(0, typedText.length + 1)
        )
      } else {
        setTypedText(
          currentSolution.substring(0, typedText.length - 1)
        )
      }

      if (!isDeleting && typedText === currentSolution) {
        setIsDeleting(true)
      }
    }, typingSpeed)

    return () => clearTimeout(timer)
  }, [typedText, isDeleting, solutionIndex])

  return (
    <>
      {/* ================= HERO SECTION ================= */}

      <section className="home-hero">
        <div className="home-hero-background">
          <img
            src="/images/hero.png"
            alt="Indian couple planning their financial future"
            fetchPriority="high"
          />
        </div>

        <div className="home-hero-overlay" />

        <div className="container home-hero-content">
          <Reveal className="home-hero-copy">
            <Eyebrow>
              SMART FINANCIAL SOLUTIONS
            </Eyebrow>

            <h1>
              Find the perfect Financial Solutions for Your
            </h1>

            <div
              className="typing-text-wrapper"
              aria-label={`Financial solution: ${financialSolutions[solutionIndex]}`}
            >
              <span className="typing-text">
                {typedText}
              </span>

              <span
                className="typing-cursor"
                aria-hidden="true"
              >
                |
              </span>
            </div>

            <p className="home-hero-description">
              From personal goals to business ambitions,
              Fingrow Financial Solutions helps you explore
              financing options with clarity, confidence
              and dedicated guidance.
            </p>

            <div className="home-hero-actions">
              <Button to="/services">
                Explore Loan Options
                <ArrowRight size={19} />
              </Button>

              <Button to="/contact" secondary>
                Talk to an Expert
                <ArrowDownRight size={18} />
              </Button>
            </div>

            <div className="home-hero-trust">
              <span>
                <CheckCircle2 size={17} />
                Personalised Guidance
              </span>

              <span>
                <ShieldCheck size={17} />
                Simple Process
              </span>

              <span>
                <CheckCircle2 size={17} />
                Transparent Communication
              </span>
            </div>
          </Reveal>
        </div>

        <div className="home-hero-bottom">
          <span>
            YOUR GOALS. OUR GUIDANCE.
          </span>

          <span>
            EXPLORE FINANCIAL POSSIBILITIES
            <ArrowRight size={15} />
          </span>
        </div>
      </section>

      {/* ================= FINANCIAL INTRO SECTION ================= */}

      <section className="financial-intro">
        <div className="container financial-intro-grid">

          <Reveal className="financial-intro-content">
            <Eyebrow>
              YOUR FINANCIAL JOURNEY, SIMPLIFIED
            </Eyebrow>

            <h2>
              Your Financial Needs.
              <span> Our Commitment.</span>
              The Right Solutions.
            </h2>

            <p className="financial-intro-description">
              At Fingrow Financial Solutions, we believe finding
              the right financial support should be a straightforward
              experience. We help individuals and businesses explore
              financing options suited to their goals, requirements
              and financial circumstances.
            </p>

            <div className="financial-intro-features">

              <div className="intro-feature">
                <div className="intro-feature-icon">
                  <Layers3 size={23} />
                </div>

                <div>
                  <h3>Multiple Financial Options</h3>
                  <p>
                    Explore personal, business, home, education
                    and vehicle financing options in one place.
                  </p>
                </div>
              </div>

              <div className="intro-feature">
                <div className="intro-feature-icon">
                  <FileCheck2 size={23} />
                </div>

                <div>
                  <h3>A Simpler Application Journey</h3>
                  <p>
                    Get guidance through the enquiry and
                    application process with clear communication
                    at every step.
                  </p>
                </div>
              </div>

              <div className="intro-feature">
                <div className="intro-feature-icon">
                  <Headset size={23} />
                </div>

                <div>
                  <h3>Dedicated Assistance</h3>
                  <p>
                    Receive support to understand available
                    options and the next steps involved.
                  </p>
                </div>
              </div>

            </div>

            <div className="financial-intro-link">
              <Button to="/about">
                Discover Fingrow
                <ArrowRight size={18} />
              </Button>
            </div>
          </Reveal>

          {/* RIGHT IMAGE */}
          <Reveal
            className="financial-intro-visual"
            delay={0.15}
          >
            <div className="financial-intro-image">
              <img
                src="/images/handshake.png"
                alt="Business partnership handshake"
                loading="lazy"
              />

              <div className="financial-image-overlay" />

              <div className="financial-image-caption">
                <span className="image-caption-icon">
                  <ShieldCheck size={22} />
                </span>

                <div>
                  <strong>Guidance You Can Trust</strong>
                  <p>Supporting your financial journey.</p>
                </div>
              </div>
            </div>

            <div className="financial-image-decoration" />
          </Reveal>
        </div>
      </section>

      {/* ================= STATISTICS BANNER ================= */}

      <section className="stats-banner">
        <div className="container stats-banner-container">

          <div className="stats-heading">
            <span>OUR GROWING REACH</span>
            <h2>Numbers That Reflect Our Journey</h2>
          </div>

          <div className="stats-grid">

            <div className="stat-item">
              <h3>28</h3>
              <p>Total States</p>
            </div>

            <div className="stat-item">
              <h3>14</h3>
              <p>Number of Products</p>
            </div>

            <div className="stat-item">
              <h3>130+</h3>
              <p>Lending Partners</p>
            </div>

            <div className="stat-item">
              <h3>100+</h3>
              <p>Team Members</p>
            </div>

            <div className="stat-item">
              <h3>125 Cr</h3>
              <p>Business Value / Yr</p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}

      <ServicesSection />

      {/* ================= BUSINESS ASSOCIATES MARQUEE ================= */}

      <section className="associates-section">
        <div className="container associates-container">

          <div className="associates-heading">
            <Eyebrow>
              GROW TOGETHER WITH FINGROW
            </Eyebrow>

            <h2>
              Building Stronger
              <span> Business Partnerships.</span>
            </h2>

            <p>
              Discover opportunities to grow your business
              with a financial solutions partner. We provide
              guidance and support to help you move
              forward with confidence.
            </p>
          </div>

        </div>

        {/* Infinite right-to-left marquee */}
        <div className="associates-marquee">
          <div className="associates-track">

            {[0, 1].map((group) => (
              <div
                className="associates-group"
                key={group}
                aria-hidden={group === 1}
              >
                {associateBenefits.map((benefit) => {
                  const Icon = benefit.icon

                  return (
                    <div
                      className="associate-card"
                      key={benefit.title}
                    >
                      <div className="associate-icon">
                        <Icon
                          size={29}
                          strokeWidth={1.7}
                        />
                      </div>

                      <h3>{benefit.title}</h3>
                    </div>
                  )
                })}
              </div>
            ))}

          </div>
        </div>

        <div className="associates-footer">
          <Button to="/contact">
            Become a Business Associate
            <ArrowRight size={18} />
          </Button>
        </div>
      </section>

      {/* ================= REMAINING SECTIONS ================= */}

      <ProcessSection />

      {/* <AboutSection /> */}

      <FAQSection />

      <FinalCTA />
    </>
  )
}
