import React from 'react'
import { motion } from 'motion/react'
import Icon from './Icon/Icon'

const trustItems = [
  { num: '200+', label: 'Projects Delivered' },
  { num: '100+', label: 'Happy Clients' },
  { icon: 'Building2', label: 'Abuja Based' },
  { icon: 'Zap', label: 'Fast Turnaround' },
  { icon: 'Truck', label: 'Delivery Across Abuja' },
  
  
]

const TrustBar = () => {
  // Duplicate items for seamless loop
  const items = [.  { icon: 'Rocket',   label: 'For Founders & Startups' },
  { icon: 'Smartphone',   label: 'Social Media Design' },
  { icon: 'Clapperboard',   label: 'Video Editing' },
  { icon: 'Sparkles',   label: 'Motion Graphics' },
  { icon: 'Shirt',   label: 'Print on Demand Merch' },
  { icon: 'Package',   label: 'Track Every Project' },
]

  return (
    <div className='bg-primary py-4 overflow-hidden'>
      <div className='flex whitespace-nowrap animate-marquee'>
        {items.map((item, i) => (
          <span key={i} className='inline-flex items-center gap-2 px-10'>
            <span className='font-extrabold text-[#f0b429] text-lg' style={{ fontFamily: 'Syne, sans-serif' }}>
              {item.num || <Icon name={item.icon} size={20} />}
            </span>
            <span className='text-white/80 text-sm font-medium'>{item.label}</span>
            <span className='text-white/25 mx-4 text-lg'>•</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default TrustBar