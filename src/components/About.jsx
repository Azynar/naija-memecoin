import { motion } from 'framer-motion'

function About() {
  const stats = [
    { value: '1B', label: 'Total Supply' },
    { value: '0%', label: 'Buy & Sell Tax' },
    { value: '100K+', label: 'Target Holders' },
  ]

  return (
    <div
      className="w-full flex flex-col items-center text-center px-6 py-24"
      style={{ background: 'var(--dark)' }}
    >

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        className="text-sm font-bold uppercase mb-4"
        style={{ color: 'var(--neon)', letterSpacing: '4px' }}
      >
        Our Story
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
        className="neon-text mb-6"
        style={{ fontSize: 'clamp(48px, 10vw, 100px)', lineHeight: 1 }}
      >
        Who We Be?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-lg max-w-2xl leading-relaxed mb-4"
        style={{ color: '#aaa' }}
      >
        $NAIJA is not just a coin. It's a movement. Born from the hustle, resilience, and energy of Nigeria — the Giant of Africa. We are bringing African culture onchain for the world to see.
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true }}
        className="text-lg max-w-2xl leading-relaxed mb-16"
        style={{ color: '#aaa' }}
      >
        While others copy the same dog memes, we brought something real. Something that looks like us, sounds like us, and moves like us. Nigeria always finds a way — now we're doing it onchain.
      </motion.p>

      {/* Stats row */}
      <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 items-center justify-center">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <p
              className="gold-text"
              style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '64px', lineHeight: 1 }}
            >
              {stat.value}
            </p>
            <p className="text-sm uppercase tracking-widest mt-2" style={{ color: '#666' }}>
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>

    </div>
  )
}

export default About