import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { servicesData } from '../../assets/assets'
import './Services.css'

const intro = {
  'clothing-printing': { label: 'Service 1 · Print on Demand', title: 'Custom Clothing, Printed When You Order', sub: 'Pick the clothing, send your design, and we print it only when you order. Delivered within Abuja.' },
  'video-editing':     { label: 'Service 2 · Video Editing',   title: 'Talking-Head Videos, Edited for You',     sub: 'For founders and content creators. You record, we edit — for clients anywhere. Short videos from ₦18,000.' },
}

const Services = () => (
  <section className='ag-services' id='services'>
    <div className='ag-services__header'>
      <motion.div initial={{ opacity:0,y:30 }} whileInView={{ opacity:1,y:0 }} transition={{ duration:0.6 }} viewport={{ once:true }}>
        <span className='ag-services__label'>Our Services</span>
        <h2 className='ag-services__title'>Print on Demand<br />& Video Editing</h2>
        <p className='ag-services__sub'>Two ways we help your brand show up: on clothing people wear, and in videos people watch.</p>
      </motion.div>
    </div>

    {servicesData.map(svc => {
      const t = intro[svc.id] || { label: svc.title, title: svc.tagline, sub: svc.description }
      return (
        <div key={svc.id} id={svc.id} className='ag-services__block'>
          <div className='ag-services__block-head'>
            <span className='ag-services__label'>{t.label}</span>
            <h3 className='ag-services__block-title'>{t.title}</h3>
            <p className='ag-services__sub'>{t.sub}</p>
          </div>
          <div className='ag-services__grid'>
            {svc.products.map((item, i) => (
              <motion.div
                key={item.title}
                className='ag-services__card'
                initial={{ opacity:0, y:30 }}
                whileInView={{ opacity:1, y:0 }}
                transition={{ duration:0.5, delay: i * 0.08 }}
                viewport={{ once:true }}
              >
                <div className='ag-services__icon'>{item.icon}</div>
                <h3 className='ag-services__card-title'>{item.title}</h3>
                <p className='ag-services__card-desc'>{item.description}</p>
                <Link to={svc.cta.to} className='ag-services__learn'>
                  {svc.id === 'video-editing' ? 'Start a Project →' : 'Order Now →'}
                </Link>
              </motion.div>
            ))}
          </div>
          <div className='ag-services__block-cta'>
            <Link to={svc.cta.to} className='ag-services__block-btn'>{svc.cta.label}</Link>
            <Link to={`/services/${svc.id}`} className='ag-services__block-link'>How it works →</Link>
          </div>
        </div>
      )
    })}
  </section>
)

export default Services
