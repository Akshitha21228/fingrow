// // import {useState} from 'react'
// // import {Link,useParams} from 'react-router-dom'
// // import {ArrowLeft,ArrowRight,CheckCircle2,Info,Search} from 'lucide-react'
// // import {services} from '../services'
// // import {Button,Eyebrow,PageBanner,Reveal,SectionIntro,ServiceCard} from '../components/UI'
// // import {FinalCTA} from '../components/Sections'

// // export default function Services(){
// //   const [filter,setFilter]=useState('All'),[query,setQuery]=useState('')
// //   const filtered=services.filter(s=>(filter==='All'||s.category===filter)&&(s.title+' '+s.summary).toLowerCase().includes(query.trim().toLowerCase()))
// //   return <><PageBanner label="Financial Services" title="Finance for the moments that matter." description="Explore financing categories for your personal needs, business goals and future plans."/><section className="section"><div className="container"><div className="filter-toolbar"><div className="filters" aria-label="Filter financial services">{['All','Personal','Business','Other'].map(f=><button key={f} type="button" className={f===filter?'selected':''} aria-pressed={f===filter} onClick={()=>setFilter(f)}>{f==='All'?'All services':f}</button>)}</div><label className="search-control"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search services" aria-label="Search services"/></label></div><p className="results-count" role="status">{filtered.length} {filtered.length===1?'service':'services'}</p>{filtered.length?<div className="services-grid">{filtered.map((s,i)=><ServiceCard key={s.slug} service={s} index={i}/>)}</div>:<div className="empty-state"><h2>No matching services</h2><p>Try another search or reset the filters.</p><Button secondary onClick={()=>{setFilter('All');setQuery('')}}>Reset filters</Button></div>}<p className="fine-print">These draft categories require business confirmation before publication. Eligibility, approval, charges, interest rates and repayment terms depend on the provider.</p></div></section><FinalCTA/></>
// // }
// // export function ServiceDetail(){
// //   const {slug}=useParams(),s=services.find(item=>item.slug===slug)
// //   if(!s)return <NotFound/>
// //   const Icon=s.icon
// //   const related=services.filter(x=>x.slug!==slug&&x.category===s.category).slice(0,3)
// //   return <><PageBanner label={s.title} title={s.title} description={s.summary}/><section className="section"><div className="container"><Link className="text-link back-link" to="/services"><ArrowLeft size={17}/> All services</Link><div className="detail-grid"><Reveal><span className="icon-tile detail-icon"><Icon size={38}/></span><h2>Explore {s.title.toLowerCase()}</h2><p className="body-copy">{s.detail}</p><h3 className="detail-subheading">Potential uses</h3><ul className="check-list">{s.uses.map(u=><li key={u}><CheckCircle2 size={20}/>{u}</li>)}</ul><div className="notice"><Info size={20}/><p>Availability is subject to Fingrow’s confirmation. Eligibility, approval, interest rates, charges and repayment terms are determined by the applicable provider.</p></div></Reveal><Reveal className="enquiry-card"><Eyebrow>GET STARTED</Eyebrow><h2>Let’s discuss your needs.</h2><p>Share your basic requirement and explore the next steps with Fingrow.</p><Button to={'/contact?apply=1&service='+s.slug}>Enquire now <ArrowRight size={18}/></Button><Link className="text-link" to="/contact">Ask a question <ArrowRight size={16}/></Link></Reveal></div></div></section>{related.length>0&&<section className="section surface"><div className="container"><SectionIntro title="Other options to explore"/><div className="services-grid related-grid">{related.map((item,i)=><ServiceCard key={item.slug} service={item} index={i}/>)}</div></div></section>}<FinalCTA/></>
// // }
// // export function NotFound(){return <section className="section not-found"><div className="container"><h1>Page not found</h1><p>Let’s get you back to the right place.</p><Button to="/">Return home <ArrowRight size={17}/></Button></div></section>}

// import { useState } from "react";
// import {
//   ArrowLeft,
//   ArrowRight,
//   ArrowUpRight,
//   CheckCircle2,
//   GraduationCap,
//   UserRound,
//   BriefcaseBusiness,
//   House,
//   Building2,
//   ShieldCheck,
//   FileText,
//   Wallet,
//   Clock3,
//   BadgeCheck,
//   Landmark,
//   ChevronRight,
// } from "lucide-react";

// import "./Services.css";

