// import {useState} from 'react'
// import {Link,useSearchParams} from 'react-router-dom'
// import {ArrowRight,CheckCircle2,Mail,Phone,MapPin,Info,Copy,Send} from 'lucide-react'
// import {Button,PageBanner,Reveal,SectionIntro} from '../components/UI'
// import {config} from '../config'
// import {services} from '../services'
// export default function Contact(){
//   const [params]=useSearchParams()
//   const initialService=services.some(s=>s.slug===params.get('service'))?params.get('service'):''
//   const [form,setForm]=useState({name:'',phone:'',email:'',service:initialService,message:'',consent:false})
//   const [status,setStatus]=useState('idle'),[error,setError]=useState(''),[copied,setCopied]=useState(false)
//   const update=e=>{const {name,value,type,checked}=e.target;setForm(f=>({...f,[name]:type==='checkbox'?checked:value}));if(status!=='sending'){setStatus('idle');setError('');setCopied(false)}}
//   const selectedLabel=services.find(s=>s.slug===form.service)?.title||'General enquiry'
//   const enquiryText=()=>['Name: '+form.name,'Phone: '+form.phone,'Email: '+(form.email||'Not provided'),'Service: '+selectedLabel,'Message: '+(form.message||'Not provided')].join('\n')
//   async function submit(e){
//     e.preventDefault(); if(status==='sending')return
//     setError('');setCopied(false)
//     if(form.name.trim().length<2||form.phone.replace(/\D/g,'').length<10||!/^\+?[0-9 ()-]{10,19}$/.test(form.phone)){setError('Please enter your name and a valid phone number.');return}
//     if(!form.consent){setError('Please confirm that we may contact you about your enquiry.');return}
//     if(!config.endpoint){setStatus('draft');return}
//     setStatus('sending')
//     try{
//       const response=await fetch(config.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...form,name:form.name.trim(),service:selectedLabel}),signal:AbortSignal.timeout(15000)})
//       if(!response.ok)throw new Error('Request failed')
//       setStatus('success');setForm({name:'',phone:'',email:'',service:'',message:'',consent:false})
//     }catch{setStatus('idle');setError('We could not confirm delivery. Your details remain in this form. Please try again or contact Fingrow using the listed channels.')}
//   }
//   async function copy(){try{await navigator.clipboard.writeText(enquiryText());setCopied(true)}catch{setError('Copy is unavailable in this browser. Please select and copy the draft text below.')}}
//   return <><PageBanner label="Contact Us" title={params.get('apply')?'Start your financing enquiry.':'Let’s talk about your next step.'} description="Share your goals and questions. We’ll help you understand the enquiry process."/><section className="section contact-section"><div className="container contact-grid"><Reveal><SectionIntro eyebrow="GET IN TOUCH" title="How can we help?"/><p className="body-copy">Use the enquiry form to prepare your requirement, or contact Fingrow through the verified channels when available.</p><div className="contact-methods"><div><span className="icon-tile"><Mail size={22}/></span><div><h3>Email</h3>{config.email?<a href={'mailto:'+config.email}>{config.email}</a>:<p>To be confirmed</p>}</div></div><div><span className="icon-tile"><Phone size={22}/></span><div><h3>Phone</h3>{config.phone?<a href={'tel:'+config.phone}>{config.phone}</a>:<p>To be confirmed</p>}</div></div><div><span className="icon-tile"><MapPin size={22}/></span><div><h3>Office</h3><p>{config.address||'Address to be confirmed'}</p></div></div></div><div className="notice"><Info size={21}/><p>Please do not share Aadhaar, PAN, passwords, OTPs, bank account details or sensitive documents in this form.</p></div></Reveal><Reveal className="form-panel"><h2>Tell us about your requirement</h2><p>Fields marked * are required.</p>{!config.endpoint&&<div className="notice demo-notice"><Info size={19}/><p>Preview mode: the enquiry channel is not connected. You may prepare a draft, but nothing will be submitted.</p></div>}<form onSubmit={submit}><div className="form-grid"><label>Full name *<input name="name" autoComplete="name" value={form.name} onChange={update} required maxLength={100} placeholder="Your name"/></label><label>Phone number *<input name="phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={update} required maxLength={20} placeholder="+91"/></label><label className="full-field">Email address<input name="email" type="email" autoComplete="email" value={form.email} onChange={update} maxLength={150} placeholder="you@example.com"/></label><label className="full-field">Interested in<select name="service" value={form.service} onChange={update}><option value="">General enquiry</option>{services.map(s=><option value={s.slug} key={s.slug}>{s.title}</option>)}</select></label><label className="full-field">Tell us a little more<textarea name="message" rows="4" value={form.message} onChange={update} maxLength={1000} placeholder="Describe your financing requirement without sensitive information."/></label></div><label className="consent"><input type="checkbox" name="consent" checked={form.consent} onChange={update} required/><span>I agree that Fingrow may contact me about this enquiry. See the <Link to="/privacy">privacy notice</Link>.</span></label>{error&&<p role="alert" className="form-error">{error}</p>}<Button type="submit" disabled={status==='sending'} className="form-submit">{status==='sending'?'Sending…':config.endpoint?'Submit enquiry':'Prepare enquiry draft'} <ArrowRight size={19}/></Button></form>{status==='success'&&<div className="form-result" role="status"><CheckCircle2 size={25}/><div><strong>Enquiry accepted.</strong><p>Your enquiry was accepted by the configured service. This is not a loan application approval.</p></div></div>}{status==='draft'&&<div className="form-result draft-result" role="status"><div><strong>Draft prepared — not sent.</strong><pre>{enquiryText()}</pre><div className="draft-actions"><Button secondary type="button" onClick={copy}><Copy size={16}/>{copied?'Copied':'Copy draft'}</Button>{config.email&&<a className="text-link" href={'mailto:'+config.email+'?subject='+encodeURIComponent('Fingrow enquiry')+'&body='+encodeURIComponent(enquiryText())}>Open email draft <Send size={16}/></a>}</div></div></div>}</Reveal></div></section></>
// }

