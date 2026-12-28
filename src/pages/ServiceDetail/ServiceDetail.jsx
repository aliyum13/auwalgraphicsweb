import React, { useEffect } from 'react'
import { useParams, Link, useNavigate, Navigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { servicesData } from '../../assets/assets'
import CtaLink from '../../components/CtaLink'
import './ServiceDetail.css'
import Icon from '../../components/Icon/Icon'

const ServiceDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const svc = servicesData.find(s => s.id === id)
  const others = servicesData.filter(s => s.id !== id).slice(0, 3)

  useEffect(() => { window.scrollTo(0, 0) }, [id])

  // Old service links (web design, branding, etc.) now point to clothing printing
  if (!svc) return <Navigate to={`/services/${servicesData[0].id}`} replace />

  return (
    <div className='ag-svc-detail page-enter'>

      {/* ── HERO — background image via inline style ── */}
      <div
        className='ag-svc-detail__hero'
        style={{
          backgroundImage: svc.heroImage
            ? `linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.65) 60%, rgba(0,0,0,0.88) 100%), url("${svc.heroImage}")`
            : 'linear-gradient(135deg, #0d1a4a, #2c459d)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Back button */}
        <div className='ag-svc-detail__back-wrap'>
          <button className='ag-svc-detail__back' onClick={() => navigate(-1)}>← Back</button>
        </div>

        {/* Hero content */}
        <motion.div
          className='ag-svc-detail__hero-content'
          initial={{ opacity:0, y:30 }}
          animate={{ opacity:1, y:0 }}
          transition={{ duration:0.6 }}
        >
          <div className='ag-svc-detail__hero-tag'><Icon name={svc.icon} size={16} /> Service</div>
          <h1 className='ag-svc-detail__hero-title'>{svc.title}</h1>
          <p className='ag-svc-detail__hero-tagline'>{svc.tagline}</p>
          {svc.turnaround && <span className='ag-svc-detail__turnaround'>⏱ Turnaround: {svc.turnaround}</span>}
        </motion.div>
      </div>

      <div className='ag-svc-detail__body'>

        {/* Overview + Includes */}
        <div className='ag-svc-detail__overview'>
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.5 }}>
            <span className='ag-svc-detail__section-label'>About This Service</span>
            <h2 className='ag-svc-detail__section-title'>What We Deliver</h2>
            <p className='ag-svc-detail__desc'>{svc.fullDescription}</p>
            {svc.whoFor && <p className='ag-svc-detail__desc'>{svc.whoFor}</p>}
          </motion.div>
          <motion.div
            className='ag-svc-detail__includes'
            initial={{ opacity:0,x:20 }} whileInView={{ opacity:1,x:0 }}
            viewport={{ once:true }} transition={{ duration:0.5, delay:0.2 }}
          >
            <h3>What is Included</h3>
            <ul>
              {svc.includes.map((item,i) => (
                <li key={i}>
                  <span className='ag-svc-detail__includes-check'><Icon name='Check' size={14} /></span>
                  {item}
                </li>
              ))}
            </ul>
            <hr className='ag-svc-detail__includes-divider' />
            <CtaLink cta={svc.cta} className='ag-svc-detail__quote-btn' />
          </motion.div>
        </div>

        {/* Gallery */}
        {svc.gallery.length > 0 && <div className='ag-svc-detail__gallery'>
          <span className='ag-svc-detail__section-label'>Sample Work</span>
          <h2 className='ag-svc-detail__section-title' style={{ marginBottom:28 }}>Work Examples</h2>
          <div className='ag-svc-detail__gallery-grid'>
            {svc.gallery.map((img,i) => (
              <motion.div key={i} className='ag-svc-detail__gallery-img'
                initial={{ opacity:0, scale:0.96 }} whileInView={{ opacity:1, scale:1 }}
                viewport={{ once:true }} transition={{ duration:0.4, delay:i*0.08 }}>
                <img src={img} alt={`${svc.title} sample ${i+1}`} />
              </motion.div>
            ))}
          </div>
          <p className='ag-svc-detail__gallery-note'>* Sample visuals. Your actual project will feature your brand.</p>
        </div>}

        {/* Pricing */}
        {svc.pricing && (
          <div className='ag-svc-detail__pricing' id='pricing'>
            <span className='ag-svc-detail__section-label'>Pricing</span>
            <h2 className='ag-svc-detail__section-title' style={{ marginBottom:24 }}>Simple, Clear Prices</h2>
            <div className='ag-price__single'>
              {svc.pricing.single.map(p => (
                <div key={p.name} className='ag-price__row'>
                  <div><div className='ag-price__name'>{p.name}</div><div className='ag-price__detail'>{p.detail}</div></div>
                  <div className='ag-price__amount'>{p.price}</div>
                </div>
              ))}
            </div>
            {svc.pricing.packages.length > 0 && <h3 className='ag-price__sub'>Monthly packages</h3>}
            {svc.pricing.packages.length > 0 && <div className='ag-price__packages'>
              {svc.pricing.packages.map(p => (
                <div key={p.name} className={`ag-price__pkg${p.featured ? ' featured' : ''}`}>
                  {p.featured && <span className='ag-price__tag'>Most popular</span>}
                  <div className='ag-price__pkg-name'>{p.name}</div>
                  <div className='ag-price__pkg-amount'>{p.price}<span>/month</span></div>
                  <div className='ag-price__detail'>{p.detail}</div>
                  <div className='ag-price__note'>{p.note}</div>
                  <CtaLink cta={svc.cta} className='ag-price__btn'>Choose {p.name}</CtaLink>
                </div>
              ))}
            </div>}
            <ul className='ag-price__terms'>
              {svc.pricing.terms.map(t => <li key={t}><Icon name='Check' size={14} /> {t}</li>)}
            </ul>
          </div>
        )}

        {/* Process */}
        <div className='ag-svc-detail__process'>
          <span className='ag-svc-detail__section-label'>How It Works</span>
          <h2 className='ag-svc-detail__section-title' style={{ marginBottom:36 }}>Our Process</h2>
          <div className='ag-svc-detail__process-grid'>
            {svc.process.map((step,i) => (
              <motion.div key={i} initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }}
                viewport={{ once:true }} transition={{ duration:0.4, delay:i*0.1 }}>
                <div className='ag-svc-detail__process-num'>{step.step}</div>
                <div className='ag-svc-detail__process-bar' />
                <div className='ag-svc-detail__process-title'>{step.title}</div>
                <p className='ag-svc-detail__process-desc'>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div className='ag-svc-detail__cta'
          initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.6 }}>
          <h2>Ready to Get Started?</h2>
          <p>{svc.cta.text}</p>
          <div className='ag-svc-detail__cta-btns'>
            <CtaLink cta={svc.cta} className='ag-svc-detail__cta-btn-wa' />
            <Link to='/#contact-us' className='ag-svc-detail__cta-btn-msg'><Icon name='Mail' size={16} /> Send a Message</Link>
          </div>
        </motion.div>

        {/* Other services */}
        {others.length > 0 && <div>
          <h2 className='ag-svc-detail__others-title'>Explore Other Services</h2>
          <div className='ag-svc-detail__others-grid'>
            {others.map(s => (
              <Link key={s.id} to={`/services/${s.id}`} className='ag-svc-detail__other-card'>
                <div className='ag-svc-detail__other-icon'><Icon name={s.icon} size={24} /></div>
                <div className='ag-svc-detail__other-name'>{s.title}</div>
                <p className='ag-svc-detail__other-desc'>{s.description.slice(0,80)}…</p>
                <span className='ag-svc-detail__other-link'>Learn More →</span>
              </Link>
            ))}
          </div>
        </div>}

      </div>
    </div>
  )
}

export default ServiceDetail