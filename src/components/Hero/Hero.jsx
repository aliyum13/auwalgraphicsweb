import React from 'react'
import { motion } from 'motion/react'
import './Hero.css'
import Icon from '../Icon/Icon'

const badges = ['For Founders & Startups', 'Design · Management · Video', 'Print on Demand Merch', 'Abuja Based']

const Hero = ({ openPopup }) => (
  <div className='ag-hero' id='hero'>
    <div className='ag-hero__glow-1' />
    <div className='ag-hero__glow-2' />

    <div className='ag-hero__inner'>

      {/* ── LEFT ── */}
      <motion.div
        className='ag-hero__left'
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className='ag-hero__eyebrow'>
          <span className='ag-hero__eyebrow-dot' />
          Creative Agency · Abuja
        </div>

        <h1 className='ag-hero__title'>
          We Help Founders<br />
          <span className='highlight'>Show Up</span><br />
          Online & in Person.
        </h1>

        <p className='ag-hero__sub'>
          A creative agency for founders and startups: social media design and management,
          Meta ads, video editing and motion graphics, plus print on demand merch delivered within Abuja.
        </p>

        <div className='ag-hero__btns'>
          <button className='ag-hero__btn-primary' onClick={openPopup}>
            <Icon name='LayoutGrid' size={16} /> See Our Services
          </button>
          <a className='ag-hero__btn-outline' href='https://wa.me/2349056314212?text=Hi%20Auwal%20Graphics%2C%20I%27d%20like%20to%20start%20a%20project.' target='_blank' rel='noreferrer'>
            <Icon name='WhatsApp' size={16} /> Talk to Us <Icon name='ArrowRight' size={16} />
          </a>
        </div>

        <p className='ag-hero__trust'>
          <span className='ag-hero__trust-check'><Icon name='Check' size={14} /></span>
          One team for your content and your merch
        </p>
      </motion.div>

      {/* ── RIGHT ── */}
      <motion.div
        className='ag-hero__right'
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className='ag-hero__mockup-grid'>

          {/* Website mockup */}
          <div className='ag-hero__mockup-card web full'>
            <div>
              <div className='ag-hero__mock-bar' />
              <div className='ag-hero__mock-bar short' />
              <div className='ag-hero__mock-lines'>
                <div className='ag-hero__mock-line' />
                <div className='ag-hero__mock-line w60' />
                <div className='ag-hero__mock-line w40' />
              </div>
            </div>
            <p className='ag-hero__mock-label'><Icon name='Smartphone' size={14} /> Social Media Design</p>
          </div>

          {/* Print mockup */}
          <div className='ag-hero__mockup-card print'>
            <div className='ag-hero__mock-icon'><Icon name='Clapperboard' size={28} /></div>
            <p className='ag-hero__mock-label'><Icon name='Clapperboard' size={14} /> Video Editing</p>
          </div>

          {/* Social mockup */}
          <div className='ag-hero__mockup-card social'>
            <div className='ag-hero__mock-icon'><Icon name='Sparkles' size={28} /></div>
            <div>
              <div className='ag-hero__mock-stats'>
                <span className='ag-hero__mock-pill'>Motion</span>
                <span className='ag-hero__mock-pill'>Merch</span>
              </div>
              <p className='ag-hero__mock-label' style={{ marginTop: 6 }}><Icon name='Sparkles' size={14} /> Motion & <Icon name='Shirt' size={14} /> Merch</p>
            </div>
          </div>
        </div>

        {/* Floating badges */}
        <div className='ag-hero__badges'>
          {badges.map((b, i) => (
            <motion.div
              key={b}
              className='ag-hero__badge'
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
            >
              <span className='ag-hero__badge-dot' />
              {b}
            </motion.div>
          ))}
        </div>
      </motion.div>

    </div>
  </div>
)

export default Hero