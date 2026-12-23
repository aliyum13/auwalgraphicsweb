// ============================================================
// AuwalGraphics — assets.js  (complete data file)
// ============================================================
import founderPhoto from './founder image.jpeg'

export const servicesData = [
  {
    id: 'social-media-design',
    title: 'Social Media Design',
    tagline: 'Posts That Make Founders and Startups Look the Part',
    icon: '📱',
    heroImage: null,
    description: 'Scroll-stopping posts, carousels and stories for founders and startups, designed to match your brand.',
    fullDescription: 'We design the posts your brand needs to show up consistently on Instagram, LinkedIn, X and Facebook: single posts and flyers, educational carousels, and story sets. Every design follows your brand colours and fonts, and is delivered ready to post.',
    whoFor: 'Built for founders, startups and personal brands who want to post consistently and look professional, without hiring a full-time designer.',
    includes: [
      'Single Posts & Flyers',
      'Carousels (5–7 Slides)',
      'Story Sets',
      'Designs Sized for Each Platform',
      'Your Brand Colours & Fonts',
      'Monthly Content Packages',
    ],
    products: [
      { icon: '🖼️', title: 'Posts & Flyers', description: 'Announcements, offers, quotes and event flyers in your brand style.' },
      { icon: '📚', title: 'Carousels', description: 'Educational and storytelling carousels that people save and share.' },
      { icon: '📲', title: 'Story Sets', description: 'Sets of 3 stories for launches, promos and updates.' },
      { icon: '📅', title: 'Monthly Packages', description: 'A steady flow of posts every month, planned with you.' },
    ],
    process: [
      { step: '01', title: 'Tell Us What You Need', desc: 'Message us on WhatsApp with your brand, the posts you need and any content or ideas.' },
      { step: '02', title: 'Confirm & Pay', desc: 'We confirm the scope and price before work starts.' },
      { step: '03', title: 'We Design', desc: 'We design your posts and send them for your review.' },
      { step: '04', title: 'Review & Post', desc: 'Request changes, then receive final files ready to post.' },
    ],
    gallery: [],
    turnaround: 'Single posts 24–48 hours · Carousels 2 days',
    color: 'from-slate-900 to-[#2c459d]',
    pricing: {
      single: [
        { name: 'Single post / flyer', detail: 'One design, sized for your platform', price: '₦10,000' },
        { name: 'Carousel', detail: '5–7 slides', price: '₦25,000' },
        { name: 'Story set', detail: '3 stories', price: '₦12,000' },
      ],
      packages: [
        { name: 'Starter', detail: '12 posts per month, including 2 carousels', price: '₦110,000', note: 'For brands starting to post consistently' },
        { name: 'Growth', detail: '20 posts per month, including 4 carousels', price: '₦170,000', note: 'For brands posting most days', featured: true },
        { name: 'Founder Content Pack', detail: '20 posts + 8 short edited videos per month', price: '₦260,000', note: 'Design + video editing together' },
      ],
      terms: [
        '2 rounds of changes per design',
        'Full payment before work starts (50% upfront on monthly packages)',
      ],
    },
    cta: { href: 'https://wa.me/2349056314212?text=Hi%20Auwal%20Graphics%2C%20I%27d%20like%20social%20media%20design%20for%20my%20brand.', label: '💬 Start on WhatsApp', text: 'Message us on WhatsApp with what you need. We will confirm the scope and price before work starts.' },
  },
  {
    id: 'social-media-management',
    title: 'Social Media Management',
    tagline: 'We Run Your Pages, You Run Your Business',
    icon: '📈',
    heroImage: null,
    description: 'We plan, create, post and reply on your social media every month, and send you a report on what is working.',
    fullDescription: 'Posting consistently is hard when you are building a business. We take your pages off your plate: a monthly content plan, designed posts and short videos, posting on schedule, replies to comments and DMs, and a monthly report showing your growth and what to do next. We manage Instagram, TikTok, Facebook, LinkedIn and X.',
    whoFor: 'Built for founders, startups and small businesses who know they should be posting consistently but do not have the time or the team to do it.',
    includes: [
      'Monthly Content Plan & Calendar',
      'Designed Posts (and Short Videos on Growth & Pro)',
      'Posting & Scheduling',
      'Replies to Comments & DMs',
      'Monthly Performance Report',
      'Instagram, TikTok, Facebook, LinkedIn & X',
    ],
    products: [
      { icon: '🗓️', title: 'Content Plan & Calendar', description: 'A monthly plan of what to post, when and why.' },
      { icon: '📤', title: 'Posting & Scheduling', description: 'We post on your accounts at the right times, every week.' },
      { icon: '💬', title: 'Comments & DMs', description: 'We reply to your followers so no customer is left waiting.' },
      { icon: '📊', title: 'Monthly Report', description: 'Followers, reach and engagement, and what we will do next.' },
    ],
    process: [
      { step: '01', title: 'Free Chat on WhatsApp', desc: 'Tell us about your business, your goals and the platforms you use.' },
      { step: '02', title: 'Pick a Package & Onboard', desc: 'Choose a package, pay the first month and give us access to your pages.' },
      { step: '03', title: 'Plan & Create', desc: 'We send your monthly content plan for approval, then create the posts.' },
      { step: '04', title: 'Post, Reply & Report', desc: 'We post, reply to comments and DMs, and send your report every month.' },
    ],
    gallery: [],
    turnaround: '',
    color: 'from-slate-900 to-[#2c459d]',
    pricing: {
      fromSuffix: ' a month',
      single: [
        { name: 'Management only', detail: 'You provide the content; we plan, post, reply and report. Per platform, per month', price: '₦60,000' },
      ],
      packages: [
        { name: 'Starter', detail: '1 platform · 12 designed posts per month · posting, replies & monthly report', price: '₦150,000', note: 'For brands starting to post consistently' },
        { name: 'Growth', detail: '2 platforms · 16 posts + 4 short videos per month · posting, replies & monthly report', price: '₦250,000', note: 'For brands ready to grow', featured: true },
        { name: 'Pro', detail: '3 platforms · 20 posts + 8 short videos per month · replies including weekends · monthly report', price: '₦380,000', note: 'For brands that want full coverage' },
      ],
      terms: [
        'Every package includes a monthly content plan, posting, replies to comments & DMs and a monthly report',
        'Minimum 3 months',
        'Paid monthly in advance',
        'Paid ads are not included (see Meta Ads Management)',
      ],
    },
    cta: { href: 'https://wa.me/2349056314212?text=Hi%20Auwal%20Graphics%2C%20I%27d%20like%20you%20to%20manage%20my%20social%20media.', label: '💬 Start on WhatsApp', text: 'Message us on WhatsApp about your business and goals. We will recommend a package and get you started.' },
  },
  {
    id: 'meta-ads-management',
    title: 'Meta Ads Management',
    tagline: 'Facebook & Instagram Ads, Set Up and Managed for You',
    icon: '🎯',
    heroImage: null,
    description: 'We set up and manage your Facebook and Instagram ad campaigns every month, and send you a report on how they are doing.',
    fullDescription: 'Running ads on Facebook and Instagram takes time to set up and watch properly. We set up your campaigns in Meta Ads Manager, choose who sees your ads, keep an eye on them every week and adjust them, then send you a monthly report. You pay your ad budget straight to Meta from your own ad account, so you always see exactly what is spent. Our fee is separate.',
    whoFor: 'Built for founders, startups and small businesses who want to run Facebook and Instagram ads but do not have the time to set them up and manage them.',
    includes: [
      'Campaign Setup in Meta Ads Manager',
      'Audience Targeting',
      'Weekly Monitoring & Adjustments',
      'Monthly Report',
      'Facebook & Instagram',
      'Ad Budget Paid by You Directly to Meta',
    ],
    products: [
      { icon: '🛠️', title: 'Campaign Setup', description: 'We set up your campaigns in Meta Ads Manager on your own ad account.' },
      { icon: '🎯', title: 'Audience Targeting', description: 'We choose who sees your ads based on your customers and goals.' },
      { icon: '🔍', title: 'Weekly Monitoring', description: 'We check your campaigns every week and adjust them.' },
      { icon: '📊', title: 'Monthly Report', description: 'What you spent, what it got you, and what we will do next.' },
    ],
    process: [
      { step: '01', title: 'Free Chat on WhatsApp', desc: 'Tell us about your business, your goal and the budget you want to spend on ads.' },
      { step: '02', title: 'Pick a Package & Give Access', desc: 'Choose a package, pay the setup and first month, and add us to your Meta ad account.' },
      { step: '03', title: 'Set Up & Launch', desc: 'We build your campaigns and launch them once you approve.' },
      { step: '04', title: 'Monitor & Report', desc: 'We check and adjust your campaigns every week and send your report every month.' },
    ],
    gallery: [],
    turnaround: '',
    color: 'from-slate-900 to-[#2c459d]',
    pricing: {
      from: '₦80,000',
      fromSuffix: ' a month',
      single: [
        { name: 'Campaign setup', detail: 'One-off fee when you start: ad account check, audience setup and your first campaign built', price: '₦50,000' },
      ],
      packages: [
        { name: 'Starter', detail: '1 campaign on Facebook & Instagram · weekly monitoring & adjustments · monthly report', price: '₦80,000', note: 'For brands starting with ads' },
        { name: 'Growth', detail: 'Up to 3 campaigns on Facebook & Instagram · weekly monitoring & adjustments · monthly report', price: '₦150,000', note: 'For brands running several offers', featured: true },
      ],
      terms: [
        'One-off setup fee of ₦50,000, plus the monthly package',
        'Minimum 3 months',
        'Your ad budget is paid by you directly to Meta from your own ad account. It is not included in our fee',
        'Separate from Social Media Management',
      ],
    },
    cta: { href: 'https://wa.me/2349056314212?text=Hi%20Auwal%20Graphics%2C%20I%27d%20like%20you%20to%20manage%20my%20Facebook%20and%20Instagram%20ads.', label: '💬 Start on WhatsApp', text: 'Message us on WhatsApp about your business, your goal and your ad budget. We will recommend a package and get you started.' },
  },
  {
    id: 'video-editing',
    title: 'Talking-Head Video Editing',
    tagline: 'You Record. We Edit. You Post.',
    icon: '🎬',
    heroImage: null,
    description: 'Editing for founders and content creators who talk to camera — short vertical clips, long YouTube videos and podcast clips, with captions and motion text.',
    fullDescription: 'Record yourself talking to camera on your phone or camera, send us the footage, and we turn it into polished videos ready to post. We cut the pauses and mistakes, add captions, zooms, B-roll and motion text, and export in the right format for each platform. Clients can be anywhere — everything happens online.',
    whoFor: 'Built for founders, business owners, coaches and content creators who want to show up consistently on Instagram, TikTok, YouTube and LinkedIn without spending hours editing.',
    includes: [
      'Short Vertical Videos (Reels, TikTok, Shorts)',
      'Long YouTube Videos',
      'Podcast Clips',
      'Captions & Subtitles',
      'B-roll, Zooms & Motion Text',
      'Clean Cuts: Pauses and Mistakes Removed',
      'Export Sized for Each Platform',
    ],
    products: [
      { icon: '📱', title: 'Short Vertical Videos', description: 'Reels, TikToks and YouTube Shorts cut from your talking-head footage, built to hold attention.' },
      { icon: '🎞️', title: 'Long YouTube Videos', description: 'Full-length talking-head videos edited clean and paced for YouTube.' },
      { icon: '🎙️', title: 'Podcast Clips', description: 'The best moments of your podcast or interview turned into shareable clips.' },
      { icon: '💬', title: 'Captions & Subtitles', description: 'Readable on-screen captions, so your videos work with the sound off.' },
      { icon: '✨', title: 'B-roll, Zooms & Motion Text', description: 'Cutaways, punch-in zooms and animated text that keep viewers watching.' },
      { icon: '🌍', title: 'For Clients Anywhere', description: 'Send your footage by Google Drive or WeTransfer from anywhere in Nigeria or abroad.' },
    ],
    process: [
      { step: '01', title: 'Send Your Brief', desc: 'Fill in the video brief and share your footage by Google Drive, WeTransfer or Dropbox link.' },
      { step: '02', title: 'Confirm & Pay', desc: 'We confirm the scope and price on WhatsApp before editing starts.' },
      { step: '03', title: 'We Edit', desc: 'We cut, caption and polish your videos and send you a draft to review.' },
      { step: '04', title: 'Review & Deliver', desc: 'Tell us what to change, then receive your final files ready to post.' },
    ],
    gallery: [],
    turnaround: 'Short videos 48–72 hours · Long videos 3–5 days',
    pricing: {
      single: [
        { name: 'Short vertical video', detail: 'Reels, TikTok, Shorts · up to 90 seconds', price: '₦18,000' },
        { name: 'Long YouTube video', detail: 'Up to 15 minutes final length · +₦20,000 per extra 10 minutes', price: '₦50,000' },
        { name: 'Podcast clips', detail: '5 clips from one episode · single clip ₦12,000', price: '₦50,000' },
        { name: 'Heavy B-roll & motion graphics', detail: 'Add-on, per video', price: '+₦5,000' },
      ],
      packages: [
        { name: 'Starter', detail: '8 short videos per month', price: '₦120,000', note: '₦15,000 per video' },
        { name: 'Growth', detail: '16 short videos per month', price: '₦220,000', note: '₦13,750 per video', featured: true },
        { name: 'Creator Pro', detail: '12 short videos + 2 long YouTube videos per month', price: '₦260,000', note: 'Best for YouTubers & podcasters' },
      ],
      terms: [
        'Captions and zooms included in every video',
        '2 rounds of changes per video',
        'Full payment before editing starts (50% upfront on monthly packages)',
      ],
    },
    color: 'from-slate-900 to-[#2c459d]',
    cta: { to: '/video', label: '🎬 Start a Video Project', text: 'Send your brief and footage link. We will confirm the scope and price on WhatsApp before editing starts.' },
  },
  {
    id: 'motion-graphics',
    title: 'Motion Graphics',
    tagline: 'Make Your Brand Move',
    icon: '✨',
    heroImage: null,
    description: 'Animated posts, logo animations, YouTube intros and short promo or explainer clips.',
    fullDescription: 'Motion catches the eye on a busy feed. We animate your posts, bring your logo to life, create intros and outros for your YouTube channel, and produce short promo or explainer clips from your script.',
    whoFor: 'Built for founders and startups launching products, raising awareness or building a recognisable brand on social media and YouTube.',
    includes: [
      'Animated Social Media Posts',
      'Logo Animation',
      'YouTube Intros & Outros',
      'Promo & Explainer Clips (30–60s)',
      'Exports for Each Platform',
    ],
    products: [
      { icon: '🎞️', title: 'Animated Posts', description: 'Short animated posts that stand out in the feed.' },
      { icon: '🔷', title: 'Logo Animation', description: 'Your logo brought to life for videos, ads and intros.' },
      { icon: '▶️', title: 'YouTube Intros & Outros', description: 'Branded openers and end screens for your channel.' },
      { icon: '🚀', title: 'Promo & Explainer Clips', description: '30–60 second clips that explain your product or launch.' },
    ],
    process: [
      { step: '01', title: 'Tell Us What You Need', desc: 'Message us on WhatsApp with your idea, script or examples you like.' },
      { step: '02', title: 'Confirm & Pay', desc: 'We confirm the scope and price before work starts.' },
      { step: '03', title: 'We Animate', desc: 'We create the animation and send you a draft to review.' },
      { step: '04', title: 'Review & Deliver', desc: 'Request changes, then receive final files ready to use.' },
    ],
    gallery: [],
    turnaround: '3–7 days',
    color: 'from-slate-900 to-[#2c459d]',
    pricing: {
      single: [
        { name: 'Animated post', detail: 'Up to 15 seconds', price: '₦25,000' },
        { name: 'YouTube intro or outro', detail: 'One branded intro or end screen', price: '₦30,000' },
        { name: 'Logo animation', detail: 'Up to 10 seconds', price: '₦40,000' },
        { name: 'Promo or explainer clip', detail: '30–60 seconds, from your script', price: '₦120,000' },
      ],
      packages: [],
      terms: [
        '2 rounds of changes',
        'Full payment before work starts',
      ],
    },
    cta: { href: 'https://wa.me/2349056314212?text=Hi%20Auwal%20Graphics%2C%20I%27d%20like%20motion%20graphics%20for%20my%20brand.', label: '💬 Start on WhatsApp', text: 'Message us on WhatsApp with your idea or script. We will confirm the scope and price before work starts.' },
  },
  {
    id: 'clothing-printing',
    title: 'Print on Demand Merch',
    tagline: 'Your Design, Printed When You Order — No Minimum, No Stock',
    icon: '👕',
    heroImage: '/bms-hero.png',
    description: 'Custom T-shirts, polos, hoodies and more — printed on demand with your design, one piece or many.',
    fullDescription: 'Auwal Graphics is a print on demand clothing business. Nothing sits in a warehouse: you choose the clothing, send your design, and we print it only after you order. Order a single custom T-shirt or a full batch for your brand, team or event, and we deliver it to you anywhere in Abuja.',
    includes: [
      'Custom T-Shirts',
      'Branded Polo Shirts',
      'Hoodies & Sweatshirts',
      'Staff & Corporate Uniforms',
      'Event, Church & Mosque Shirts',
      'Campaign & Political Shirts',
      'School, Club & Team Wear',
      'Design Help If You Don\'t Have Artwork',
    ],
    products: [
      { icon: '👕', title: 'Custom T-Shirts', description: 'Your design on a quality T-shirt, printed when you order — even just one.' },
      { icon: '🎽', title: 'Branded Polo Shirts', description: 'Professional branded polos for staff, teams and corporate events.' },
      { icon: '🧥', title: 'Hoodies & Sweatshirts', description: 'Printed hoodies and sweatshirts for brands, schools, clubs and crews.' },
      { icon: '👔', title: 'Uniforms & Corporate Wear', description: 'Consistent branded clothing that makes your team look organised and professional.' },
      { icon: '🎉', title: 'Event & Campaign Shirts', description: 'Shirts for weddings, conferences, religious events, launches and campaigns.' },
      { icon: '🛍️', title: 'Sell Your Own Merch', description: 'Creators and brands: drop your designs and order only what you\'ve sold — no stock to hold.' },
    ],
    process: [
      { step: '01', title: 'Place Your Order', desc: 'Choose the clothing, colour, sizes and upload your design on our order page.' },
      { step: '02', title: 'Confirm & Pay', desc: 'We confirm your order and price on WhatsApp, send a mockup if needed, and you pay.' },
      { step: '03', title: 'Printed on Demand', desc: 'Your clothing is printed only for your order — nothing pre-made.' },
      { step: '04', title: 'Delivery', desc: 'Delivered to your address within Abuja.' },
    ],
    gallery: [
      '/bms-1.png',
      '/bms-2.png',
      '/bms-3.png',
    ],
    turnaround: '2 – 7 days',
    color: 'from-slate-900 to-[#2c459d]',
    whoFor: 'Whether you are a startup building from scratch, an established business looking to grow, or an organisation planning an event — print on demand means you order exactly what you need, when you need it.',
    cta: { to: '/order', label: '👕 Start Your Order', text: 'Upload your design and place your order. We will confirm the price on WhatsApp before anything is printed.' },
  },
]

