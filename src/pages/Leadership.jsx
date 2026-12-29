
// import { Link } from 'react-router-dom'
// import { ArrowRight } from 'lucide-react'

// import { Eyebrow, Reveal } from '../components/UI'

// import './About.css'

// export default function Leadership() {
//   return (
//     <>
//       <section className="about-hero">
//         <div className="container">
//           <Reveal>
//             <Eyebrow>OUR LEADERSHIP</Eyebrow>

//             <h1>The Leadership Behind Fingrow</h1>

//             <p>
//               Meet the leadership guiding Fingrow Financial Solutions.
//             </p>
//           </Reveal>
//         </div>
//       </section>

//       <section className="about-founder" id="founder">
//         <div className="container">
//           <Reveal>
//             <Eyebrow>MEET OUR FOUNDER</Eyebrow>

//             <div className="about-two-column">
//               <div className="founder-image">
//                 <img
//                   src="/images/founder.jpg"
//                   alt="G Jayachandra"
//                 />
//               </div>

//               <div className="founder-content">
//                 <h2>G JAYACHANDRA</h2>

//                 <p>Managing Director and CEO</p>

//                 <p>7 years of experience</p>

//                 <Link to="/about" className="text-link">
//                   About Fingrow <ArrowRight size={15} />
//                 </Link>
//               </div>
//             </div>
//           </Reveal>
//         </div>
//       </section>
//     </>
//   )
// }

import { Link } from 'react-router-dom'
import { ArrowRight, BriefcaseBusiness, Award, Target } from 'lucide-react'

import { Eyebrow, Reveal } from '../components/UI'

import './About.css'

export default function Leadership() {
  return (
    <main className="leadership-page">

      {/* LEADERSHIP HERO */}
      <section className="leadership-hero">
        <div className="container leadership-hero-content">
          <Reveal>
            <Eyebrow>OUR LEADERSHIP</Eyebrow>

            <h1>
              Leadership That Moves
              <span> Financial Growth Forward.</span>
            </h1>

            <p>
              Meet the vision and leadership behind Fingrow Financial
              Solutions, built around trust, thoughtful guidance and
              a commitment to helping people move forward financially.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FOUNDER PROFILE */}
      <section className="leadership-profile section-padding">
        <div className="container">

          <Reveal>
            <div className="leadership-section-heading">
              <Eyebrow>MEET OUR FOUNDER</Eyebrow>

              <h2>
                A Vision for Meaningful
                <span> Financial Growth.</span>
              </h2>

              <p>
                Guiding Fingrow with purpose, experience and a
                customer-first approach.
              </p>
            </div>
          </Reveal>

          <div className="leadership-profile-grid">

            {/* FOUNDER IMAGE */}
            <Reveal>
              <div className="leadership-image-wrap">
                <div className="leadership-image-frame">
                  <img
                    src="/images/founder.jpg"
                    alt="G Jayachandra, Founder of Fingrow Financial Solutions"
                    loading="lazy"
                  />
                </div>

                <div className="leadership-image-caption">
                  <span>FOUNDER & LEADERSHIP</span>
                  <strong>Fingrow Financial Solutions</strong>
                </div>
              </div>
            </Reveal>

            {/* FOUNDER DETAILS */}
            <Reveal delay={0.15}>
              <div className="leadership-details">

                <span className="leadership-intro-label">
                  FOUNDER & MANAGING LEADERSHIP
                </span>

                <h3 className="leadership-founder-name">
                  G JAYACHANDRA
                </h3>

                <p className="leadership-designation">
                  Managing Director and CEO
                </p>

                <div className="leadership-credentials">

                  <div className="leadership-credential">
                    <span className="leadership-credential-icon">
                      <BriefcaseBusiness size={21} />
                    </span>

                    <div>
                      <strong>7 Years</strong>
                      <span>Professional Experience</span>
                    </div>
                  </div>

                  <div className="leadership-credential">
                    <span className="leadership-credential-icon">
                      <Award size={21} />
                    </span>

                    <div>
                      <strong>Leadership</strong>
                      <span>Managing Director and CEO</span>
                    </div>
                  </div>

                  <div className="leadership-credential">
                    <span className="leadership-credential-icon">
                      <Target size={21} />
                    </span>

                    <div>
                      <strong>Customer First</strong>
                      <span>Trust-led approach</span>
                    </div>
                  </div>

                </div>

                <div className="leadership-biography">

                  <p>
                    Our journey is driven by the belief that the right
                    financial guidance can help people and businesses
                    move towards their goals with greater confidence.
                    This belief shapes the vision and direction of
                    Fingrow Financial Solutions.
                  </p>

                  <p>
                    With 7 years of professional experience, G Jayachandra
                    brings a leadership approach focused on understanding
                    customer requirements, building meaningful
                    relationships and helping individuals and businesses
                    explore financial opportunities that align with
                    their goals.
                  </p>

                  <p>
                    At Fingrow, the focus is on making the financial
                    journey easier to understand through clear
                    communication, dedicated guidance and a commitment
                    to customer needs. Every financial requirement is
                    different, and taking the time to understand those
                    differences is an important part of the approach.
                  </p>

                  <p>
                    The vision is to build lasting relationships through
                    trust, dedication and a customer-focused mindset,
                    while guiding Fingrow towards becoming a dependable
                    name for individuals and businesses exploring
                    their financial options.
                  </p>

                </div>

                <Link to="/about" className="leadership-about-link">
                  Discover Fingrow
                  <ArrowRight size={17} />
                </Link>

              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* LEADERSHIP PHILOSOPHY */}
      <section className="leadership-philosophy">
        <div className="container">
          <Reveal>
            <Eyebrow>OUR LEADERSHIP PHILOSOPHY</Eyebrow>

            <h2>
              Built on Trust.
              <span> Driven by Purpose.</span>
            </h2>

            <p>
              We believe meaningful financial relationships begin
              with listening, understanding and transparency.
              At Fingrow, leadership means keeping customer needs
              at the centre of every interaction and creating an
              environment where people can explore their next
              financial step with greater clarity and confidence.
            </p>
          </Reveal>
        </div>
      </section>

    </main>
  )
}
