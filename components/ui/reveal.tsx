'use client'

import { motion } from 'framer-motion'

// Wipes its content up into view (clip-path + slide) the first time it scrolls in.
export function Reveal({ children }: { children: React.ReactNode }) {
    return (
        // the outer element is watched, never clipped: a fully clipped target doesn't count as visible, so it would never fire
        <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.6 }}>
            <motion.div
                variants={{ hidden: { clipPath: "inset(0 0 100% 0)", y: 30 }, shown: { clipPath: "inset(0 0 0% 0)", y: 0 } }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
                {children}
            </motion.div>
        </motion.div>
    )
}
