

// import {
//   ArrowRight,
//   Target,
//   Eye,
//   ShieldCheck,
//   Users,
//   TrendingUp,
// } from 'lucide-react'

// import { Button, Eyebrow, Reveal } from '../components/UI'

// import './About.css'

// const aboutNavigation = [
//   { title: 'Who We Are', id: 'who-we-are' },
//   { title: 'Founder', id: 'founder' },
//   { title: 'Our Vision', id: 'vision' },
//   { title: 'Our Mission', id: 'mission' },
// ]

// export default function About() {
//   return (
//     <main className="about-page">

//       {/* ================= ABOUT HERO ================= */}

//       <section className="about-hero">
//         <div className="container about-hero-content">
//           <Eyebrow>ABOUT FINGROW</Eyebrow>

//           <h1>
//             Helping You Move
//             <span> Forward, Financially.</span>
//           </h1>

//           <p>
//             We are committed to making financial solutions
//             easier to understand, explore and access for
//             individuals and businesses.
//           </p>
//         </div>
//       </section>

//       {/* ================= SECTION NAVIGATION ================= */}

//       {/*
//       <nav className="about-navigation">
//         <div className="container about-nav-links">
//           {aboutNavigation.map((item) => (
//             <a key={item.id} href={`#${item.id}`}>
//               {item.title}
//             </a>
//           ))}
//         </div>
//       </nav>
//       */}

//       {/* ================= WHO WE ARE ================= */}

//       <section className="about-who section-padding" id="who-we-are">
//         <div className="container about-two-column">

//           <Reveal>
//             <Eyebrow>WHO WE ARE</Eyebrow>

//             <h2>
//               Financial Solutions Built Around
//               <span> Your Goals.</span>
//             </h2>

//             <p>
//               Fingrow Financial Solutions helps individuals and
//               businesses explore financial opportunities with
//               clarity and confidence. We understand that every
//               customer has unique financial goals, and we believe
//               that the right guidance can make all the difference
//               in achieving them.
//             </p>

//             <p>
//               From personal requirements to business expansion,
//               our focus is to simplify the financial journey
//               through dedicated guidance and transparent
//               communication. We work towards making the
//               financing process easier to understand, helping
//               our customers explore suitable options and take
//               their next financial step with confidence.
//             </p>

//             <p>
//               At Fingrow, we believe that financial growth is
//               built on trust, understanding and meaningful
//               relationships. Our customer-first approach ensures
//               that we listen to your requirements, understand
//               your goals and guide you throughout your financial
//               journey.
//             </p>

//             <p>
//               Whether you are planning to purchase a home, grow
//               your business, pursue higher education or manage
//               your personal financial requirements, Fingrow
//               Financial Solutions is committed to helping you
//               move forward with clarity and confidence.
//             </p>

//             <Button to="/services">
//               Explore Our Services
//               <ArrowRight size={18} />
//             </Button>
//           </Reveal>

//           <Reveal delay={0.15}>
//             <div className="about-image">
//               <img
//                 src="/images/about.jpg"
//                 alt="Business professionals discussing financial solutions"
//                 loading="lazy"
//               />
//             </div>
//           </Reveal>

//         </div>
//       </section>

//       {/* ================= FOUNDER ================= */}

//       <section className="about-founder section-padding" id="founder">
//         <div className="container about-two-column">

//           <Reveal>
//             <div className="founder-image">
//               <img
//                 src="/images/founder.jpg"
//                 alt="Founder of Fingrow Financial Solutions"
//                 loading="lazy"
//               />
//             </div>
//           </Reveal>

//           <Reveal delay={0.15}>
//             <Eyebrow>MEET OUR FOUNDER</Eyebrow>

//             <h2>
//               A Vision for Meaningful
//               <span> Financial Growth.</span>
//             </h2>

//             <h3 className="founder-name">
//               G JAYACHANDRA
//             </h3>

//             <p className="founder-designation">
//               Managing director and CEO<br />
//               7 years experience
//             </p>

//             <p>
//               Our journey is driven by the belief that the
//               right financial guidance can help people and
//               businesses move towards their goals with
//               greater confidence.
//             </p>

//             <p>
//               At Fingrow, we aim to build lasting
//               relationships through trust, dedication
//               and a customer-focused approach.
//             </p>
//           </Reveal>

//         </div>
//       </section>

//       {/* ================= VISION & MISSION ================= */}

//       <section className="about-purpose section-padding">
//         <div className="container">

//           <div className="purpose-heading">
//             <Eyebrow>OUR PURPOSE</Eyebrow>

//             <h2>
//               What Drives Us
//               <span> Forward.</span>
//             </h2>
//           </div>

//           <div className="purpose-grid">

//             <Reveal>
//               <div className="purpose-card" id="vision">
//                 <div className="purpose-icon">
//                   <Eye size={32} />
//                 </div>

//                 <h3>Our Vision</h3>

//                 <p>
//                   To make financial opportunities more
//                   accessible and understandable for individuals
//                   and businesses, empowering them to build
//                   a stronger financial future.
//                 </p>
//               </div>
//             </Reveal>