// const loans = [
//   {
//     id: "student",
//     title: "Student Loan",
//     shortTitle: "Education Loan",
//     category: "EDUCATION FINANCING",
//     amount: "Up to ₹2 Cr",
//     rate: "9.5% p.a.",
//     icon: GraduationCap,
//     image:
//       "https://starpowerzdigiloans.com/assets/imgs/product_details/graduate_girl_img.png",
//     description:
//       "Invest in your future with education financing designed to support your academic ambitions. Whether you plan to study in India or abroad, an education loan can help cover tuition fees, accommodation, travel and other education-related expenses. Explore suitable financing options based on your course, institution and financial profile.",
//     benefits: [
//       "Financing options for studies in India and abroad",
//       "Support for tuition and academic expenses",
//       "Options for accommodation and living expenses",
//       "Repayment options based on lender policies",
//     ],
//     eligibility: [
//       "Applicant should be an Indian national.",
//       "Admission to a recognised educational institution is generally required.",
//       "The applicant should have a confirmed admission offer.",
//       "A parent or guardian may be required as co-applicant.",
//       "Academic records and course details may be considered.",
//     ],
//     documents: [
//       "Student PAN card and Aadhaar card",
//       "Passport-size photographs",
//       "Admission letter from the institution",
//       "Academic mark sheets and certificates",
//       "Course fee structure",
//       "Co-applicant KYC and income documents, where applicable",
//       "Bank statements, where required",
//     ],
//     note:
//       "Eligibility, collateral requirements, moratorium and repayment terms depend on the lender, course, institution and applicant profile.",
//   },
//   {
//     id: "personal",
//     title: "Personal Loan",
//     shortTitle: "Personal Loan",
//     category: "PERSONAL FINANCING",
//     amount: "Up to ₹40 Cr",
//     rate: "9.99% p.a.",
//     icon: UserRound,
//     image:
//       "https://starpowerzdigiloans.com/assets/imgs/product_details/banner_img_personalloan.png",
//     description:
//       "Manage your personal financial requirements with a suitable personal loan. Whether you need funds for medical expenses, travel, celebrations, home improvements or other important commitments, explore loan options through our lending partner network. Personal loans are generally unsecured, meaning eligible applicants may access funds without pledging property or other collateral.",
//     benefits: [
//       "No collateral required for eligible unsecured products",
//       "Options for different personal financial needs",
//       "Flexible repayment tenures based on lender terms",
//       "Guidance through the loan application process",
//     ],
//     eligibility: [
//       "Applicant should be an Indian national.",
//       "Minimum age: 21 years; maximum age: 67 years.",
//       "Should be employed with a public-sector, private-sector or multinational company.",
//       "CIBIL score of 750 or above is generally preferred.",
//       "Monthly salary starting from ₹22,000, depending on the city.",
//     ],
//     documents: [
//       "KYC documents: Aadhaar card, Voter ID, Passport or PAN card",
//       "Salary slips for the last three months",
//       "Employee ID card",
//       "Bank account statements for the last three months",
//     ],
//     note:
//       "The above criteria are indicative. Final eligibility depends on lender policy, income, credit history and repayment capacity.",
//   },
//   {
//     id: "business",
//     title: "Business Loan",
//     shortTitle: "Business Loan",
//     category: "BUSINESS FINANCING",
//     amount: "Up to ₹30 Cr",
//     rate: "12% p.a.",
//     icon: BriefcaseBusiness,
//     image:
//       "https://starpowerzdigiloans.com/assets/imgs/product_details/banner_img_businessloan.png",
//     description:
//       "Give your business the financial support it needs to grow. Business loans can help entrepreneurs, traders and established companies manage working expenses, expand operations, purchase equipment, improve infrastructure or explore new opportunities. Explore financing solutions according to your business requirements and financial profile.",
//     benefits: [
//       "Finance business expansion and development",
//       "Support for working capital requirements",
//       "Funds for equipment and infrastructure",
//       "Financing options for eligible business owners",
//     ],
//     eligibility: [
//       "Applicant should be an Indian national.",
//       "Minimum age: 24 years; maximum age: 70 years.",
//       "Business vintage of one year or above.",
//       "CIBIL score of 750 or above is generally preferred.",
//       "Business should have been profitable for the past two years.",
//       "Applicant may need to own a residence, shop, office or godown.",
//     ],
//     documents: [
//       "KYC documents: Aadhaar card, Voter ID, Passport or PAN card",
//       "Business ownership proof such as trade licence, ITR or establishment certificate",
//       "Income proof and ITR documents",
//       "Balance sheet and profit-and-loss statements",
//       "Profit-and-loss records for the past two years",
//       "Bank statements for the last six months",
//     ],
//     note:
//       "Business vintage, profitability, collateral and ownership requirements vary between lenders and loan products.",
//   },
//   {
//     id: "home",
//     title: "Home Loan",
//     shortTitle: "Home Loan",
//     category: "HOME FINANCING",
//     amount: "Up to ₹100 Cr",
//     rate: "7.45% p.a.",
//     icon: House,
//     image:
//       "https://starpowerzdigiloans.com/assets/imgs/product_details/banner_img_homeloan.png",
//     description:
//       "Make your dream of owning a home a reality with suitable home financing options. Whether you are purchasing a new property, constructing a house or renovating an existing home, explore financing solutions designed around your income, property value and repayment capacity. Compare available options through our lending partners.",
//     benefits: [
//       "Financing for property purchase",
//       "Options for house construction",
//       "Support for eligible home renovation requirements",
//       "Longer repayment tenures, subject to lender policy",
//     ],
//     eligibility: [
//       "Applicant should be an Indian national.",
//       "Minimum age: 21 years.",
//       "Maximum age: 65 years for salaried applicants and 70 years for self-employed applicants.",
//       "Indicative minimum monthly income: ₹15,000 for salaried applicants and ₹12,000 for self-employed applicants.",
//       "CIBIL score of 750 or above is generally preferred.",
//       "A family member may be required as co-applicant, where applicable.",
//     ],
//     documents: [
//       "KYC documents: Aadhaar card, Voter ID, Passport or PAN card",
//       "Last three months' salary slips for salaried applicants",
//       "Business profile and income proof for self-employed applicants",
//       "Property-related documents",
//       "Processing fee and applicable statutory documentation",
//       "Signature proof",
//     ],
//     note:
//       "Property valuation, legal verification, down payment and final loan eligibility are subject to lender assessment.",
//   },
//   {
//     id: "mortgage",
//     title: "Mortgage Loan",
//     shortTitle: "Loan Against Property",
//     category: "SECURED FINANCING",
//     amount: "Up to ₹100 Cr",
//     rate: "8.45% p.a.",
//     icon: Building2,
//     image:
//       "https://starpowerzdigiloans.com/assets/imgs/product_details/banner_img_homeloan.png",
//     description:
//       "Unlock the financial value of your existing residential or commercial property with a Loan Against Property. This secured financing option allows eligible property owners to raise funds by offering their property as collateral. The funds may be used for business expansion, education, medical expenses, debt consolidation or other permitted financial requirements.",
//     benefits: [
//       "Use eligible residential or commercial property as collateral",
//       "Access funds against the assessed property value",
//       "Options for business and personal financial requirements",
//       "Repayment tenure based on lender terms",
//     ],
//     eligibility: [
//       "Applicant should meet the lender's age and residency requirements.",
//       "Applicant should own an eligible residential or commercial property.",
//       "Stable income or business cash flow may be required.",
//       "Credit history and repayment capacity are assessed.",
//       "Property ownership and legal documents must be verified.",
//     ],
//     documents: [
//       "PAN card and Aadhaar card",
//       "Address proof and photographs",
//       "Property ownership documents and title deeds",
//       "Latest property tax receipts, where applicable",
//       "Income proof and bank statements",
//       "ITR and business financial documents for self-employed applicants",
//       "Existing loan details, if applicable",
//     ],
//     note:
//       "Loan eligibility is determined by property valuation, ownership verification, income and lender policy. The property is offered as security.",
//   },
// ];

// const servicesIntro = [
//   "Find financing options that match your needs",
//   "Explore products from multiple lending partners",
//   "Get guidance through the application process",
// ];

// function Services() {
//   const [selectedLoan, setSelectedLoan] = useState(null);

//   const openLoan = (loan) => {
//     setSelectedLoan(loan);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const backToServices = () => {
//     setSelectedLoan(null);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <main className="services-page">
//       {selectedLoan ? (
//         <section className="loan-detail-page">
//           <div className="services-container">
//             <button
//               className="detail-back-button"
//               onClick={backToServices}
//             >
//               <ArrowLeft size={17} />
//               Back to all services
//             </button>

//             <div className="detail-breadcrumb">
//               Home <ChevronRight size={14} /> Services{" "}
//               <ChevronRight size={14} /> {selectedLoan.title}
//             </div>

//             <div className="loan-detail-hero">
//               <div className="loan-detail-copy">
//                 <span className="services-eyebrow">
//                   <span className="eyebrow-line" />
//                   {selectedLoan.category}
//                 </span>

