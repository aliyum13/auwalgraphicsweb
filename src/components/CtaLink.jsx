import React from 'react'
import { Link } from 'react-router-dom'

// A service call-to-action: an internal page (cta.to) or WhatsApp/external (cta.href).
const CtaLink = ({ cta, className, style, children }) =>
  cta.href
    ? <a href={cta.href} target='_blank' rel='noreferrer' className={className} style={style}>{children ?? cta.label}</a>
    : <Link to={cta.to} className={className} style={style}>{children ?? cta.label}</Link>

export default CtaLink