export const portfolioData = []

export const testimonialsData = [
  {
    text: 'Professional and incredibly fast. My brand now looks like a top-tier company. Every design they delivered exceeded expectations. Auwal Graphics is absolutely the real deal.',
    name: 'Adamu Kabiru',
    business: 'Fashion Brand, Abuja',
    initials: 'AK',
  },
  {
    text: 'Best printing quality I have ever used in Abuja. My event banners and branded shirts came out perfect. Will definitely work with them again and again.',
    name: 'Fatima Mohammed',
    business: 'Event Planner, Abuja',
    initials: 'FM',
  },
]

export const faqData = [
  {
    q: 'What does Auwal Graphics do?',
    a: 'We are a creative agency for founders and startups. We offer social media design, social media management, Meta (Facebook & Instagram) ads management, talking-head video editing, motion graphics, and print on demand merch (branded shirts, caps and hoodies delivered within Abuja).',
  },
  {
    q: 'Can you manage our social media pages for us?',
    a: 'Yes. We plan your content, create posts (and short videos on Growth and Pro), post on your pages, reply to comments and DMs, and send a monthly report. Packages start at ₦150,000 per month for one platform, with a 3-month minimum. Paid ads are not included, but we offer Meta ads management separately.',
  },
  {
    q: 'Can you run Facebook and Instagram ads for us?',
    a: 'Yes. We set up and manage your Meta ad campaigns, check and adjust them every week, and send a monthly report. Packages start at ₦80,000 per month plus a one-off ₦50,000 setup, with a 3-month minimum. You pay your ad budget directly to Meta from your own ad account.',
  },
  {
    q: 'How do I start a social media design or motion graphics project?',
    a: 'Message us on WhatsApp with what you need. We confirm the scope and price before work starts. Prices are listed on each service page.',
  },
  {
    q: 'Do you edit videos too?',
    a: 'Yes. We edit talking-head videos for founders and content creators: short vertical videos (Reels, TikTok, Shorts), long YouTube videos and podcast clips, with captions, B-roll, zooms and motion text. Clients can be anywhere — send your brief and footage link on our Video Editing page.',
  },
  {
    q: 'What does print on demand mean?',
    a: 'We don\'t keep ready-made stock. Every piece is printed only after you order it, with your design. That means no minimum order and nothing wasted.',
  },
  {
    q: 'Can I order just one shirt?',
    a: 'Yes! You can order a single custom T-shirt or a full batch for your team, event or brand.',
  },
  {
    q: 'How do I order merch?',
    a: 'Go to the order page, pick the clothing, colour and sizes, upload your design and send. We confirm your order and price on WhatsApp before printing.',
  },
  {
    q: 'I don\'t have a design. Can you help?',
    a: 'Yes. Tick "I need design help" on the order form, describe your idea, and we will prepare the artwork and send you a mockup to approve.',
  },
  {
    q: 'How do I track my order?',
    a: 'Go to the Track Order page and enter your order code (for example AG-261124-ABCD) and the phone number you ordered with. You will see where your order is: received, confirmed, printing, ready, out for delivery or delivered.',
  },
  {
    q: 'How long does an order take?',
    a: 'Most orders are printed and delivered within 2 – 7 days depending on quantity. Add your deadline on the order form if it is urgent.',
  },
  {
    q: 'Where do you deliver?',
    a: 'We currently deliver within Abuja (FCT). We are adding print partners in more states, and will announce new locations as we expand.',
  },
]

