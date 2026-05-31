/**
 * ╔══════════════════════════════════════════════════════╗
 *   SITE CONFIG — YAHAN SE SARA DATA CHANGE KARO
 *   File: site-config.js
 * ╚══════════════════════════════════════════════════════╝
 *
 *  Koi bhi text quotes ke andar badlo — website
 *  automatically update ho jaayegi.
 *  Coding ki zaroorat nahi.
 */

const SITE_CONFIG = {

  /* ─────────────────────────────────────────
     BRAND
  ───────────────────────────────────────── */
  brand: {
    name: "BroStudio",        // Agency ka naam
    tagline: "Creative",         // Naam ke baad likhna (Agency / Studio / Labs)
    logo_letter: "⚡",          // Logo mein dikhne wala letter
    copyright_year: "2025",
  },

  /* ─────────────────────────────────────────
     NAVBAR
  ───────────────────────────────────────── */
  navbar: {
    links: [
      { label: "Services",  href: "#services"  },
      { label: "Work",      href: "#work"      },
      { label: "Pricing",   href: "#pricing"   },
      { label: "Contact",   href: "#contact"   },
    ],
    cta_text: "Start a Project",
    cta_href: "#contact",
  },

  /* ─────────────────────────────────────────
     HERO
  ───────────────────────────────────────── */
  hero: {
    label: "Web Design • Video Production • Growth",
    headline_1: "Websites That",
    headline_2: "Convert & Inspire.",
    body: "We build stunning websites and create viral video content. From concept to launch, we deliver results that matter. Bold. Fast. Yours.",
    btn_primary:   "Get a Free Quote",
    btn_secondary: "See Our Work",
    stats: [
      { number: "80+",  label: "Projects Delivered" },
      { number: "95%",  label: "Client Retention"   },
      { number: "4yr",  label: "In the Industry"    },
    ],
  },

  /* ─────────────────────────────────────────
     SERVICES  (sirf 2)
  ───────────────────────────────────────── */
  services: {
    label: "What We Do",
    headline: "Two Services. Zero Compromise.",
    body: "We don't try to do everything. We do two things exceptionally well.",

    web: {
      title: "Web Development",
      tagline: "Fast, beautiful, built to convert.",
      description:
        "From landing pages to full-scale web apps — we build sites that load fast, look stunning on every device, and are designed to turn visitors into customers.",
      deliverables: [
        "Custom website design & development",
        "Mobile-first, fully responsive",
        "SEO-ready structure & clean code",
        "E-commerce & booking integrations",
        "Ongoing maintenance & support",
      ],
    },

    video: {
      title: "Video Editing",
      tagline: "Content that stops the scroll.",
      description:
        "Raw footage in, polished video out. We edit brand films, YouTube videos, Instagram Reels, and ads — with colour grading, motion graphics, and sound design included.",
      deliverables: [
        "YouTube & long-form video editing",
        "Instagram Reels & short-form content",
        "Brand films & product showcase videos",
        "Colour grading & sound design",
        "Motion graphics & text animations",
      ],
    },
  },

  /* ─────────────────────────────────────────
     WORK / PORTFOLIO
  ───────────────────────────────────────── */
  work: {
    label: "Our Work",
    headline: "Recent Projects",
    items: [
      {
        name: "FreshCart",
        type: "Web Development",
        desc: "E-commerce website for a grocery brand — custom UI, cart system, and fast checkout.",
        color: "#e8ff47",
        emoji: "🛒",
      },
      {
        name: "Bloom Studio",
        type: "Video Editing",
        desc: "60-second brand film for a skincare brand, reaching 300k organic views on Instagram.",
        color: "#ff6b9d",
        emoji: "🎬",
      },
      {
        name: "PulseGym",
        type: "Web Development",
        desc: "Gym website with class schedule, membership plans, and trainer profiles.",
        color: "#47c8ff",
        emoji: "💪",
      },
      {
        name: "Zara Reels",
        type: "Video Editing",
        desc: "Monthly Reels package for a fashion influencer — consistent aesthetic, rapid growth.",
        color: "#b47aff",
        emoji: "✨",
      },
    ],
  },

  /* ─────────────────────────────────────────
     ABOUT
  ───────────────────────────────────────── */
  about: {
    label: "Our Team",
    headline: "Meet the Minds Behind BroStudio.",
    body: "Two passionate professionals dedicated to bringing your vision to life with code and creativity.",
    team: [
      {
        name: "Sumil Dholakiya",
        role: "Web Development Manager",
        bio: "Creative developer with a passion for building fast, beautiful, and conversion-focused websites.",
        initial: "S",
        icon: "💻",
      },
      {
        name: "Bhargav Pipaliya",
        role: "Video Editing Manager",
        bio: "Cinematic storyteller who transforms raw footage into engaging content that captures attention.",
        initial: "B",
        icon: "🎬",
      },
    ],
  },

  /* ─────────────────────────────────────────
     PROCESS
  ───────────────────────────────────────── */
  process: {
    label: "How It Works",
    headline: "Simple Process, Great Results.",
    steps: [
      {
        num: "01",
        title: "Discovery Call",
        desc: "A free 30-min call where we understand your brand, goals, and what success looks like for you.",
      },
      {
        num: "02",
        title: "Proposal",
        desc: "You receive a clear scope, realistic timeline, and a transparent flat price — no hourly surprises.",
      },
      {
        num: "03",
        title: "We Build",
        desc: "Our team gets to work. You get regular progress updates and review checkpoints along the way.",
      },
      {
        num: "04",
        title: "Deliver & Support",
        desc: "Final delivery on or before deadline. Revisions included. We stay available after handoff too.",
      },
    ],
  },

  /* ─────────────────────────────────────────
     TESTIMONIALS
  ───────────────────────────────────────── */
  testimonials: {
    label: "Client Reviews",
    headline: "What Clients Say",
    items: [
      {
        text: "Our website went from embarrassing to the best thing we have. Delivered in 10 days, exactly as briefed.",
        name: "Rahul Mehta",
        role: "Founder, FreshCart",
        initial: "R",
      },
      {
        text: "The brand film they made for us went viral. 300k views without spending a rupee on ads. Insane ROI.",
        name: "Priya Shah",
        role: "CEO, Bloom Studio",
        initial: "P",
      },
      {
        text: "Super professional team. They pushed back when my ideas were bad and gave better suggestions. That honesty is rare.",
        name: "Arjun Verma",
        role: "Owner, PulseGym",
        initial: "A",
      },
    ],
  },

  /* ─────────────────────────────────────────
     PRICING
  ───────────────────────────────────────── */
  pricing: {
    label: "Pricing",
    headline: "Honest Pricing.",
    body: "Flat-fee packages. No hidden charges, no hourly billing.",

    plans: [
      {
        name: "Starter",
        price: "₹12,000",
        who: "Ideal for individuals & small businesses",
        features: [
          "3–5 page website",
          "Mobile responsive",
          "Contact form setup",
          "Basic SEO",
          "2 revisions",
          "7-day delivery",
        ],
        cta: "Get Started",
        highlight: false,
      },
      {
        name: "Professional",
        price: "₹28,000",
        who: "For growing businesses ready to scale",
        features: [
          "Up to 10-page website",
          "Custom UI/UX design",
          "Advanced SEO + Analytics",
          "3 edited videos included",
          "5 revisions",
          "14-day delivery",
          "2 months free support",
        ],
        cta: "Most Popular",
        highlight: true,
      },
      {
        name: "Premium",
        price: "₹60,000",
        who: "Full digital presence, end to end",
        features: [
          "Full custom web application",
          "E-commerce / booking system",
          "6 cinematic videos",
          "Monthly Reels (4/month)",
          "Unlimited revisions",
          "21-day delivery",
          "6 months support",
        ],
        cta: "Let's Talk",
        highlight: false,
      },
    ],
  },

  /* ─────────────────────────────────────────
     CONTACT
  ───────────────────────────────────────── */
  contact: {
    label: "Get In Touch",
    headline: "Let's Build Something Together.",
    body: "Tell us about your project and we'll get back to you within 24 hours.",
    email:    "sumildholakiya06@gmail.com",
    phone:    "+91 6355653553",
    location: "Surat, Gujarat, India",
    socials: {
      instagram: "https://instagram.com",
      linkedin:  "https://linkedin.com",
      youtube:   "https://youtube.com",
    },
  },

  /* ─────────────────────────────────────────
     FOOTER
  ───────────────────────────────────────── */
  footer: {
    line: "Building brands through code and creative.",
  },
};