import React from 'react'
import { motion } from 'motion/react'
import './CTABanner.css'
import Icon from '../Icon/Icon'

const CTABanner = ({ openPopup }) => (
  <section className='ag-cta'>
    <div className='ag-cta__pattern' />
    <motion.div
      className='ag-cta__inner'
      initial={{ opacity:0, y:30 }}
      whileInView={{ opacity:1, y:0 }}
      transition={{ duration:0.7 }}
      viewport={{ once:true }}
    >
      <h2 className='ag-cta__title'>Ready to Show Up Better?</h2>
      <p className='ag-cta__sub'>
        Social media design, video editing, motion graphics and merch for
        founders and startups. Tell us what you need.
      </p>
      <div className='ag-cta__btns'>
        <button onClick={openPopup} className='ag-cta__btn-wa' style={{ border:'none', cursor:'pointer', fontFamily:'inherit' }}>
          <Icon name='LayoutGrid' size={16} /> See Our Services
        </button>
        <a href='tel:+2349015906190' className='ag-cta__btn-call'>
          <Icon name='Phone' size={16} /> Call Now
        </a>
      </div>
    </motion.div>
  </section>
)

export default CTABanner