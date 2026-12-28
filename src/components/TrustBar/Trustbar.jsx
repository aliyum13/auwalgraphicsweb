import React from 'react'
import './TrustBar.css'
import Icon from '../Icon/Icon'

const items = [
  { icon: 'Rocket',   label: 'For Founders & Startups' },
  { icon: 'Smartphone',   label: 'Social Media Design' },
  { icon: 'TrendingUp',   label: 'Social Media Management' },
  { icon: 'Target',   label: 'Meta Ads Management' },
  { icon: 'Clapperboard',   label: 'Video Editing' },
  { icon: 'Sparkles',   label: 'Motion Graphics' },
  { icon: 'Shirt',   label: 'Print on Demand Merch' },
  { icon: 'Package',   label: 'Track Every Project' },
]

const TrustBar = () => {
  const doubled = [...items, ...items]
  return (
    <div className='ag-trust'>
      <div className='ag-trust__track'>
        {doubled.map((item, i) => (
          <span key={i} className='ag-trust__item'>
            <span className='ag-trust__num'>{item.num || <Icon name={item.icon} size={20} />}</span>
            <span className='ag-trust__label'>{item.label}</span>
            <span className='ag-trust__sep'>•</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default TrustBar