// import { useState } from 'react'
// import { Link, useSearchParams } from 'react-router-dom'
// import {
//   ArrowRight,
//   CheckCircle2,
//   Mail,
//   Phone,
//   MapPin,
//   Info,
//   Copy,
//   Send,
// } from 'lucide-react'

// import { Button, PageBanner, Reveal, SectionIntro } from '../components/UI'
// import { config } from '../config'
// import { services } from '../services'

// export default function Contact() {
//   const [params] = useSearchParams()

//   const initialService = services.some(
//     s => s.slug === params.get('service')
//   ) ? params.get('service') : ''

//   const initialForm = {
//     name: '',
//     phone: '',
//     email: '',
//     occupation: '',
//     cibil: '',
//     loanAmount: '',
//     service: initialService,
//     message: '',
//     consent: false,
//   }

//   const [form, setForm] = useState(initialForm)
//   const [status, setStatus] = useState('idle')
//   const [error, setError] = useState('')
//   const [copied, setCopied] = useState(false)

//   const update = e => {
//     const { name, value, type, checked } = e.target

//     setForm(f => ({
//       ...f,
//       [name]: type === 'checkbox' ? checked : value,
//     }))

//     if (status !== 'sending') {
//       setStatus('idle')
//       setError('')
//       setCopied(false)
//     }
//   }

//   const selectedLabel =
//     services.find(s => s.slug === form.service)?.title || 'General enquiry'

//   const enquiryText = () => [
//     'Fingrow Financial Solutions - Enquiry',
//     '',
//     'Name: ' + form.name,
//     'Mobile Number: ' + form.phone,
//     'Email ID: ' + (form.email || 'Not provided'),
//     'Occupation: ' + form.occupation,
//     'CIBIL Score: ' + (form.cibil || 'Not provided'),
//     'Loan Amount: ' + form.loanAmount,
//     'Loan Type: ' + selectedLabel,
//     'Message: ' + (form.message || 'Not provided'),
//   ].join('\n')

//   async function submit(e) {
//     e.preventDefault()

//     if (status === 'sending') return

//     setError('')
//     setCopied(false)

//     if (
//       form.name.trim().length < 2 ||
//       form.phone.replace(/\D/g, '').length < 10 ||
//       !/^\+?[0-9 ()-]{10,19}$/.test(form.phone)
//     ) {
//       setError('Please enter your name and a valid mobile number.')
//       return
//     }

//     if (!form.consent) {
//       setError('Please confirm that we may contact you about your enquiry.')
//       return
//     }

//     if (!config.endpoint) {
//       setStatus('draft')
//       return
//     }

//     setStatus('sending')

//     try {
//       const response = await fetch(config.endpoint, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           ...form,
//           name: form.name.trim(),
//           service: selectedLabel,
//         }),
//         signal: AbortSignal.timeout(15000),
//       })

//       if (!response.ok) throw new Error('Request failed')

//       setStatus('success')
//       setForm(initialForm)
//     } catch {
//       setStatus('idle')
//       setError(
//         'We could not confirm delivery. Your details remain in this form. Please try again or contact Fingrow.'
//       )
//     }
//   }

