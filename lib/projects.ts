import type { StaticImageData } from 'next/image'
import akfd from '@/public/akfd.webp'
import craftings from '@/public/craftings.webp'
import curiocty from '@/public/curiocty.webp'
import maison from '@/public/maison.webp'
import razlot from '@/public/razlot.webp'
import medivoyage from '@/public/medivoyage.webp'
import treasure from '@/public/treasure.webp'
import piko from '@/public/piko.webp'
import zoomedo from '@/public/zoomedo.webp'

// Portfolio projects, shared by the projects section and the stats in the mission brief
export interface Project {
    title: string
    description: string
    tags: string[]
    link: string
    image: StaticImageData
}

export const projects: Project[] = [
      {
    title: "AKFD Studio",
    description: "Custom Shopify theme for a premium furniture and design brand, focused on craftsmanship, editorial storytelling, and a refined shopping experience.",
    tags: ["Shopify", "Liquid", "Custom Theme"],
    link: "https://akfdstudio.com",
    image: akfd,
},
{
        title: "The Craftings",
        description: "A digital showcase for bespoke design and creative assets. Features a minimalist gallery and interactive portfolio elements.",
        tags: ["Next.js", "Framer Motion", "GSAP"],
        link: "https://thecraftings.com",
        image: craftings,
    },

{
    title: "Curiocty Box",
    description: "Custom Shopify theme for a books, stationery, and gifts store featuring curated collections, category-driven navigation, and a modern retail experience.",
    tags: ["Shopify", "Liquid", "Custom Theme"],
    link: "https://curioctybox.com",
    image: curiocty,
},
    
    {
        title: "Maison No. 3",
        description: "A digital presence for a forward-thinking creative marketing agency. Features a minimalist, luxury aesthetic and elegant animations to showcase premium campaigns.",
        tags: ["Next.js", "GSAP", "Tailwind CSS"],
        link: "https://www.maisonnoiii.com/",
        image: maison,
    },
    {
        title: "Razlot",
        description: "Scalable web application architecture deployed on AWS. Focuses on high-performance delivery and seamless user management.",
        tags: ["Next.js", "AWS Amplify", "Tailwind CSS"],
        link: "https://razlot.com",
        image: razlot,
    },
    {
        title: "MediVoyage",
        description: "Medical tourism platform featuring a teleconsultation portal for international patients. Designed for trust and accessibility.",
        tags: ["React", "WebRTC", "Tailwind"],
        link: "https://mymedivoyage.com",
        image: medivoyage,
    },
    {
        title: "Treasure Residences",
        description: "Luxury property showcase featuring a dark maroon aesthetic, immersive galleries, and premium service listings.",
        tags: ["Next.js", "GSAP", "Radix UI"],
        link: "https://katewacompanies.in",
        image: treasure,
    },
    {
        title: "Piko Jewelry",
        description: "Shopify store for a fashion jewellery brand, with curated collections, a wishlist, and campaign-led storytelling around its signature pieces.",
        tags: ["Shopify", "Liquid"],
        link: "https://pikojewelry.com",
        image: piko,
    },
    {
        title: "Zoomedo",
        description: "Elective surgery platform where patients compare hospitals, surgeons and clearly priced packages, with a coordinator at every step.",
        tags: ["Next.js", "React"],
        link: "https://www.zoomedo.com",
        image: zoomedo,
    },
]

// every distinct technology used across the projects
// (skip non-tech labels, merge spelling variants)
const ALIAS: Record<string, string> = { Tailwind: "Tailwind CSS" }
export const stack = Array.from(new Set(
    projects.flatMap((p) => p.tags).filter((t) => t !== "Custom Theme").map((t) => ALIAS[t] ?? t),
))
