import React from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon/Icon'

// A service call-to-action: an internal page (cta.to) or WhatsApp/external (cta.href).
const CtaLink = ({ cta, className, style, children }) => {
  const label = <>{cta.icon && <Icon name={cta.icon} size={16} />} {cta.label}</>
  return   cta.href
    ? <a href={cta.href} target='_blank' rel='noreferrer' className={className} style={style}>{children ?? label}</a>
    : <Link to={cta.to} className={className} style={style}>{children ?? label}</Link>
}

export default CtaLink