//                 <h1>
//                   Find the right
//                   <span> {selectedLoan.title} </span>
//                   for your needs.
//                 </h1>

//                 <p>{selectedLoan.description}</p>

//                 <div className="detail-hero-buttons">
//                   <a
//                     href="/contact"
//                     className="services-primary-button"
//                   >
//                     Enquire Now <ArrowUpRight size={18} />
//                   </a>

//                   <button
//                     className="services-text-button"
//                     onClick={() =>
//                       document
//                         .getElementById("loan-eligibility")
//                         ?.scrollIntoView({ behavior: "smooth" })
//                     }
//                   >
//                     Check eligibility <ArrowRight size={17} />
//                   </button>
//                 </div>
//               </div>

//               <div className="loan-detail-image">
//                 <img
//                   src={selectedLoan.image}
//                   alt={selectedLoan.title}
//                 />
//                 <div className="image-caption">
//                   <ShieldCheck size={19} />
//                   <span>Financial guidance you can trust</span>
//                 </div>
//               </div>
//             </div>

//             <div className="loan-detail-stats">
//               <div className="detail-stat">
//                 <span>Loan amount</span>
//                 <strong>{selectedLoan.amount}</strong>
//                 <small>Subject to lender approval</small>
//               </div>

//               <div className="detail-stat">
//                 <span>Interest rate</span>
//                 <strong>{selectedLoan.rate}</strong>
//                 <small>Indicative starting rate</small>
//               </div>

//               <div className="detail-stat">
//                 <span>Loan category</span>
//                 <strong>{selectedLoan.shortTitle}</strong>
//                 <small>Based on your requirements</small>
//               </div>
//             </div>

//             <section className="detail-benefits-section">
//               <div className="detail-section-heading">
//                 <span className="services-eyebrow">
//                   WHY CONSIDER THIS LOAN?
//                 </span>
//                 <h2>
//                   Financing that supports
//                   <span> your next step.</span>
//                 </h2>
//               </div>

//               <div className="detail-benefits-grid">
//                 {selectedLoan.benefits.map((benefit, index) => (
//                   <div className="detail-benefit-card" key={benefit}>
//                     <div className="benefit-icon">
//                       <CheckCircle2 size={21} />
//                     </div>
//                     <span className="benefit-number">
//                       0{index + 1}
//                     </span>
//                     <p>{benefit}</p>
//                   </div>
//                 ))}
//               </div>
//             </section>

//             <section
//               className="eligibility-documents-section"
//               id="loan-eligibility"
//             >
//               <div className="detail-section-heading">
//                 <span className="services-eyebrow">
//                   GETTING STARTED
//                 </span>
//                 <h2>
//                   What you need to
//                   <span> get started.</span>
//                 </h2>
//                 <p>
//                   Review the general requirements and documents
//                   commonly requested for this loan category.
//                 </p>
//               </div>

//               <div className="requirements-grid">
//                 <div className="requirements-card">
//                   <div className="requirements-title">
//                     <div className="requirements-icon">
//                       <BadgeCheck size={22} />
//                     </div>
//                     <div>
//                       <span>01 / REQUIREMENTS</span>
//                       <h3>Eligibility Criteria</h3>
//                     </div>
//                   </div>

//                   <ul>
//                     {selectedLoan.eligibility.map((item) => (
//                       <li key={item}>
//                         <CheckCircle2 size={17} />
//                         <span>{item}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>

//                 <div className="requirements-card">
//                   <div className="requirements-title">
//                     <div className="requirements-icon">
//                       <FileText size={22} />
//                     </div>
//                     <div>
//                       <span>02 / DOCUMENTATION</span>
//                       <h3>Documents Required</h3>
//                     </div>
//                   </div>

//                   <ul>
//                     {selectedLoan.documents.map((item) => (
//                       <li key={item}>
//                         <CheckCircle2 size={17} />
//                         <span>{item}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>

//               <div className="detail-note">
//                 <ShieldCheck size={21} />
//                 <p>{selectedLoan.note}</p>
//               </div>
//             </section>

//             <section className="loan-detail-cta">
//               <div className="cta-decoration">
//                 <Landmark size={48} />
//               </div>

//               <div>
//                 <span>LET'S TAKE THE NEXT STEP</span>
//                 <h2>
//                   Have a financial goal in mind?
//                 </h2>
//                 <p>
//                   Connect with our team to explore suitable loan
//                   options based on your requirements.
//                 </p>
//               </div>

//               <a
//                 href="/contact"
//                 className="services-light-button"
//               >
//                 Talk to our team <ArrowUpRight size={18} />
//               </a>
//             </section>
//           </div>
//         </section>
//       ) : (
//         <>
//           <section className="services-hero">
//             <div className="services-hero-overlay" />

//             <div className="services-container services-hero-content">
//               <span className="services-eyebrow">
//                 <span className="eyebrow-line" />
//                 FINANCIAL SOLUTIONS
//               </span>

//               <h1>
//                 Financial solutions
//                 <br />
//                 for <span>every milestone.</span>
//               </h1>

//               <p>
//                 From personal aspirations to business ambitions,
//                 explore financing options designed around your
//                 financial goals.
//               </p>

//               <a
//                 href="#all-loans"
//                 className="services-primary-button"
//               >
//                 Explore our services <ArrowDownIcon />
//               </a>

//               <div className="services-hero-bottom">
//                 <span>PERSONAL FINANCE</span>
//                 <span>BUSINESS FINANCE</span>
//                 <span>PROPERTY FINANCE</span>
//               </div>
//             </div>
//           </section>

//           <section className="services-intro-section">
//             <div className="services-container intro-grid">
//               <div>
//                 <span className="services-eyebrow">
//                   <span className="eyebrow-line" />
//                   OUR SERVICES
//                 </span>

//                 <h2>
//                   The right support
//                   <br />
//                   for your <span>next move.</span>
//                 </h2>
//               </div>

//               <div className="intro-right">
//                 <p>
//                   Every financial journey is different. We help
//                   individuals, families and businesses explore
//                   suitable financing options through our network
//                   of lending partners.
//                 </p>

//                 <div className="intro-points">
//                   {servicesIntro.map((item) => (
//                     <div key={item}>
//                       <CheckCircle2 size={17} />
//                       {item}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </section>

//           <section className="all-loans-section" id="all-loans">
//             <div className="services-container">
//               <div className="all-loans-heading">
//                 <div>
//                   <span className="services-eyebrow">
//                     <span className="eyebrow-line" />
//                     EXPLORE OUR LOAN PRODUCTS
//                   </span>

//                   <h2>
//                     Solutions for every
//                     <span> financial goal.</span>
//                   </h2>
//                 </div>

