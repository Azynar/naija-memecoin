import { motion } from 'framer-motion'

function Tokenomics() {
  const stats = [
    { label: 'Total Supply', value: '1,000,000,000', sub: '$NAIJA tokens' },
    { label: 'Buy & Sell Tax', value: '0%', sub: 'No hidden fees' },
    { label: 'Liquidity', value: '100%', sub: 'Locked forever' },
    { label: 'Ownership', value: '0%', sub: 'Renounced' },
  ]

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
        The Numbers
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
        className="neon-text mb-4"
        style={{ fontSize: 'clamp(48px, 10vw, 100px)', lineHeight: 1 }}
      >
        Tokenomics
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-lg mb-16 max-w-xl"
        style={{ color: '#666' }}
      >
        Clean. Simple. No wahala.
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            viewport={{ once: true }}
            className="neon-border flex flex-col items-center rounded-xl p-8"
            style={{ background: 'var(--dark-3)' }}
          >
            <p
              className="text-xs font-bold uppercase mb-4"
              style={{ color: 'var(--neon)', letterSpacing: '3px' }}
            >
              {stat.label}
            </p>
            <p
              className="gold-text mb-2"
              style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '52px', lineHeight: 1 }}
            >
              {stat.value}
            </p>
            <p className="text-xs" style={{ color: '#555' }}>
              {stat.sub}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Contract address box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        viewport={{ once: true }}
        className="neon-border rounded-xl px-8 py-4 mt-12 flex flex-col sm:flex-row items-center gap-4"
        style={{ background: 'var(--dark-3)' }}
      >
        <p className="text-sm font-bold uppercase" style={{ color: 'var(--neon)', letterSpacing: '3px' }}>
          Contract Address:
        </p>
        <p className="text-sm" style={{ color: '#888', fontFamily: 'monospace' }}>
          0x0000000000000000000000000000000000000000
        </p>
      </motion.div>

    </div>
  )
}

export default Tokenomics