// ── SINGLE founderData export (duplicate removed, photo uses the import) ──
export const founderData = {
  name: 'Muhammad Auwal Ali',
  title: 'Founder & Creative Director — Auwal Graphics',
  tagline: 'Graphic Designer • Web Developer • Brand Strategist',
  bio: 'I am a multi-skilled creative professional based in Abuja, Nigeria, with deep expertise in graphic design, web development, and brand strategy. I founded Auwal Graphics to help Nigerian businesses access world-class creative services at accessible prices.',
  bio2: 'Every project starts with a simple question: what does this business actually need? Not just a logo or a website — but a visual solution that helps them attract customers, build trust, and grow. That business-first approach is what sets my work apart.',
  photo: founderPhoto, // ← uses the import at the top of this file
  skills: [
    { name: 'Graphic Design', level: 95, icon: '🎨' },
    { name: 'Web Development', level: 85, icon: '💻' },
    { name: 'Brand Identity', level: 92, icon: '💡' },
    { name: 'Print Production', level: 88, icon: '🖨️' },
    { name: 'UI/UX Design', level: 80, icon: '📐' },
    { name: 'Creative Strategy', level: 90, icon: '🧠' },
  ],
  tools: [
    { name: 'Figma', icon: '🎨' },
    { name: 'Photoshop', icon: '🖌️' },
    { name: 'Illustrator', icon: '✒️' },
    { name: 'InDesign', icon: '📐' },
    { name: 'Canva Pro', icon: '⚡' },
    { name: 'WordPress', icon: '🌐' },
    { name: 'HTML/CSS', icon: '💻' },
    { name: 'React', icon: '⚛️' },
    { name: 'Webflow', icon: '🔷' },
    { name: 'Framer', icon: '🚀' },
  ],
  availableFor: [
    'Full-time Remote Design Roles',
    'Contract & Freelance Projects',
    'Agency Collaborations',
    'Web Design Gigs',
    'Long-term Brand Partnerships',
    'Creative Consulting',
  ],
  socials: {
    whatsapp: 'https://wa.me/2349056314212',
    email: 'auwalgraphicsinfo@gmail.com',
    instagram: 'https://instagram.com/auwal.graphics',
    linkedin: 'https://linkedin.com/in/',
    behance: 'https://behance.net/',
    twitter: 'https://twitter.com/',
  },
  timeline: [
    { year: '2019', title: 'Started as a Graphic Designer', desc: 'Began creating logos, flyers, and social media graphics for businesses in Abuja.' },
    { year: '2020', title: 'Expanded into Branding', desc: 'Started delivering complete brand identity systems for growing Nigerian businesses.' },
    { year: '2021', title: 'Entered the Printing Industry', desc: 'Added print production — becoming a one-stop design and print solution.' },
    { year: '2022', title: 'Learned Web Development', desc: 'Acquired web design and development skills, building websites and landing pages.' },
    { year: '2023', title: 'Founded Auwal Graphics', desc: 'Launched the full creative agency serving businesses across Nigeria.' },
    { year: '2024+', title: 'Building & Growing', desc: 'Expanding services, growing the team, serving more Nigerian brands.' },
  ],
}

export const contactInfo = {
  phone: '+234 901 590 6190',
  whatsapp: '+234 905 631 4212',
  email: 'auwalgraphicsinfo@gmail.com',
  address: 'wuse zone 4 fabdal plaza, suite: 211 Nigeria',
  socials: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/auwal.graphics',
    twitter: 'https://twitter.com/',
    linkedin: 'https://linkedin.com/',
    youtube: 'https://youtube.com/',
  },
}
