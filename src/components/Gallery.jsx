import { motion } from 'framer-motion'

function Gallery() {
  const cards = [
    { title: 'Nigeria To The World', label: 'Culture' },
    { title: 'We Move Different', label: 'Community' },
    { title: 'Onchain Gang', label: 'Web3' },
    { title: 'Giant Of Africa', label: 'Identity' },
    { title: 'No Cap, All Chain', label: 'DeFi' },
    { title: 'Oya Buy Now', label: 'Memecoin' },
    { title: '100x Loading...', label: 'Growth' },
    { title: 'Naija We Dey', label: 'Pride' },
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
        The Vibe
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
        className="neon-text mb-14"
        style={{ fontSize: 'clamp(48px, 10vw, 100px)', lineHeight: 1 }}
      >
        Gallery
      </motion.h2>

      {/* Gallery strip */}
      <div style={{ overflow: 'hidden', width: '100%' }}>
        <div className="gallery-track">
          {[...cards, ...cards].map((card, index) => (
            <div
              key={index}
              className="gold-border"
              style={{
                minWidth: '260px',
                height: '320px',
                borderRadius: '16px',
                background: 'var(--dark-3)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                padding: '24px',
                position: 'relative',
                overflow: 'hidden',
                flexShrink: 0,
              }}
            >
              {/* Placeholder background */}
              <div style={{
                position: 'absolute',
                top: 0, left: 0,
                width: '100%', height: '100%',
                background: `radial-gradient(circle at ${(index % 3) * 40 + 10}% ${(index % 2) * 50 + 20}%, #39ff1420, transparent 70%)`,
              }} />

              {/* Label */}
              <span style={{
                fontFamily: 'Barlow, sans-serif',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '3px',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                marginBottom: '8px',
                position: 'relative',
                zIndex: 1,
              }}>
                {card.label}
              </span>

              {/* Title */}
              <p style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: '1.8rem',
                color: 'var(--white)',
                letterSpacing: '2px',
                position: 'relative',
                zIndex: 1,
              }}>
                {card.title}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default Gallery