//   async function copy() {
//     try {
//       await navigator.clipboard.writeText(enquiryText())
//       setCopied(true)
//     } catch {
//       setError('Copy is unavailable in this browser. Please select and copy the draft text.')
//     }
//   }

//   return (
//     <>
//       <PageBanner
//         label="Contact Us"
//         title={
//           params.get('apply')
//             ? 'Start your financing enquiry.'
//             : 'Let’s talk about your next step.'
//         }
//         description="Share your requirements with us. Our team will help you explore suitable financial solutions."
//       />

//       <section className="section contact-section">
//         <div className="container contact-grid">

//           <Reveal>
//             <SectionIntro
//               eyebrow="GET IN TOUCH"
//               title="How can we help?"
//             />

//             <p className="body-copy">
//               Tell us about your financial requirements. Our team will
//               get in touch to understand your needs and guide you
//               through the available options.
//             </p>

//             <div className="contact-methods">
//               <div>
//                 <span className="icon-tile"><Mail size={22} /></span>
//                 <div>
//                   <h3>Email</h3>
//                   {config.email ? (
//                     <a href={'mailto:' + config.email}>{config.email}</a>
//                   ) : (
//                     <p>To be confirmed</p>
//                   )}
//                 </div>
//               </div>

//               <div>
//                 <span className="icon-tile"><Phone size={22} /></span>
//                 <div>
//                   <h3>Phone</h3>
//                   {config.phone ? (
//                     <a href={'tel:' + config.phone}>{config.phone}</a>
//                   ) : (
//                     <p>To be confirmed</p>
//                   )}
//                 </div>
//               </div>

//               <div>
//                 <span className="icon-tile"><MapPin size={22} /></span>
//                 <div>
//                   <h3>Office</h3>
//                   <p>
//                     No. 35, 1st Cross, 2nd Sector,
//                     HSR Layout, Bengaluru – 560102,
//                     Karnataka, India.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="notice">
//               <Info size={21} />
//               <p>
//                 Please do not share Aadhaar, PAN, passwords, OTPs,
//                 bank account details or sensitive documents in this form.
//               </p>
//             </div>
//           </Reveal>

//           <Reveal className="form-panel">
//             <h2>Enquiry Form</h2>
//             <p>Share your details and financing requirement.</p>

//             {!config.endpoint && (
//               <div className="notice demo-notice">
//                 <Info size={19} />
//                 <p>
//                   Preview mode: the enquiry channel is not connected.
//                   You can prepare a draft, but it will not be submitted.
//                 </p>
//               </div>
//             )}

//             <form onSubmit={submit}>
//               <div className="form-grid">

//                 <label>
//                   Name *
//                   <input
//                     name="name"
//                     autoComplete="name"
//                     value={form.name}
//                     onChange={update}
//                     required
//                     maxLength={100}
//                     placeholder="Enter your full name"
//                   />
//                 </label>

//                 <label>
//                   Mobile Number *
//                   <input
//                     name="phone"
//                     type="tel"
//                     inputMode="tel"
//                     autoComplete="tel"
//                     value={form.phone}
//                     onChange={update}
//                     required
//                     maxLength={20}
//                     placeholder="+91 XXXXX XXXXX"
//                   />
//                 </label>

//                 <label className="full-field">
//                   Email ID
//                   <input
//                     name="email"
//                     type="email"
//                     autoComplete="email"
//                     value={form.email}
//                     onChange={update}
//                     maxLength={150}
//                     placeholder="Enter your email address"
//                   />
//                 </label>

//                 <label>
//                   Occupation *
//                   <select
//                     name="occupation"
//                     value={form.occupation}
//                     onChange={update}
//                     required
//                   >
//                     <option value="">Select occupation</option>
//                     <option value="Salaried">Salaried</option>
//                     <option value="Self Employed">Self Employed</option>
//                     <option value="Business Owner">Business Owner</option>
//                     <option value="Professional">Professional</option>
//                     <option value="Farmer">Farmer</option>
//                     <option value="Student">Student</option>
//                     <option value="Other">Other</option>
//                   </select>
//                 </label>

//                 <label>
//                   CIBIL Score
//                   <input
//                     name="cibil"
//                     type="number"
//                     min="300"
//                     max="900"
//                     value={form.cibil}
//                     onChange={update}
//                     placeholder="e.g. 750"
//                   />
//                 </label>

//                 <label>
//                   Loan Amount Required *
//                   <input
//                     name="loanAmount"
//                     value={form.loanAmount}
//                     onChange={update}
//                     required
//                     maxLength={50}
//                     placeholder="e.g. ₹10,00,000"
//                   />
//                 </label>

