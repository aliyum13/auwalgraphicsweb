import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { servicesData } from '../../assets/assets'
import CtaLink from '../CtaLink'
import './Services.css'
import Icon from '../Icon/Icon'

// "From" price shown on each card = pricing.from if set, else the first single price listed.
const fromPrice = (svc) => svc.pricing?.from || svc.pricing?.single?.[0]?.price

const Services = () => (
  <section className='ag-services' id='services'>
    <div className='ag-services__header'>
      <motion.div initial={{ opacity:0,y:30 }} whileInView={{ opacity:1,y:0 }} transition={{ duration:0.6 }} viewport={{ once:true }}>
        <span className='ag-services__label'>Our Services</span>
        <h2 className='ag-services__title'>Everything Your Brand Needs<br />to Show Up</h2>
        <p className='ag-services__sub'>Design, page management, ads, video and motion for your content, and merch for your team and community.</p>
      </motion.div>
    </div>

    <div className='ag-services__overview'>
      {servicesData.map((svc, i) => (
        <motion.div
          key={svc.id}
          id={svc.id}
          className='ag-services__svc'
          initial={{ opacity:0, y:30 }}
          whileInView={{ opacity:1, y:0 }}
          transition={{ duration:0.5, delay: i * 0.08 }}
          viewport={{ once:true }}
        >
          <div className='ag-services__svc-top'>
            <div className='ag-services__icon'><Icon name={svc.icon} size={26} /></div>
            <span className='ag-services__svc-num'>0{i + 1}</span>
          </div>
          <h3 className='ag-services__svc-title'>{svc.title}</h3>
          <p className='ag-services__card-desc'>{svc.description}</p>
          <ul className='ag-services__svc-list'>
            {svc.products.slice(0, 4).map(p => <li key={p.title}><Icon name='Check' size={14} /> {p.title}</li>)}
          </ul>
          {fromPrice(svc)
            ? <p className='ag-services__svc-price'>From <strong>{fromPrice(svc)}</strong>{svc.pricing?.fromSuffix || ''}</p>
            : <p className='ag-services__svc-price'>Price confirmed on WhatsApp</p>}
          <div className='ag-services__svc-btns'>
            <CtaLink cta={svc.cta} className='ag-services__block-btn' />
            <Link to={`/services/${svc.id}`} className='ag-services__block-link'>Details & prices →</Link>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
)

export default Services
