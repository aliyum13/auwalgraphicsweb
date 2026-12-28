import React from 'react'
import { motion } from 'motion/react'
import './WhyUs.css'
import Icon from '../Icon/Icon'

const points = [
  { icon:'Rocket', title:'Built for Founders & Startups',        desc:'We understand what early brands need: to look credible, post consistently and stand out.' },
  { icon:'Puzzle', title:'Content, Pages & Merch in One Place',  desc:'One team to design your posts, run your pages and ads, edit your videos, animate your brand and print your merch.' },
  { icon:'Wallet', title:'Clear, Fair Prices',                   desc:'Prices are listed on every service page, and we confirm the scope before any work starts.' },
  { icon:'Zap', title:'Fast Turnaround',                       desc:'Single posts in 24–48 hours, short videos in 48–72 hours, deadlines taken seriously.' },
  { icon:'Package', title:'Track Every Project',                  desc:'Every order and video project gets a code you can track online, with updates by email.' },
  { icon:'MessageCircle', title:'Easy to Reach',                        desc:'Talk to us directly on WhatsApp, from the first message to the final file.' },
]

const WhyUs = () => (
  <section className='ag-whyus' id='why-us'>
    <div className='ag-whyus__inner'>

      {/* LEFT — branded panel with logo */}
      <motion.div
        className='ag-whyus__panel'
        initial={{ opacity:0, x:-30 }}
        whileInView={{ opacity:1, x:0 }}
        transition={{ duration:0.7 }}
        viewport={{ once:true }}
      >
        <div className='ag-whyus__panel-bg' />

        {/* Logo */}
        <div className='ag-whyus__logo-wrap'>
          {/* Replace with <img src='/logo-white.png' alt='...' style={{height:48}} /> when ready */}
          <div className='ag-whyus__logo-text'>
            <span className='blue-part'>Auwal</span>Graphics
          </div>
          <p className='ag-whyus__logo-sub'>Creative Agency · Abuja, Nigeria</p>
        </div>

        {/* Tagline */}
        <div className='ag-whyus__tagline'>
          <div className='ag-whyus__tagline-line' />
          <p>Helping founders and startups show up, online and in person.</p>
        </div>

        {/* Stats */}
        <div className='ag-whyus__stats'>
          {[['6','Services'],['Clear','Prices'],['Fast','Turnaround'],['Abuja','Based']].map(([n,l]) => (
            <div key={l} className='ag-whyus__stat'>
              <span className='ag-whyus__stat-num'>{n}</span>
              <span className='ag-whyus__stat-lbl'>{l}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* RIGHT — reasons */}
      <motion.div
        className='ag-whyus__right'
        initial={{ opacity:0, x:30 }}
        whileInView={{ opacity:1, x:0 }}
        transition={{ duration:0.7 }}
        viewport={{ once:true }}
      >
        <span className='ag-whyus__label'>Why Choose Us</span>
        <h2 className='ag-whyus__title'>Why Businesses Choose<br />Auwal Graphics</h2>

        <div className='ag-whyus__points'>
          {points.map((p, i) => (
            <motion.div
              key={i}
              className='ag-whyus__point'
              initial={{ opacity:0, y:15 }}
              whileInView={{ opacity:1, y:0 }}
              transition={{ duration:0.4, delay: i*0.07 }}
              viewport={{ once:true }}
            >
              <div className='ag-whyus__point-icon'><Icon name={p.icon} size={24} /></div>
              <div>
                <div className='ag-whyus__point-title'>{p.title}</div>
                <div className='ag-whyus__point-desc'>{p.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

    </div>
  </section>
)

export default WhyUs