//             <Reveal delay={0.15}>
//               <div className="purpose-card mission-card" id="mission">
//                 <div className="purpose-icon">
//                   <Target size={32} />
//                 </div>

//                 <h3>Our Mission</h3>

//                 <p>
//                   To simplify the financial journey through
//                   transparent communication, personalised
//                   guidance and meaningful partnerships.
//                 </p>
//               </div>
//             </Reveal>

//           </div>

//         </div>
//       </section>

//       {/* ================= OUR VALUES ================= */}

//       <section className="about-values section-padding">
//         <div className="container">

//           <div className="purpose-heading">
//             <Eyebrow>WHAT WE BELIEVE IN</Eyebrow>
//             <h2>Our Core Values.</h2>
//           </div>

//           <div className="values-grid">

//             <div className="value-item">
//               <ShieldCheck size={30} />
//               <h3>Trust & Transparency</h3>
//               <p>Clear communication at every step.</p>
//             </div>

//             <div className="value-item">
//               <Users size={30} />
//               <h3>Customer First</h3>
//               <p>Your goals are at the centre of our approach.</p>
//             </div>

//             <div className="value-item">
//               <TrendingUp size={30} />
//               <h3>Continuous Growth</h3>
//               <p>Creating opportunities to move forward.</p>
//             </div>

//           </div>
//         </div>
//       </section>

//     </main>
//   )
// }

import {
  ArrowRight,
  Target,
  Eye,
  ShieldCheck,
  Users,
  TrendingUp,
} from 'lucide-react'

import { Button, Eyebrow, Reveal } from '../components/UI'

import './About.css'

export default function About() {
  return (
    <main className="about-page">

      {/* ================= ABOUT HERO ================= */}

      <section className="about-hero">
        <div className="container about-hero-content">
          <Eyebrow>ABOUT FINGROW</Eyebrow>

          <h1>
            Helping You Move
            <span> Forward, Financially.</span>
          </h1>

          <p>
            We are committed to making financial solutions
            easier to understand, explore and access for
            individuals and businesses.
          </p>
        </div>
      </section>

      {/* ================= WHO WE ARE ================= */}

      <section className="about-who section-padding" id="who-we-are">
        <div className="container about-two-column">

          <Reveal>
            <Eyebrow>WHO WE ARE</Eyebrow>

            <h2>
              Financial Solutions Built Around
              <span> Your Goals.</span>
            </h2>

            <p>
              Fingrow Financial Solutions helps individuals and businesses explore financial opportunities with clarity and confidence
            </p>

            <p>
             From personal requirements to business expansion, our focus is to simplify the financial journey through dedicated guidance and transparent communication.
            </p>

            {/* <p>
              At Fingrow, we believe that financial growth is
              built on trust, understanding and meaningful
              relationships. Our customer-first approach ensures
              that we listen to your requirements, understand
              your goals and guide you throughout your financial
              journey.
            </p> */}
{/* 
            <p>
              Whether you are planning to purchase a home, grow
              your business, pursue higher education or manage
              your personal financial requirements, Fingrow
              Financial Solutions is committed to helping you
              move forward with clarity and confidence.
            </p> */}

            <Button to="/services">
              Explore Our Services
              <ArrowRight size={18} />
            </Button>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="about-image">
              <img
                src="/images/about.png"
                alt="Business professionals discussing financial solutions"
                loading="lazy"
              />
            </div>
          </Reveal>

        </div>
      </section>

      {/* ================= VISION & MISSION ================= */}

      <section className="about-purpose section-padding">
        <div className="container">

          <div className="purpose-heading">
            <Eyebrow>OUR PURPOSE</Eyebrow>

            <h2>
              What Drives Us
              <span> Forward.</span>
            </h2>
          </div>

          <div className="purpose-grid">

            <Reveal>
              <div className="purpose-card" id="vision">
                <div className="purpose-icon">
                  <Eye size={32} />
                </div>

                <h3>Our Vision</h3>

                <p>
                  To make financial opportunities more
                  accessible and understandable for individuals
                  and businesses, empowering them to build
                  a stronger financial future.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="purpose-card mission-card" id="mission">
                <div className="purpose-icon">
                  <Target size={32} />
                </div>

                <h3>Our Mission</h3>

                <p>
                  To simplify the financial journey through
                  transparent communication, personalised
                  guidance and meaningful partnerships.
                </p>
              </div>
            </Reveal>

          </div>

        </div>
      </section>

      {/* ================= OUR VALUES ================= */}

      <section className="about-values section-padding">
        <div className="container">

          <div className="purpose-heading">
            <Eyebrow>WHAT WE BELIEVE IN</Eyebrow>
            <h2>Our Core Values.</h2>
          </div>

          <div className="values-grid">

            <div className="value-item">
              <ShieldCheck size={30} />
              <h3>Trust & Transparency</h3>
              <p>Clear communication at every step.</p>
            </div>

            <div className="value-item">
              <Users size={30} />
              <h3>Customer First</h3>
              <p>Your goals are at the centre of our approach.</p>
            </div>

            <div className="value-item">
              <TrendingUp size={30} />
              <h3>Continuous Growth</h3>
              <p>Creating opportunities to move forward.</p>
            </div>

          </div>
        </div>
      </section>

    </main>
  )
}
