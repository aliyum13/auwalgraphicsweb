import React from 'react'
import { motion } from 'motion/react'
import './HowItWorks.css'
import Icon from '../Icon/Icon'

const steps = [
  { icon:'MessageCircle', num:'Step 01', title:'Tell Us What You Need',  desc:'Message us on WhatsApp, send a video brief, or place a merch order on the website.' },
  { icon:'CircleCheck', num:'Step 02', title:'Confirm & Pay',          desc:'We confirm the scope and price with you before any work starts. No surprises.' },
  { icon:'Rocket', num:'Step 03', title:'We Create & Deliver',    desc:'Designs and videos are delivered online for your review; merch is printed and delivered within Abuja.' },
]

const HowItWorks = () => (
  <section className='ag-how'>
    <div className='ag-how__header'>
      <motion.div initial={{ opacity:0,y:30 }} whileInView={{ opacity:1,y:0 }} transition={{ duration:0.6 }} viewport={{ once:true }}>
        <span className='ag-how__label'>Our Process</span>
        <h2 className='ag-how__title'>Simple Process. Serious Results.</h2>
        <p className='ag-how__sub'>Three steps from idea to finished work.</p>
      </motion.div>
    </div>

    <div className='ag-how__steps'>
      {steps.map((s,i) => (
        <motion.div
          key={i}
          className='ag-how__step'
          initial={{ opacity:0, y:30 }}
          whileInView={{ opacity:1, y:0 }}
          transition={{ duration:0.5, delay:i*0.15 }}
          viewport={{ once:true }}
        >
          <div className='ag-how__step-circle'>
            <span className='ag-how__step-icon'><Icon name={s.icon} size={26} /></span>
          </div>
          <div className='ag-how__step-num'>{s.num}</div>
          <h3 className='ag-how__step-title'>{s.title}</h3>
          <p className='ag-how__step-desc'>{s.desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
)

export default HowItWorks