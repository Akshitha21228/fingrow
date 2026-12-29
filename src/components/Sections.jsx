import {useState} from 'react'
import {Link} from 'react-router-dom'
import {ArrowRight,ArrowUpRight,ClipboardList,FileText,Headphones,Layers,MessageSquare,Plus,Minus,ShieldCheck,UsersRound} from 'lucide-react'
import {Button,Eyebrow,Photo,Reveal,SectionIntro,ServiceCard} from './UI'
import {services,faqs} from '../services'

export function ServicesSection(){
  return <section className="section services-section" id="services"><div className="container"><Reveal className="section-heading-row"><SectionIntro eyebrow="OUR FINANCIAL SERVICES" title="Financial solutions for every stage of your journey." description="Explore a range of financing options, with guidance tailored to your personal and business goals."/><Button to="/services" secondary>View all services <ArrowRight size={17}/></Button></Reveal><div className="services-grid">{services.map((s,i)=><ServiceCard key={s.slug} service={s} index={i}/>)}</div><p className="fine-print">Service categories are subject to Fingrow’s confirmation. Availability and terms depend on the applicable provider.</p></div></section>
}
const benefits=[
  {icon:Layers,title:'Multiple financing options',body:'Explore possibilities that suit your needs.'},
  {icon:UsersRound,title:'Personalised guidance',body:'Start with a conversation about your goals.'},
  {icon:ClipboardList,title:'Simple application process',body:'Understand what each next step involves.'},
  {icon:Headphones,title:'Dedicated customer support',body:'Stay informed throughout your journey.'},
  {icon:ShieldCheck,title:'Transparent communication',body:'Understand conditions before moving forward.'}
]
export function WhySection(){
  return <section className="section why-section"><div className="container split-layout"><Reveal className="why-visual"><Photo name="advisor" alt="A financial professional and customer discussing paperwork" loading="lazy"/><div className="image-caption"><span className="caption-icon"><ShieldCheck size={26}/></span><div><strong>Clarity at every step</strong><span>Guidance built around you.</span></div></div></Reveal><Reveal><SectionIntro eyebrow="WHY FINGROW" title="Financial decisions made simpler." description="We believe good financial decisions begin with clear information and a straightforward process."/><div className="benefits-list">{benefits.map(({icon:Icon,title,body})=><div className="benefit" key={title}><span className="benefit-icon"><Icon size={21} strokeWidth={1.8}/></span><div><h3>{title}</h3><p>{body}</p></div></div>)}</div><Link to="/about" className="text-link mt-6">Get to know Fingrow <ArrowRight size={17}/></Link></Reveal></div></section>
}
const steps=[
  {icon:MessageSquare,title:'Share your requirement',body:'Tell us about your goals and the type of financing you are exploring.'},
  {icon:Layers,title:'Explore your options',body:'Learn about possible solutions that align with your needs.'},
  {icon:FileText,title:'Submit application details',body:'Understand the information required for the relevant lender.'},
  {icon:Headphones,title:'Receive guidance & updates',body:'Stay informed as the application process progresses.'}
]
export function ProcessSection(){
  return <section className="section process-section" id="how-it-works"><div className="container"><Reveal><SectionIntro eyebrow="HOW IT WORKS" title="A simpler way to move forward." description="Four clear steps to begin your financing journey." center/></Reveal><div className="process-grid">{steps.map(({icon:Icon,title,body},i)=><Reveal key={title} delay={i*.06} className="process-step"><div className="step-marker"><Icon size={28} strokeWidth={1.75}/><span>{i+1}</span></div><h3>{title}</h3><p>{body}</p></Reveal>)}</div><div className="text-center mt-10"><Button to="/contact?apply=1">Start your enquiry <ArrowRight size={17}/></Button></div></div></section>
}
export function AboutSection(){
  return <section className="section about-section"><div className="container split-layout about-split"><Reveal><SectionIntro eyebrow="ABOUT FINGROW" title="Your goals. Our guidance." description="Fingrow Financial Solutions is a customer-focused financial solutions brand, helping individuals and businesses explore suitable financing options."/><p className="body-copy">From your first conversation to understanding the application journey, our focus is on making financial information more approachable and helping you make informed decisions.</p><Button to="/about" secondary>More about us <ArrowRight size={17}/></Button></Reveal><Reveal className="about-visual"><Photo name="about" alt="Professionals discussing financial paperwork with a customer" loading="lazy"/></Reveal></div></section>
}
export function FAQSection(){
  const [selected,setSelected]=useState(0)
  return <section className="section faq-section" id="faq"><div className="container faq-layout"><Reveal><SectionIntro eyebrow="FREQUENTLY ASKED QUESTIONS" title="A little more clarity." description="Find answers to common questions about exploring finance with Fingrow."/><Link to="/contact" className="text-link">Still have questions? Contact us <ArrowRight size={17}/></Link></Reveal><Reveal className="faq-list">{faqs.map(([q,a],i)=><div className={'faq-item '+(selected===i?'faq-active':'')} key={q}><h3><button type="button" aria-expanded={selected===i} aria-controls={'faq-answer-'+i} id={'faq-question-'+i} onClick={()=>setSelected(selected===i?-1:i)}>{q}{selected===i?<Minus size={19}/>:<Plus size={19}/>}</button></h3><div id={'faq-answer-'+i} aria-labelledby={'faq-question-'+i} role="region" hidden={selected!==i}><p>{a}</p></div></div>)}</Reveal></div></section>
}
export function FinalCTA(){
  return <section className="cta-section"><div className="container"><Reveal className="cta-panel"><div className="cta-copy"><h2>Take the next step with confidence.</h2><p>Tell us what you’re looking for, and let’s explore the right financial options together.</p></div><div className="cta-buttons"><Button to="/contact?apply=1" light>Apply Now <ArrowRight size={17}/></Button><Button to="/contact" className="cta-outline" secondary>Contact Us <ArrowUpRight size={17}/></Button></div></Reveal></div></section>
}
