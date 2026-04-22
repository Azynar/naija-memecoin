import { motion } from 'framer-motion'

function Roadmap() {
  const phases = [
    {
      phase: "Phase 1",
      title: "The Launch",
      status: "Live",
      items: [
        "Deploy $NAIJA contract",
        "Launch landing page",
        "Build Telegram community",
        "List on CoinGecko & CMC",
      ],
    },
    {
      phase: "Phase 2",
      title: "The Movement",
      status: "Soon",
      items: [
        "10,000 holders",
        "CEX listings",
        "Naija influencer campaign",
        "Merch drop",
      ],
    },
    {
      phase: "Phase 3",
      title: "The Takeover",
      status: "Loading",
      items: [
        "100,000 holders",
        "Major CEX listing",
        "Pan-African expansion",
        "Real world activations",
      ],
    },
  ]

  const statusColor = (status) => {
    if (status === 'Live') return 'var(--neon)'
    if (status === 'Soon') return 'var(--gold)'
    return '#555'
  }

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
        The Plan
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
        className="neon-text mb-4"
        style={{ fontSize: 'clamp(48px, 10vw, 100px)', lineHeight: 1 }}
      >
        Roadmap
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-lg mb-16 max-w-xl"
        style={{ color: '#666' }}
      >
        We get plan. Trust the process.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {phases.map((item, index) => (
          <motion.div
            key={item.phase}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            viewport={{ once: true }}
            className="neon-border rounded-xl p-8 text-left"
            style={{ background: 'var(--dark-3)' }}
          >

            {/* Phase label and status */}
            <div className="flex items-center justify-between mb-4">
              <p
                className="text-xs font-bold uppercase"
                style={{ color: 'var(--neon)', letterSpacing: '3px' }}
              >
                {item.phase}
              </p>
              <span
                className="text-xs font-bold uppercase px-3 py-1 rounded-full"
                style={{
                  color: statusColor(item.status),
                  border: `1px solid ${statusColor(item.status)}`,
                  letterSpacing: '2px',
                }}
              >
                {item.status}
              </span>
            </div>

            <h3
              className="mb-6"
              style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '36px', color: 'var(--white)', lineHeight: 1 }}
            >
              {item.title}
            </h3>

            <ul className="flex flex-col gap-3">
              {item.items.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm"
                  style={{ color: '#888' }}
                >
                  <span style={{ color: 'var(--neon)' }}>✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

          </motion.div>
        ))}
      </div>

    </div>
  )
}

export default Roadmap