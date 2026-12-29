// import {ArrowRight,Compass,HeartHandshake,ShieldCheck} from 'lucide-react'
// import {Button,PageBanner,Photo,Reveal,SectionIntro} from '../components/UI'
// import {WhySection,ProcessSection,FinalCTA} from '../components/Sections'
// const values=[{Icon:Compass,title:'Clarity',body:'Make information easier to understand before making a financial decision.'},{Icon:HeartHandshake,title:'Customer focus',body:'Start with individual and business goals, not a one-size-fits-all approach.'},{Icon:ShieldCheck,title:'Transparency',body:'Communicate the process and applicable terms without promising outcomes.'}]
// export default function About(){return <><PageBanner label="About Us" title="Moving forward, together." description="A customer-focused approach to exploring financial solutions with clarity and confidence."/><section className="section"><div className="container split-layout"><Reveal className="about-visual"><Photo name="about" alt="Professionals reviewing financing documents with a customer"/></Reveal><Reveal><SectionIntro eyebrow="WHO WE ARE" title="Financial guidance built around your goals."/><p className="body-copy">Fingrow Financial Solutions aims to help individuals and businesses explore suitable financing opportunities and understand how the application process works.</p><p className="body-copy">Our approach is to make conversations about finance simpler, clarify available options and encourage informed decisions at every stage.</p><Button to="/services">Explore our services <ArrowRight size={17}/></Button></Reveal></div></section><section className="section surface"><div className="container"><SectionIntro eyebrow="OUR APPROACH" title="What matters to us." center/><div className="values-grid">{values.map(({Icon,title,body},i)=><Reveal delay={i*.05} className="value-card" key={title}><span className="icon-tile"><Icon size={28}/></span><h3>{title}</h3><p>{body}</p></Reveal>)}</div></div></section><WhySection/><ProcessSection/><FinalCTA/></>}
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

const aboutNavigation = [
  { title: 'Who We Are', id: 'who-we-are' },
  { title: 'Founder', id: 'founder' },
  { title: 'Our Vision', id: 'vision' },
  { title: 'Our Mission', id: 'mission' },
]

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

      {/* ================= SECTION NAVIGATION ================= */}
{/* 
      <nav className="about-navigation">
        <div className="container about-nav-links">
          {aboutNavigation.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.title}
            </a>
          ))}
        </div>
      </nav> */}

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
              Fingrow Financial Solutions helps individuals
              and businesses explore financial opportunities
              with clarity and confidence.
            </p>

            <p>
              From personal requirements to business
              expansion, our focus is to simplify the financial
              journey through dedicated guidance and
              transparent communication.
            </p>

            <Button to="/services">
              Explore Our Services
              <ArrowRight size={18} />
            </Button>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="about-image">
              <img
                src="/images/about.jpg"
                alt="Business professionals discussing financial solutions"
                loading="lazy"
              />
            </div>
          </Reveal>

        </div>
      </section>

      {/* ================= FOUNDER ================= */}

      <section className="about-founder section-padding" id="founder">
        <div className="container about-two-column">

          <Reveal>
            <div className="founder-image">
              <img
                src="/images/founder.jpg"
                alt="Founder of Fingrow Financial Solutions"
                loading="lazy"
              />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <Eyebrow>MEET OUR FOUNDER</Eyebrow>

            <h2>
              A Vision for Meaningful
              <span> Financial Growth.</span>
            </h2>

            <h3 className="founder-name">
              G JAYACHANDRA
            </h3>

            <p className="founder-designation">
             Managing director and CEO<br></br>
             7 years experience
            </p>

            <p>
              Our journey is driven by the belief that the
              right financial guidance can help people and
              businesses move towards their goals with
              greater confidence.
            </p>

            <p>
              At Fingrow, we aim to build lasting
              relationships through trust, dedication
              and a customer-focused approach.
            </p>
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