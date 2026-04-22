import { motion } from 'framer-motion'

function Hero() {
  const handleCopy = () => {
    navigator.clipboard.writeText('0x000...0000')
    alert('Contract address copied!')
  }

  return (
    <div
      className="w-full min-h-screen flex flex-col items-center justify-center text-center px-6 relative"
      style={{ background: 'var(--dark)' }}
    >

      {/* Animated background circles */}
      <div style={{
        position: 'absolute', top: '10%', left: '5%',
        width: '300px', height: '300px', borderRadius: '50%',
        background: 'radial-gradient(circle, #39ff1415, transparent)',
        animation: 'pulse 4s ease-in-out infinite',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', right: '5%',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, #FFD70010, transparent)',
        animation: 'pulse 6s ease-in-out infinite',
        pointerEvents: 'none',
      }} />

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>

      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-sm font-bold uppercase mb-4"
        style={{ color: 'var(--neon)', letterSpacing: '6px' }}
      >
        Africa's First Memecoin
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="neon-text"
        style={{
          fontSize: 'clamp(80px, 22vw, 220px)',
          lineHeight: 1,
          animation: 'float 6s ease-in-out infinite',
        }}
      >
        $NAIJA
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-xl font-semibold mb-2 max-w-xl mt-4"
        style={{ color: 'var(--white)' }}
      >
        Africa's First Meme. The World's Next Gem.
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="text-base mb-10 max-w-md"
        style={{ color: '#888' }}
      >
        The coin that reps everywhere we go.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="neon-btn">Buy $NAIJA</button>
          <button
            onClick={handleCopy}
            className="outline-btn"
          >
            Copy CA
          </button>
        </div>
        <p className="text-xs" style={{ color: '#444' }}>
          CA: 0x000...0000
        </p>
      </motion.div>

    </div>
  )
}

export default Hero