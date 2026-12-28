import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import toast from 'react-hot-toast'
import '../Order/Order.css'
import Icon from '../../components/Icon/Icon'

// n8n workflow "Auwal Graphics - Video Briefs" (production webhook).
const VIDEO_WEBHOOK = import.meta.env.VITE_N8N_VIDEO_WEBHOOK || 'https://muhammadauwal.app.n8n.cloud/webhook/auwal-video-briefs'
const WHATSAPP      = '2349056314212'

const TYPES = ['Short vertical videos (Reels, TikTok, Shorts)', 'Long YouTube videos', 'Podcast clips']
const EXTRAS = ['Captions / subtitles', 'Motion graphics upgrade (+₦15,000 per video)']
const PLANS = ['Pay per video', 'Starter: 8 videos a month (₦100,000)', 'Growth: 16 videos a month (₦180,000)', 'Daily: 30 videos a month (₦300,000)', 'Not sure yet']

const makeId = () => {
  const d = new Date()
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  return `AV-${ymd}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
}

const toggle = (list, v) => list.includes(v) ? list.filter(x => x !== v) : [...list, v]

const Video = () => {
  const [types, setTypes]     = useState([TYPES[0]])
  const [extras, setExtras]   = useState([EXTRAS[0]])
  const [plan, setPlan]       = useState(PLANS[0])
  const [sending, setSending] = useState(false)
  const [doneId, setDoneId]   = useState(null)

  useEffect(() => { if (doneId) window.scrollTo({ top: 0, behavior: 'smooth' }) }, [doneId])

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!types.length) { toast.error('Choose at least one type of video.'); return }
    const f = new FormData(e.target)
    const id = makeId()
    const count = parseInt(f.get('video_count'), 10) || 0
    if (count < 1) { toast.error('Enter how many videos you need.'); return }

    const summary = [
      `New video editing brief ${id}`,
      `Plan: ${plan}`,
      `Videos: ${count} (${types.join(', ')})`,
      `Extras: ${extras.length ? extras.join(', ') : 'none'}`,
      f.get('footage_length') ? `Raw footage: ${f.get('footage_length')}` : null,
      `Footage link: ${f.get('footage_link') || 'will send later'}`,
      f.get('style_links') ? `Style examples: ${f.get('style_links')}` : null,
      f.get('brand_link') ? `Brand/channel: ${f.get('brand_link')}` : null,
      f.get('deadline') ? `Needed by: ${f.get('deadline')}` : null,
      f.get('notes') ? `Notes: ${f.get('notes')}` : null,
      `Name: ${f.get('name')}`,
      `WhatsApp: ${f.get('phone')}`,
      `Email: ${f.get('email')}`,
    ].filter(Boolean).join('\n')

    const payload = {
      order_id: id,
      submitted_at: new Date().toISOString(),
      service: 'Video Editing',
      video_types: types.join(', '),
      extras: extras.join(', '),
      plan,
      video_count: count,
      footage_length: f.get('footage_length') || '',
      footage_link: f.get('footage_link') || '',
      style_links: f.get('style_links') || '',
      brand_link: f.get('brand_link') || '',
      deadline: f.get('deadline') || '',
      notes: f.get('notes') || '',
      customer_name: f.get('name') || '',
      customer_phone: f.get('phone') || '',
      customer_email: f.get('email') || '',
      summary,
    }

    setSending(true)
    try {
      // Sent as form data, the same way as print orders (no CORS preflight).
      const body = new FormData()
      Object.entries(payload).forEach(([k, v]) => body.append(k, String(v)))
      const res = await fetch(VIDEO_WEBHOOK, { method: 'POST', body })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setDoneId(id)
      e.target.reset(); setTypes([TYPES[0]]); setExtras([...EXTRAS])
    } catch {
      toast.error("We couldn't send your brief online, so we've opened WhatsApp instead.")
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(summary)}`, '_blank', 'noopener')
      setDoneId(id)
    } finally {
      setSending(false)
    }
  }

  if (doneId) {
    return (
      <div className='ag-order page-enter'>
        <motion.div className='ag-order__done' initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
          <div className='ag-order__done-icon'><Icon name='Clapperboard' size={40} /></div>
          <h1>Brief received</h1>
          <p>Your project code is</p>
          <div className='ag-order__done-id'>{doneId}</div>
          <p>
            Save this code — you can use it with your phone number to track your project.
            We'll confirm the scope and price on WhatsApp before editing starts.
          </p>
          <div className='ag-order__done-btns'>
            <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi, I just sent video brief ${doneId}`)}`} target='_blank' rel='noreferrer' className='ag-order__btn-primary'>
              <Icon name='WhatsApp' size={16} /> Message Us About This Project
            </a>
            <Link to={`/track?code=${doneId}`} className='ag-order__btn-ghost' style={{ textDecoration:'none', textAlign:'center' }}><Icon name='Package' size={16} /> Track This Project</Link>
            <button className='ag-order__btn-ghost' onClick={() => setDoneId(null)}>Send Another Brief</button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className='ag-order page-enter'>
      <div className='ag-order__header'>
        <span className='ag-order__label'>Video Editing</span>
        <h1 className='ag-order__title'>Start a Video Project</h1>
        <p className='ag-order__sub'>
          Talking-head video editing for founders and content creators, wherever you are. Tell us what
          you need and share your footage link. We confirm the scope and price on WhatsApp before editing starts.
        </p>
        <p className='ag-order__sub' style={{ marginTop: 8 }}>
          One-off setup <strong>₦50,000</strong> · Short videos from <strong>₦18,000</strong> · Monthly plans from <strong>₦100,000</strong> ·{' '}
          <Link to='/services/video-editing#pricing' style={{ color:'#2c459d', fontWeight:600 }}>See all prices</Link>
        </p>
      </div>

      <form className='ag-order__form' onSubmit={onSubmit}>
        <section className='ag-order__card'>
          <h2><span>1</span> What do you need?</h2>
          <label className='ag-order__field-label'>Plan (every new client starts with a one-off ₦50,000 setup and a free test video)</label>
          <div className='ag-order__chips'>
            {PLANS.map(t => (
              <button type='button' key={t} aria-pressed={plan === t} className={`ag-order__chip${plan === t ? ' active' : ''}`} onClick={() => setPlan(t)}>
                {plan === t ? <Icon name='Check' size={14} /> : null} {t}
              </button>
            ))}
          </div>
          <label className='ag-order__field-label'>Type of video (choose one or more)</label>
          <div className='ag-order__chips'>
            {TYPES.map(t => (
              <button type='button' key={t} aria-pressed={types.includes(t)} className={`ag-order__chip${types.includes(t) ? ' active' : ''}`} onClick={() => setTypes(toggle(types, t))}>
                {types.includes(t) ? <Icon name='Check' size={14} /> : null} {t}
              </button>
            ))}
          </div>
          <label className='ag-order__field-label'>Extras</label>
          <div className='ag-order__chips'>
            {EXTRAS.map(t => (
              <button type='button' key={t} aria-pressed={extras.includes(t)} className={`ag-order__chip${extras.includes(t) ? ' active' : ''}`} onClick={() => setExtras(toggle(extras, t))}>
                {extras.includes(t) ? <Icon name='Check' size={14} /> : null} {t}
              </button>
            ))}
          </div>
          <div className='ag-order__row'>
            <div>
              <label className='ag-order__field-label'>How many finished videos?</label>
              <input name='video_count' type='number' min='1' inputMode='numeric' className='ag-order__input' placeholder='e.g. 8' required />
            </div>
            <div>
              <label className='ag-order__field-label'>Raw footage length (approx.)</label>
              <input name='footage_length' className='ag-order__input' placeholder='e.g. 45 minutes' />
            </div>
          </div>
        </section>

        <section className='ag-order__card'>
          <h2><span>2</span> Footage & style</h2>
          <label className='ag-order__field-label'>Footage link (Google Drive, WeTransfer or Dropbox)</label>
          <input name='footage_link' type='url' className='ag-order__input' placeholder='https://… (leave empty if you will send it later)' />
          <label className='ag-order__field-label'>Videos you like the style of (optional)</label>
          <textarea name='style_links' className='ag-order__input' rows={2} placeholder='Paste links to Reels, TikToks or YouTube videos you like' />
          <label className='ag-order__field-label'>Your brand, page or channel (optional)</label>
          <input name='brand_link' className='ag-order__input' placeholder='@yourhandle or website' />
          <label className='ag-order__field-label'>Anything else we should know?</label>
          <textarea name='notes' className='ag-order__input' rows={3} placeholder='Topic, audience, brand colours, music, things to avoid…' />
        </section>

        <section className='ag-order__card'>
          <h2><span>3</span> Your details</h2>
          <div className='ag-order__row'>
            <div>
              <label className='ag-order__field-label'>Your name</label>
              <input name='name' className='ag-order__input' placeholder='e.g. Amina Bello' required />
            </div>
            <div>
              <label className='ag-order__field-label'>WhatsApp number (with country code if outside Nigeria)</label>
              <input name='phone' type='tel' className='ag-order__input' placeholder='+234 …' required />
            </div>
          </div>
          <div className='ag-order__row'>
            <div>
              <label className='ag-order__field-label'>Email (for project updates)</label>
              <input name='email' type='email' className='ag-order__input' placeholder='you@email.com' required />
            </div>
            <div>
              <label className='ag-order__field-label'>Needed by (optional)</label>
              <input name='deadline' type='date' className='ag-order__input' />
            </div>
          </div>
        </section>

        <button type='submit' className='ag-order__submit' disabled={sending}>
          {sending ? 'Sending your brief…' : 'Send Brief →'}
        </button>
        <p className='ag-order__note'>
          You won't be charged now. Looking for clothing printing instead? <Link to='/order'>Order here</Link>.
        </p>
      </form>
    </div>
  )
}

export default Video