//                 <p>
//                   Select a loan category to explore its features,
//                   eligibility criteria and documentation.
//                 </p>
//               </div>

//               <div className="loan-cards-grid">
//                 {loans.map((loan, index) => {
//                   const Icon = loan.icon;

//                   return (
//                     <article
//                       className="loan-card"
//                       key={loan.id}
//                       onClick={() => openLoan(loan)}
//                       tabIndex={0}
//                       role="button"
//                       onKeyDown={(event) => {
//                         if (
//                           event.key === "Enter" ||
//                           event.key === " "
//                         ) {
//                           event.preventDefault();
//                           openLoan(loan);
//                         }
//                       }}
//                     >
//                       <div className="loan-card-image">
//                         <img src={loan.image} alt={loan.title} />
//                         <span className="loan-card-index">
//                           0{index + 1}
//                         </span>
//                         <div className="loan-card-icon">
//                           <Icon size={23} />
//                         </div>
//                       </div>

//                       <div className="loan-card-content">
//                         <span className="loan-card-category">
//                           {loan.category}
//                         </span>

//                         <h3>{loan.title}</h3>

//                         <div className="loan-card-pricing">
//                           <div>
//                             <span>Loan amount</span>
//                             <strong>{loan.amount}</strong>
//                           </div>

//                           <div>
//                             <span>Interest rate</span>
//                             <strong>{loan.rate}</strong>
//                           </div>
//                         </div>

//                         <p>{loan.description}</p>

//                         <div className="loan-card-link">
//                           View loan details
//                           <span>
//                             <ArrowUpRight size={18} />
//                           </span>
//                         </div>
//                       </div>
//                     </article>
//                   );
//                 })}
//               </div>
//             </div>
//           </section>

//           <section className="services-process-section">
//             <div className="services-container process-inner">
//               <div className="process-heading">
//                 <span className="services-eyebrow">
//                   <span className="eyebrow-line" />
//                   SIMPLE & STRUCTURED
//                 </span>

//                 <h2>
//                   Your loan journey,
//                   <br />
//                   <span>made easier.</span>
//                 </h2>

//                 <p>
//                   We help you understand the process and explore
//                   available financing options.
//                 </p>
//               </div>

//               <div className="process-steps">
//                 <div className="process-step">
//                   <span>01</span>
//                   <div className="process-step-icon">
//                     <Wallet size={23} />
//                   </div>
//                   <h3>Share your requirement</h3>
//                   <p>
//                     Tell us about your financial needs and
//                     preferred loan category.
//                   </p>
//                 </div>

//                 <div className="process-step">
//                   <span>02</span>
//                   <div className="process-step-icon">
//                     <ShieldCheck size={23} />
//                   </div>
//                   <h3>Explore suitable options</h3>
//                   <p>
//                     Review potential financing options based on
//                     your profile and eligibility.
//                   </p>
//                 </div>

//                 <div className="process-step">
//                   <span>03</span>
//                   <div className="process-step-icon">
//                     <FileText size={23} />
//                   </div>
//                   <h3>Submit documentation</h3>
//                   <p>
//                     Complete the required application and
//                     documentation process.
//                   </p>
//                 </div>

//                 <div className="process-step">
//                   <span>04</span>
//                   <div className="process-step-icon">
//                     <Clock3 size={23} />
//                   </div>
//                   <h3>Track your application</h3>
//                   <p>
//                     Follow up on application progress with the
//                     relevant lending partner.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </section>

//           <section className="services-final-cta">
//             <div className="services-container final-cta-inner">
//               <div>
//                 <span className="services-eyebrow">
//                   YOUR NEXT STEP STARTS HERE
//                 </span>

//                 <h2>
//                   Let's find a financial
//                   <br />
//                   solution that works for you.
//                 </h2>

//                 <p>
//                   Speak with our team and explore available
//                   financing opportunities.
//                 </p>
//               </div>

//               <a
//                 href="/contact"
//                 className="services-light-button"
//               >
//                 Get in touch <ArrowUpRight size={18} />
//               </a>
//             </div>
//           </section>
//         </>
//       )}
//     </main>
//   );
// }

// function ArrowDownIcon() {
//   return <ArrowRight size={18} />;
// }

// export default Services;

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  GraduationCap,
  UserRound,
  BriefcaseBusiness,
  House,
  Building2,
  ShieldCheck,
  FileText,
  Wallet,
  Truck,
  CarFront,
  Coins,
  HeartPulse,
  CreditCard,
  Tractor,
  Landmark,
  Clock3,
  BadgeCheck,
  ChartNoAxesCombined,
  Stethoscope,
  PiggyBank,
} from "lucide-react";

import "./Services.css";

