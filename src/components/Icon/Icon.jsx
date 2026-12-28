import React from 'react'
import {
  ArrowRight, Atom, Brain, Briefcase, Brush, Building2, CalendarDays, ChartColumn, Check, CircleCheck, Clapperboard, FileText, Film, GalleryVerticalEnd, Globe, Handshake, Hexagon, Image, Laptop, Layers, LayoutGrid, Lightbulb, Mail, MapPin, MessageCircle, Mic, Moon, Package, Palette, PartyPopper, PenTool, Phone, Play, Printer, Puzzle, Rocket, Ruler, Search, Send, Shirt, ShoppingBag, Smartphone, Sparkles, Star, Sun, Target, TrendingUp, TriangleAlert, Truck, Upload, User, Wallet, Wrench, X, Zap,
} from 'lucide-react'

// Only the icons the site uses, so the bundle stays small. Add a name here when you use a new icon.
const L = { ArrowRight, Atom, Brain, Briefcase, Brush, Building2, CalendarDays, ChartColumn, Check, CircleCheck, Clapperboard, FileText, Film, GalleryVerticalEnd, Globe, Handshake, Hexagon, Image, Laptop, Layers, LayoutGrid, Lightbulb, Mail, MapPin, MessageCircle, Mic, Moon, Package, Palette, PartyPopper, PenTool, Phone, Play, Printer, Puzzle, Rocket, Ruler, Search, Send, Shirt, ShoppingBag, Smartphone, Sparkles, Star, Sun, Target, TrendingUp, TriangleAlert, Truck, Upload, User, Wallet, Wrench, X, Zap }

// Brand marks Lucide doesn't ship. Simple outline versions that follow currentColor.
const WhatsApp = ({ size = 18, strokeWidth = 2, ...p }) => (
  <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={strokeWidth} strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' {...p}>
    <path d='M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.6l-4.5.9z' />
    <path d='M9 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c.6 1.2 1.5 2.1 2.7 2.7l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.2.6-.6.8-.6.3-1.5.4-2.5 0-2-.8-3.8-2.6-4.6-4.6-.4-1-.3-1.9 0-2.5z' />
  </svg>
)
const Instagram = ({ size = 18, strokeWidth = 2, ...p }) => (
  <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={strokeWidth} strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' {...p}>
    <rect x='3' y='3' width='18' height='18' rx='5' /><circle cx='12' cy='12' r='4' /><circle cx='17.5' cy='6.5' r='0.6' fill='currentColor' />
  </svg>
)

const CUSTOM = { WhatsApp, Instagram }

// <Icon name='Clapperboard' size={20} />  — any Lucide icon name, or WhatsApp / Instagram.
const Icon = ({ name, size = 18, strokeWidth = 2, className = '', ...rest }) => {
  const C = CUSTOM[name] || L[name]
  if (!C) return null
  return <C size={size} strokeWidth={strokeWidth} className={`ag-icon ${className}`.trim()} aria-hidden='true' {...rest} />
}

export default Icon
