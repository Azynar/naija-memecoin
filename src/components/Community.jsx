import { motion } from 'framer-motion'
import { FaTelegram, FaXTwitter } from 'react-icons/fa6'

function Community() {
  return (
    <div
      className="w-full flex flex-col items-center text-center px-6 py-24"
      style={{ background: 'var(--dark-2)' }}
    >

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        className="text-sm font-bold uppercase mb-4"
        style={{ color: 'var(--neon)', letterSpacing: '4px' }}
      >
        Don't Dey Lone Wolf
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
        className="neon-text mb-6"
        style={{ fontSize: 'clamp(48px, 10vw, 100px)', lineHeight: 1 }}
      >
        Join The Movement
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-lg max-w-xl leading-relaxed mb-16"
        style={{ color: '#888' }}
      >
        We are not doing this alone. The community is the backbone. 
        Come join your people — Nigerians and crypto lovers worldwide.
      </motion.p>

      {/* Social cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl">

        <motion.a
          href="https://t.me/yourgroup"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
          className="neon-border rounded-xl p-8 flex flex-col items-center gap-4"
          style={{ background: 'var(--dark-3)', textDecoration: 'none', cursor: 'pointer' }}
        >
          <FaTelegram size={48} color="var(--neon)" />
          <p style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '28px', color: 'var(--white)', letterSpacing: '2px' }}>
            Telegram
          </p>
          <p className="text-sm" style={{ color: '#666' }}>
            Join the community chat
          </p>
        </motion.a>

        <motion.a
          href="https://twitter.com/yourhandle"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
          className="neon-border rounded-xl p-8 flex flex-col items-center gap-4"
          style={{ background: 'var(--dark-3)', textDecoration: 'none', cursor: 'pointer' }}
        >
          <FaXTwitter size={48} color="var(--neon)" />
          <p style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '28px', color: 'var(--white)', letterSpacing: '2px' }}>
            X (Twitter)
          </p>
          <p className="text-sm" style={{ color: '#666' }}>
            Follow for updates
          </p>
        </motion.a>

      </div>

    </div>
  )
}

export default Community