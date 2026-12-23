import React from 'react'
import './TrustBar.css'

const items = [
  { icon: '🚀',   label: 'For Founders & Startups' },
  { icon: '📱',   label: 'Social Media Design' },
  { icon: '📈',   label: 'Social Media Management' },
  { icon: '🎯',   label: 'Meta Ads Management' },
  { icon: '🎬',   label: 'Video Editing' },
  { icon: '✨',   label: 'Motion Graphics' },
  { icon: '👕',   label: 'Print on Demand Merch' },
  { icon: '📦',   label: 'Track Every Project' },
]

const TrustBar = () => {
  const doubled = [...items, ...items]
  return (
    <div className='ag-trust'>
      <div className='ag-trust__track'>
        {doubled.map((item, i) => (
          <span key={i} className='ag-trust__item'>
            <span className='ag-trust__num'>{item.num || item.icon}</span>
            <span className='ag-trust__label'>{item.label}</span>
            <span className='ag-trust__sep'>•</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default TrustBar