const loans = [
  {
    id: "personal",
    title: "Personal Loan",
    category: "PERSONAL FINANCE",
    amount: "Up to ₹5 Cr",
    rate: "9.99% p.a.",
    icon: UserRound,
    image: "https://starpowerzdigiloans.com/assets/imgs/product_details/banner_img_personalloan.png",
    description:
      "Manage important expenses and personal financial commitments with a suitable personal loan. Whether you need funds for medical expenses, travel, education, home improvements or other personal requirements, explore financing options based on your income, credit profile and eligibility.",
    benefits: [
      "Financing for a variety of personal requirements",
      "Unsecured loan options for eligible applicants",
      "Flexible repayment options based on lender terms",
      "Guidance through the application process",
    ],
    eligibility: [
      "Indian nationality.",
      "Age generally between 18 and 60 years.",
      "Employment with a public-sector, private-sector or multinational company.",
      "CIBIL score of 650+ or above is generally preferred.",
      "Monthly salary starting from ₹15,000, depending on the city.",
    ],
    documents: [
      "PAN card and Aadhaar card or other accepted KYC documents.",
      "Last three months' salary slips.",
      "Employee ID card.",
      "Last three months' bank statements.",
    ],
    note: "Eligibility, interest rates and approval depend on the lender's policy, income, credit history and repayment capacity.",
  },
  {
    id: "business",
    title: "Business Loan",
    category: "BUSINESS FINANCE",
    amount: "Up to ₹30 Cr",
    rate: "12% p.a.",
    icon: BriefcaseBusiness,
    image: "https://starpowerzdigiloans.com/assets/imgs/product_details/banner_img_businessloan.png",
    description:
      "Support your business plans with financing options designed for entrepreneurs and established businesses. Business loans can help fund expansion, equipment purchases, infrastructure improvements, inventory and operational expenses. Explore suitable options based on your business requirements and financial profile.",
    benefits: [
      "Support for business expansion",
      "Funding for equipment and infrastructure",
      "Options for operational and business expenses",
      "Financing options for eligible business owners",
    ],
    eligibility: [
      "Applicant should meet the lender's age and residency requirements.",
      "Business should have an established operating history.",
      "Consistent business income may be required.",
      "Credit history and repayment capacity are assessed.",
      "Business registration and ownership details may be required.",
    ],
    documents: [
      "PAN card and Aadhaar card.",
      "Business registration or ownership proof.",
      "Income tax returns and financial statements.",
      "Profit and loss statements and balance sheets.",
      "Business bank statements.",
    ],
    note: "Business vintage, profitability, collateral and ownership requirements vary between lenders.",
  },
  {
    id: "education",
    title: "Educational Loan",
    category: "EDUCATION FINANCE",
    amount: "Up to ₹2 Cr",
    rate: "9.5% p.a.",
    icon: GraduationCap,
    image: "https://starpowerzdigiloans.com/assets/imgs/product_details/graduate_girl_img.png",
    description:
      "Make your academic ambitions more achievable with education financing. Whether you plan to study in India or abroad, an education loan can help cover tuition fees, accommodation, travel and other eligible education-related expenses. Explore options according to your course, institution and financial profile.",
    benefits: [
      "Financing options for studies in India and abroad",
      "Support for eligible tuition and academic expenses",
      "Options for accommodation and related costs",
      "Repayment terms based on lender policies",
    ],
    eligibility: [
      "Applicant should meet the lender's nationality requirements.",
      "Admission to a recognised educational institution is generally required.",
      "A confirmed admission offer may be required.",
      "A parent or guardian may be required as co-applicant.",
      "Academic records and course details may be considered.",
    ],
    documents: [
      "Student PAN card and Aadhaar card.",
      "Admission letter from the institution.",
      "Academic mark sheets and certificates.",
      "Course fee structure.",
      "Co-applicant KYC and income documents, where applicable.",
      "Bank statements, where required.",
    ],
    note: "Collateral, co-applicant, moratorium and repayment requirements depend on the lender and course.",
  },
  {
    id: "home",
    title: "Home Loan",
    category: "PROPERTY FINANCE",
    amount: "Up to ₹100 Cr",
    rate: "7.45% p.a.",
    icon: House,
    image: "https://starpowerzdigiloans.com/assets/imgs/product_details/banner_img_homeloan.png",
    description:
      "Take a step towards owning your dream home with suitable home financing options. Whether you are purchasing a new house, buying an apartment or investing in residential property, explore available home loans based on your income, property value and repayment capacity.",
    benefits: [
      "Financing for residential property purchases",
      "Options for eligible house construction",
      "Support for eligible home improvement needs",
      "Repayment tenures based on lender terms",
    ],
    eligibility: [
      "Applicant should meet lender age and residency requirements.",
      "Both salaried and self-employed applicants may qualify.",
      "Stable income and repayment capacity are assessed.",
      "Credit history is considered.",
      "Property documents must meet lender requirements.",
    ],
    documents: [
      "PAN card and Aadhaar card.",
      "Salary slips or business income proof.",
      "Bank statements.",
      "Property agreement and ownership documents.",
      "Property tax receipts, where applicable.",
      "Income tax returns, where required.",
    ],
    note: "Property valuation, legal verification, down payment and final eligibility are subject to lender assessment.",
  },
  {
    id: "lap",
    title: "Loan Against Property",
    category: "SECURED FINANCE",
    amount: "Up to ₹100 Cr",
    rate: "8.45% p.a.",
    icon: Building2,
    image: "https://starpowerzdigiloans.com/assets/imgs/product_details/home_calculating_img.png",
    description:
      "Use the value of your existing residential or commercial property to access financing for important financial requirements. A Loan Against Property can help property owners fund business expansion, education, medical expenses or other major commitments while offering eligible property as security.",
    benefits: [
      "Financing against eligible residential property",
      "Options against eligible commercial property",
      "Funds for business or personal requirements",
      "Repayment options based on lender terms",
    ],
    eligibility: [
      "Applicant should own an eligible property.",
      "Property ownership and legal title must be verified.",
      "Stable income or business cash flow may be required.",
      "Credit history and repayment capacity are assessed.",
      "Property valuation must meet lender requirements.",
    ],
    documents: [
      "PAN card and Aadhaar card.",
      "Property ownership documents and title deeds.",
      "Latest property tax receipts, where applicable.",
      "Income proof and bank statements.",
      "ITR and business financial documents, where applicable.",
      "Existing loan details, if applicable.",
    ],
    note: "The property is offered as security. Loan eligibility depends on property valuation, legal verification and lender policy.",
  },
  {
    id: "working-capital",
    title: "Working Capital",
    category: "BUSINESS FINANCE",
    amount: "As per requirement",
    rate: "Enquire for rate",
    icon: ChartNoAxesCombined,
    image: "https://starpowerzdigiloans.com/assets/imgs/product_details/coins_in_cart_img.png",
    description:
      "Maintain healthy business operations with working capital financing. Businesses often need funds to manage inventory, supplier payments, salaries, operating expenses and short-term cash flow requirements. Explore suitable working capital solutions based on your business cycle and financial needs.",
    benefits: [
      "Support for day-to-day business operations",
      "Funds for inventory and supplier payments",
      "Assistance with short-term cash flow requirements",
      "Financing options for eligible businesses",
    ],
    eligibility: [
      "Applicant should operate a legitimate business.",
      "Business activity and operating history may be assessed.",
      "Business cash flow and turnover are considered.",
      "Credit profile and repayment capacity are evaluated.",
      "Additional security may be required for some products.",
    ],
    documents: [
      "PAN card and Aadhaar card.",
      "Business registration documents.",
      "Bank statements.",
      "Financial statements and ITR.",
      "Business turnover and cash flow details.",
    ],
    note: "Available facilities, limits, pricing and security requirements depend on the lender and business profile.",
  },
  {
    id: "medical",
    title: "Medical Equipment Loan",
    category: "HEALTHCARE FINANCE",
    amount: "As per requirement",
    rate: "Enquire for rate",
    icon: Stethoscope,
    image: "https://starpowerzdigiloans.com/assets/imgs/product_details/hospital_bed_img.png",
    description:
      "Help healthcare facilities invest in the equipment they need. Medical equipment financing can support hospitals, clinics, diagnostic centres and healthcare businesses looking to purchase new machinery, replace outdated equipment or expand their services.",
    benefits: [
      "Financing for eligible medical equipment",
      "Support for hospital and clinic expansion",
      "Options for diagnostic and healthcare facilities",
      "Funding based on equipment and business requirements",
    ],
    eligibility: [
      "Applicant should operate a healthcare-related business or facility.",
      "Business registration and operating details may be required.",
      "Equipment quotation or purchase details may be assessed.",
      "Financial stability and repayment capacity are considered.",
      "Additional requirements depend on the lender.",
    ],
    documents: [
      "PAN card and Aadhaar card.",
      "Healthcare business registration documents.",
      "Equipment quotation or proforma invoice.",
      "Business bank statements.",
      "Financial statements and ITR.",
      "Existing equipment or facility details, where required.",
    ],
    note: "Financing depends on the equipment, applicant profile, business documents and lending partner requirements.",
  },
  {
    id: "security",
    title: "Loan Against Security",
    category: "INVESTMENT-BACKED FINANCE",
    amount: "As per portfolio",
    rate: "Enquire for rate",
    icon: ShieldCheck,
    image: "https://starpowerzdigiloans.com/assets/imgs/product_details/protection_monitor_img.png",
    description:
      "Access liquidity without necessarily selling your investments. A Loan Against Securities allows eligible investors to use financial assets such as shares, mutual funds and bonds as collateral to meet personal or business financial requirements.",
    benefits: [
      "Access funds against eligible investments",
      "Avoid selling eligible holdings to raise liquidity",
      "Options against approved securities",
      "Financing based on portfolio value and lender terms",
    ],
    eligibility: [
      "Applicant should own eligible financial securities.",
      "The securities must be accepted by the lending institution.",
      "Applicant must meet lender KYC requirements.",
      "Portfolio value and asset type are assessed.",
      "Repayment capacity and applicable margin requirements are considered.",
    ],
    documents: [
      "PAN card and Aadhaar card.",
      "Address proof and photographs.",
      "Demat account or investment holding details.",
      "Mutual fund or securities statements.",
      "Bank statements.",
      "Additional documents requested by the lender.",
    ],
    note: "Eligible securities, loan-to-value limits, interest and margin requirements vary by lender and market conditions.",
  },
  {
    id: "agri",
    title: "Agri Loans",
    category: "AGRICULTURE FINANCE",
    amount: "As per requirement",
    rate: "Enquire for rate",
    icon: Tractor,
    image: "https://starpowerzdigiloans.com/assets/imgs/product_details/coins_with_plants_img.png",
    description:
      "Support agricultural activities and agribusiness growth with suitable financing options. Agri loans can help farmers and agricultural entrepreneurs purchase farming equipment, develop storage facilities, improve infrastructure and manage seasonal operating expenses.",
    benefits: [
      "Financing for eligible agricultural activities",
      "Support for farming equipment purchases",
      "Options for agricultural infrastructure",
      "Funding for eligible agribusiness requirements",
    ],
    eligibility: [
      "Applicant should be engaged in eligible agricultural activity.",
      "Land ownership, lease or cultivation details may be required.",
      "Purpose of the loan must meet lender requirements.",
      "Income and repayment capacity may be assessed.",
      "Additional eligibility depends on the loan scheme.",
    ],
    documents: [
      "PAN card and Aadhaar card.",
      "Land ownership or lease documents, where applicable.",
      "Agricultural activity and income details.",
      "Bank statements.",
      "Equipment quotation, if applicable.",
      "Additional documents requested by the lender.",
    ],
    note: "Eligibility and available schemes depend on agricultural activity, location, land records and lending partner policy.",
  },
  {
    id: "commercial-vehicle",
    title: "Commercial Vehicle Loan",
    category: "VEHICLE FINANCE",
    amount: "As per vehicle",
    rate: "Enquire for rate",
    icon: Truck,
    image: "https://starpowerzdigiloans.com/assets/imgs/product_details/car_on_coins_img.png",
    description:
      "Finance vehicles that help your business move forward. Commercial vehicle loans can support the purchase of trucks, buses, vans and other eligible vehicles used for transportation, logistics, delivery and business operations.",
    benefits: [
      "Financing for eligible commercial vehicles",
      "Options for new and selected used vehicles",
      "Support for fleet expansion",
      "Repayment options based on lender terms",
    ],
    eligibility: [
      "Applicant should meet lender age requirements.",
      "Business or transport activity may need to be established.",
      "Income and repayment capacity are assessed.",
      "Vehicle details and usage are considered.",
      "Credit history and existing obligations may be reviewed.",
    ],
    documents: [
      "PAN card and Aadhaar card.",
      "Address and business proof.",
      "Bank statements and income proof.",
      "Vehicle quotation or proforma invoice.",
      "Driving licence or relevant permits, where applicable.",
      "Additional documents requested by the lender.",
    ],
    note: "Vehicle eligibility, down payment, tenure and pricing depend on the vehicle and lender.",
  },
  {
    id: "auto",
    title: "Auto Loan",
    category: "PERSONAL VEHICLE FINANCE",
    amount: "As per vehicle",
    rate: "Enquire for rate",
    icon: CarFront,
    image: "https://starpowerzdigiloans.com/assets/imgs/product_details/banner_img_carloan.png",
    description:
      "Make your next car purchase easier with suitable auto financing options. Whether you are planning to purchase a new or used car, explore financing based on the vehicle, your income, financial profile and repayment capacity.",
    benefits: [
      "Options for new and eligible used cars",
      "Financing based on vehicle value",
      "Repayment options across available tenures",
      "Guidance through the application process",
    ],
    eligibility: [
      "Applicant should meet lender age requirements.",
      "Both salaried and self-employed applicants may qualify.",
      "Stable income and repayment capacity are assessed.",
      "Credit history and existing obligations are reviewed.",
      "Vehicle eligibility depends on lender policy.",
    ],
    documents: [
      "PAN card and Aadhaar card.",
      "Address proof and photographs.",
      "Salary slips or business income proof.",
      "Bank statements.",
      "Vehicle quotation or proforma invoice.",
      "Driving licence, where required.",
    ],
    note: "Interest rate, down payment and loan amount depend on the applicant, vehicle and lender.",
  },
  {
    id: "gold",
    title: "Gold Loan",
    category: "GOLD-BACKED FINANCE",
    amount: "Based on gold value",
    rate: "Enquire for rate",
    icon: Coins,
    image: "https://starpowerzdigiloans.com/assets/imgs/product_details/banner_img_goldloan.png",
    description:
      "Meet financial requirements by using eligible gold jewellery as security. Gold loans can provide access to funds without selling your gold assets. Explore options for personal expenses, education, medical needs or business requirements.",
    benefits: [
      "Financing against eligible gold jewellery",
      "Access funds without selling your gold",
      "Options for personal and business requirements",
      "Loan value based on gold assessment",
    ],
    eligibility: [
      "Applicant should meet lender age requirements.",
      "Applicant should own eligible gold jewellery.",
      "Gold purity and weight are assessed.",
      "KYC verification is required.",
      "Loan amount depends on the assessed gold value and lender limits.",
    ],
    documents: [
      "PAN card and Aadhaar card or accepted KYC documents.",
      "Address proof.",
      "Gold jewellery for assessment.",
      "Photographs and application details.",
      "Additional documents, if requested by the lender.",
    ],
    note: "Gold valuation, eligible loan amount, interest and repayment conditions depend on the lender and applicable regulations.",
  },
  {
    id: "insurance",
    title: "Insurance",
    category: "INSURANCE SOLUTIONS",
    amount: "Based on policy",
    rate: "Enquire for details",
    icon: HeartPulse,
    image: "https://starpowerzdigiloans.com/assets/imgs/product_details/banner_img_insuranceloan.png",
    description:
      "Explore insurance premium financing options that can help manage eligible policy payments. Whether you are considering life, health or general insurance premium financing, understand the available options and repayment arrangements before choosing a solution.",
    benefits: [
      "Options for eligible life insurance premiums",
      "Support for health insurance premium payments",
      "Financing options for selected general insurance premiums",
      "Understand repayment arrangements before applying",
    ],
    eligibility: [
      "Applicant should meet the financing provider's requirements.",
      "The insurance policy must be eligible for the facility.",
      "Premium amount and payment details may be assessed.",
      "KYC and financial details may be required.",
      "Final approval depends on the financing provider.",
    ],
    documents: [
      "PAN card and Aadhaar card.",
      "Insurance policy details.",
      "Premium payment information.",
      "Bank statements, where required.",
      "Additional documents requested by the provider.",
    ],
    note: "Insurance coverage, policy benefits and premium financing are separate matters. Review the policy and financing terms carefully.",
  },
  {
    id: "credit-cards",
    title: "Credit Cards",
    category: "CREDIT SOLUTIONS",
    amount: "As per issuer",
    rate: "As per card issuer",
    icon: CreditCard,
    image: "https://starpowerzdigiloans.com/assets/imgs/product_details/banner_img_creditcardloan.png",
    description:
      "Explore credit card options and ways to manage eligible outstanding balances. Credit cards can provide access to a revolving credit facility, while selected balance conversion options may help eligible customers spread repayments through EMIs.",
    benefits: [
      "Explore available credit card options",
      "Understand card features and benefits",
      "Options for eligible outstanding bill conversions",
      "Compare fees, charges and repayment terms",
    ],
    eligibility: [
      "Applicant should meet the card issuer's age requirements.",
      "Stable income may be required.",
      "Credit history and existing obligations are assessed.",
      "Issuer-specific income requirements apply.",
      "Final approval is determined by the card issuer.",
    ],
    documents: [
      "PAN card and Aadhaar card.",
      "Address proof.",
      "Salary slips or business income proof, where required.",
      "Bank statements.",
      "Additional documents requested by the issuer.",
    ],
    note: "Credit limits, annual fees, interest, rewards and approval are determined by the issuing bank or financial institution.",
  },
];