//                 <label>
//                   Interested In
//                   <select
//                     name="service"
//                     value={form.service}
//                     onChange={update}
//                   >
//                     <option value="">General enquiry</option>
//                     {services.map(s => (
//                       <option value={s.slug} key={s.slug}>
//                         {s.title}
//                       </option>
//                     ))}
//                   </select>
//                 </label>

//                 <label className="full-field">
//                   Additional Message
//                   <textarea
//                     name="message"
//                     rows="4"
//                     value={form.message}
//                     onChange={update}
//                     maxLength={1000}
//                     placeholder="Tell us more about your financial requirement."
//                   />
//                 </label>
//               </div>

//               <label className="consent">
//                 <input
//                   type="checkbox"
//                   name="consent"
//                   checked={form.consent}
//                   onChange={update}
//                   required
//                 />
//                 <span>
//                   I agree that Fingrow may contact me about this enquiry.
//                   See the <Link to="/privacy">privacy notice</Link>.
//                 </span>
//               </label>

//               {error && (
//                 <p role="alert" className="form-error">{error}</p>
//               )}

//               <Button
//                 type="submit"
//                 disabled={status === 'sending'}
//                 className="form-submit"
//               >
//                 {status === 'sending'
//                   ? 'Sending…'
//                   : config.endpoint
//                     ? 'Submit Enquiry'
//                     : 'Prepare Enquiry Draft'}
//                 <ArrowRight size={19} />
//               </Button>
//             </form>

//             {status === 'success' && (
//               <div className="form-result" role="status">
//                 <CheckCircle2 size={25} />
//                 <div>
//                   <strong>Enquiry accepted.</strong>
//                   <p>
//                     Your enquiry was accepted by the configured service.
//                     This is not a loan approval.
//                   </p>
//                 </div>
//               </div>
//             )}

//             {status === 'draft' && (
//               <div className="form-result draft-result" role="status">
//                 <div>
//                   <strong>Draft prepared — not sent.</strong>
//                   <pre>{enquiryText()}</pre>

//                   <div className="draft-actions">
//                     <Button secondary type="button" onClick={copy}>
//                       <Copy size={16} />
//                       {copied ? 'Copied' : 'Copy draft'}
//                     </Button>

//                     {config.email && (
//                       <a
//                         className="text-link"
//                         href={
//                           'mailto:' + config.email +
//                           '?subject=' + encodeURIComponent('Fingrow enquiry') +
//                           '&body=' + encodeURIComponent(enquiryText())
//                         }
//                       >
//                         Open email draft <Send size={16} />
//                       </a>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             )}
//           </Reveal>

//         </div>
//       </section>
//     </>
//   )
// }

import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Info,
} from 'lucide-react'

import { Button, PageBanner, Reveal, SectionIntro } from '../components/UI'
import { config } from '../config'
import { services } from '../services'