const introPoints = [
  "Explore multiple financial product categories",
  "Understand eligibility and documentation",
  "Get guidance through the enquiry process",
];

function Services() {
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Personal",
    "Business",
    "Property",
    "Vehicle",
    "Other",
  ];

  const filteredLoans = loans.filter((loan) => {
    if (activeCategory === "All") return true;

    const categoryMap = {
      Personal: ["personal", "auto", "gold", "credit-cards"],
      Business: ["business", "working-capital", "medical", "agri"],
      Property: ["home", "lap", "security"],
      Vehicle: ["commercial-vehicle", "auto"],
      Other: ["education", "insurance", "security", "gold"],
    };

    return categoryMap[activeCategory]?.includes(loan.id);
  });

  const openLoan = (loan) => {
    setSelectedLoan(loan);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const backToServices = () => {
    setSelectedLoan(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="services-page">
      {selectedLoan ? (
        <section className="loan-detail-page">
          <div className="services-container">
            <button className="detail-back-button" onClick={backToServices}>
              <ArrowLeft size={17} />
              Back to all services
            </button>

            <div className="detail-breadcrumb">
              Home <span>/</span> Services <span>/</span> {selectedLoan.title}
            </div>

            <div className="loan-detail-hero">
              <div className="loan-detail-copy">
                <span className="services-eyebrow">
                  <span className="eyebrow-line" />
                  {selectedLoan.category}
                </span>

                <h1>
                  Find the right <span>{selectedLoan.title}</span> for your needs.
                </h1>

                <p>{selectedLoan.description}</p>

                <div className="detail-hero-buttons">
                  <a href="/contact" className="services-primary-button">
                    Enquire Now <ArrowUpRight size={18} />
                  </a>

                  <button
                    className="services-text-button"
                    onClick={() =>
                      document
                        .getElementById("loan-eligibility")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    Check requirements <ArrowRight size={17} />
                  </button>
                </div>
              </div>

              <div className="loan-detail-image">
                <img src={selectedLoan.image} alt={selectedLoan.title} />
                <div className="image-caption">
                  <ShieldCheck size={19} />
                  <span>Financial guidance for your next step</span>
                </div>
              </div>
            </div>

            <div className="loan-detail-stats">
              <div className="detail-stat">
                <span>Loan amount / facility</span>
                <strong>{selectedLoan.amount}</strong>
                <small>Subject to eligibility and approval</small>
              </div>

              <div className="detail-stat">
                <span>Interest / pricing</span>
                <strong>{selectedLoan.rate}</strong>
                <small>Confirm current terms with the lender</small>
              </div>

              <div className="detail-stat">
                <span>Product category</span>
                <strong>{selectedLoan.title}</strong>
                <small>Explore options for your requirements</small>
              </div>
            </div>

            <section className="detail-benefits-section">
              <div className="detail-section-heading">
                <span className="services-eyebrow">PRODUCT OVERVIEW</span>
                <h2>
                  How this solution can <span>help you.</span>
                </h2>
              </div>

              <div className="detail-benefits-grid">
                {selectedLoan.benefits.map((benefit, index) => (
                  <div className="detail-benefit-card" key={benefit}>
                    <div className="benefit-icon">
                      <CheckCircle2 size={21} />
                    </div>
                    <span className="benefit-number">0{index + 1}</span>
                    <p>{benefit}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="eligibility-documents-section" id="loan-eligibility">
              <div className="detail-section-heading">
                <span className="services-eyebrow">GETTING STARTED</span>
                <h2>
                  What you need to <span>know.</span>
                </h2>
                <p>
                  Review the general requirements and documents commonly
                  requested for this product. Exact requirements may differ
                  between financial institutions.
                </p>
              </div>

              <div className="requirements-grid">
                <div className="requirements-card">
                  <div className="requirements-title">
                    <div className="requirements-icon">
                      <BadgeCheck size={22} />
                    </div>
                    <div>
                      <span>01 / REQUIREMENTS</span>
                      <h3>Eligibility Criteria</h3>
                    </div>
                  </div>

                  <ul>
                    {selectedLoan.eligibility.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={17} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="requirements-card">
                  <div className="requirements-title">
                    <div className="requirements-icon">
                      <FileText size={22} />
                    </div>
                    <div>
                      <span>02 / DOCUMENTATION</span>
                      <h3>Documents Required</h3>
                    </div>
                  </div>

                  <ul>
                    {selectedLoan.documents.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={17} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="detail-note">
                <ShieldCheck size={21} />
                <p>{selectedLoan.note}</p>
              </div>
            </section>

            <section className="loan-detail-cta">
              <div>
                <span>LET'S TAKE THE NEXT STEP</span>
                <h2>Have a financial goal in mind?</h2>
                <p>
                  Connect with our team to understand available options
                  and the next steps for your enquiry.
                </p>
              </div>

              <a href="/contact" className="services-light-button">
                Talk to our team <ArrowUpRight size={18} />
              </a>
            </section>

            <div className="detail-other-services">
              <h3>Explore other services</h3>
              <div>
                {loans
                  .filter((loan) => loan.id !== selectedLoan.id)
                  .slice(0, 4)
                  .map((loan) => (
                    <button key={loan.id} onClick={() => openLoan(loan)}>
                      {loan.title} <ArrowUpRight size={15} />
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <>
          <section className="services-hero">
            <div className="services-hero-overlay" />

            <div className="services-container services-hero-content">
              <span className="services-eyebrow">
                <span className="eyebrow-line" />
                FINANCIAL SOLUTIONS
              </span>

              <h1>
                Financial solutions
                <br />
                for <span>every milestone.</span>
              </h1>

              <p>
                From personal aspirations to business ambitions,
                explore financial products designed around your goals.
              </p>

              <a href="#all-loans" className="services-primary-button">
                Explore our services <ArrowRight size={18} />
              </a>

              <div className="services-hero-bottom">
                <span>PERSONAL FINANCE</span>
                <span>BUSINESS FINANCE</span>
                <span>PROPERTY FINANCE</span>
                <span>INSURANCE & CREDIT</span>
              </div>
            </div>
          </section>

          <section className="services-intro-section">
            <div className="services-container intro-grid">
              <div>
                <span className="services-eyebrow">
                  <span className="eyebrow-line" />
                  OUR SERVICES
                </span>

                <h2>
                  One place for your
                  <br />
                  <span>financial needs.</span>
                </h2>
              </div>

              <div className="intro-right">
                <p>
                  Every financial journey is different. Explore our
                  range of loan, credit and insurance solutions.
                  Select a product to understand its features,
                  general eligibility and required documents.
                </p>

                <div className="intro-points">
                  {introPoints.map((item) => (
                    <div key={item}>
                      <CheckCircle2 size={17} />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="all-loans-section" id="all-loans">
            <div className="services-container">
              <div className="all-loans-heading">
                <div>
                  <span className="services-eyebrow">
                    <span className="eyebrow-line" />
                    EXPLORE OUR PRODUCTS
                  </span>

                  <h2>
                    Find the solution
                    <span> that fits your goal.</span>
                  </h2>
                </div>

                <p>
                  Explore all 14 financial products. Select any card
                  to view its details.
                </p>
              </div>

              <div className="loan-filter">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={activeCategory === category ? "active" : ""}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="loan-cards-grid">
                {filteredLoans.map((loan, index) => {
                  const Icon = loan.icon;

                  return (
                    <article
                      className="loan-card"
                      key={loan.id}
                      onClick={() => openLoan(loan)}
                      tabIndex={0}
                      role="button"
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          openLoan(loan);
                        }
                      }}
                    >
                      <div className="loan-card-image">
                        <img src={loan.image} alt={loan.title} loading="lazy" />
                        <span className="loan-card-index">
                          {String(loans.indexOf(loan) + 1).padStart(2, "0")}
                        </span>
                        <div className="loan-card-icon">
                          <Icon size={23} />
                        </div>
                      </div>

                      <div className="loan-card-content">
                        <span className="loan-card-category">
                          {loan.category}
                        </span>

                        <h3>{loan.title}</h3>

                        <div className="loan-card-pricing">
                          <div>
                            <span>Amount / Facility</span>
                            <strong>{loan.amount}</strong>
                          </div>

                          <div>
                            <span>Rate / Pricing</span>
                            <strong>{loan.rate}</strong>
                          </div>
                        </div>

                        <p>{loan.description}</p>

                        <div className="loan-card-link">
                          View details
                          <span>
                            <ArrowUpRight size={18} />
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="services-process-section">
            <div className="services-container process-inner">
              <div className="process-heading">
                <span className="services-eyebrow">
                  <span className="eyebrow-line" />
                  SIMPLE & STRUCTURED
                </span>

                <h2>
                  A clearer path
                  <br />
                  <span>to your next step.</span>
                </h2>

                <p>
                  Our team helps you understand the process and
                  explore available financing options.
                </p>
              </div>

              <div className="process-steps">
                <div className="process-step">
                  <span>01</span>
                  <div className="process-step-icon"><Wallet size={23} /></div>
                  <h3>Share your requirement</h3>
                  <p>Tell us about your financial needs and preferred product.</p>
                </div>

                <div className="process-step">
                  <span>02</span>
                  <div className="process-step-icon"><ShieldCheck size={23} /></div>
                  <h3>Explore suitable options</h3>
                  <p>Understand available options based on your profile.</p>
                </div>

                <div className="process-step">
                  <span>03</span>
                  <div className="process-step-icon"><FileText size={23} /></div>
                  <h3>Submit documentation</h3>
                  <p>Complete the application and required documentation.</p>
                </div>

                <div className="process-step">
                  <span>04</span>
                  <div className="process-step-icon"><Clock3 size={23} /></div>
                  <h3>Application follow-up</h3>
                  <p>Follow up on the application with the relevant lender.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="services-final-cta">
            <div className="services-container final-cta-inner">
              <div>
                <span className="services-eyebrow">
                  YOUR NEXT STEP STARTS HERE
                </span>

                <h2>
                  Let's find a financial
                  <br />
                  solution that works for you.
                </h2>

                <p>
                  Speak with our team and explore available financial
                  products for your requirements.
                </p>
              </div>

              <a href="/contact" className="services-light-button">
                Get in touch <ArrowUpRight size={18} />
              </a>
            </div>
          </section>
        </>
      )}
    </main>
  );
}

export default Services;