export default function Contact() {
  const [params] = useSearchParams()

  const initialService = services.some(
    s => s.slug === params.get('service')
  ) ? params.get('service') : ''

  const initialForm = {
    name: '',
    phone: '',
    email: '',
    occupation: '',
    cibil: '',
    loanAmount: '',
    service: initialService,
    message: '',
    consent: false,
  }

  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const update = e => {
    const { name, value, type, checked } = e.target

    setForm(f => ({
      ...f,
      [name]: type === 'checkbox' ? checked : value,
    }))

    if (status !== 'sending') {
      setStatus('idle')
      setError('')
    }
  }

  const selectedLabel =
    services.find(s => s.slug === form.service)?.title || 'General enquiry'

  const enquiryText = () => [
    'Fingrow Financial Solutions - Enquiry',
    '',
    'Name: ' + form.name,
    'Mobile Number: ' + form.phone,
    'Email ID: ' + (form.email || 'Not provided'),
    'Occupation: ' + form.occupation,
    'CIBIL Score: ' + (form.cibil || 'Not provided'),
    'Loan Amount: ' + form.loanAmount,
    'Loan Type: ' + selectedLabel,
    'Message: ' + (form.message || 'Not provided'),
  ].join('\n')

  async function submit(e) {
    e.preventDefault()

    if (status === 'sending') return

    setError('')

    if (
      form.name.trim().length < 2 ||
      form.phone.replace(/\D/g, '').length < 10 ||
      !/^\+?[0-9 ()-]{10,19}$/.test(form.phone)
    ) {
      setError('Please enter your name and a valid mobile number.')
      return
    }

    if (!form.consent) {
      setError('Please confirm that we may contact you about your enquiry.')
      return
    }

    const whatsappNumber = '919900413438'
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiryText())}`

    window.location.href = whatsappUrl
  }

  return (
    <>
      <PageBanner
        label="Contact Us"
        title={
          params.get('apply')
            ? 'Start your financing enquiry.'
            : 'Let’s talk about your next step.'
        }
        description="Share your requirements with us. Our team will help you explore suitable financial solutions."
      />

      <section className="section contact-section">
        <div className="container contact-grid">

          <Reveal>
            <SectionIntro
              eyebrow="GET IN TOUCH"
              title="How can we help?"
            />

            <p className="body-copy">
              Tell us about your financial requirements. Our team will
              get in touch to understand your needs and guide you
              through the available options.
            </p>

            <div className="contact-methods">
              <div>
                <span className="icon-tile"><Mail size={22} /></span>
                <div>
                  <h3>Email</h3>
                  {config.email ? (
                    <a href={'mailto:' + config.email}>{config.email}</a>
                  ) : (
                    <p>hr.careers@fingrowfinance.in</p>
                  )}
                </div>
              </div>

              <div>
                <span className="icon-tile"><Phone size={22} /></span>
                <div>
                  <h3>Phone</h3>
                  {config.phone ? (
                    <a href={'tel:' + config.phone}>{config.phone}</a>
                  ) : (
                    <p>9900413438</p>
                  )}
                </div>
              </div>

              <div>
                <span className="icon-tile"><MapPin size={22} /></span>
                <div>
                  <h3>Office</h3>
                  <p>
                    No. 35, 1st Cross, 2nd Sector,
                    HSR Layout, Bengaluru – 560102,
                    Karnataka, India.
                  </p>
                </div>
              </div>
            </div>

            <div className="notice">
              <Info size={21} />
              <p>
                Please do not share Aadhaar, PAN, passwords, OTPs,
                bank account details or sensitive documents in this form.
              </p>
            </div>
          </Reveal>

          <Reveal className="form-panel">
            <h2>Enquiry Form</h2>
            <p>Share your details and financing requirement.</p>

            <form onSubmit={submit}>
              <div className="form-grid">

                <label>
                  Name *
                  <input
                    name="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={update}
                    required
                    maxLength={100}
                    placeholder="Enter your full name"
                  />
                </label>

                <label>
                  Mobile Number *
                  <input
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={update}
                    required
                    maxLength={20}
                    placeholder="+91 XXXXX XXXXX"
                  />
                </label>

                <label className="full-field">
                  Email ID
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={update}
                    maxLength={150}
                    placeholder="Enter your email address"
                  />
                </label>

                <label>
                  Occupation *
                  <select
                    name="occupation"
                    value={form.occupation}
                    onChange={update}
                    required
                  >
                    <option value="">Select occupation</option>
                    <option value="Salaried">Salaried</option>
                    <option value="Self Employed">Self Employed</option>
                    <option value="Business Owner">Business Owner</option>
                    <option value="Professional">Professional</option>
                    <option value="Farmer">Farmer</option>
                    <option value="Student">Student</option>
                    <option value="Other">Other</option>
                  </select>
                </label>

                <label>
                  CIBIL Score
                  <input
                    name="cibil"
                    type="number"
                    min="300"
                    max="900"
                    value={form.cibil}
                    onChange={update}
                    placeholder="e.g. 750"
                  />
                </label>

                <label>
                  Loan Amount Required *
                  <input
                    name="loanAmount"
                    value={form.loanAmount}
                    onChange={update}
                    required
                    maxLength={50}
                    placeholder="e.g. ₹10,00,000"
                  />
                </label>

                <label>
                  Interested In
                  <select
                    name="service"
                    value={form.service}
                    onChange={update}
                  >
                    <option value="">General enquiry</option>
                    {services.map(s => (
                      <option value={s.slug} key={s.slug}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="full-field">
                  Additional Message
                  <textarea
                    name="message"
                    rows="4"
                    value={form.message}
                    onChange={update}
                    maxLength={1000}
                    placeholder="Tell us more about your financial requirement."
                  />
                </label>
              </div>

              <label className="consent">
                <input
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={update}
                  required
                />
                <span>
                  I agree that Fingrow may contact me about this enquiry.
                  See the <Link to="/privacy">privacy notice</Link>.
                </span>
              </label>

              {error && (
                <p role="alert" className="form-error">{error}</p>
              )}

              <Button type="submit" className="form-submit">
                Send Enquiry on WhatsApp
                <ArrowRight size={19} />
              </Button>
            </form>

          </Reveal>

        </div>
      </section>
    </>
  )
}
