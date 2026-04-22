import { FaTelegram, FaXTwitter } from 'react-icons/fa6'

function Footer() {
  return (
    <div
      className="w-full flex flex-col items-center text-center px-6 py-16"
      style={{ background: 'var(--dark-3)', borderTop: '1px solid var(--neon-dim)' }}
    >

      <p
        className="neon-text mb-2"
        style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '56px', lineHeight: 1 }}
      >
        $NAIJA
      </p>

      <p className="text-sm mb-8" style={{ color: '#888' }}>
        Africa's First Meme. The World's Next Gem.
      </p>

      {/* Social icons */}
      <div className="flex items-center gap-6 mb-10">
        
        <a  href="https://t.me/yourgroup"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#888', transition: 'color 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--neon)'}
          onMouseLeave={e => e.currentTarget.style.color = '#888'}
        >
          <FaTelegram size={28} />
        </a>
        
        <a  href="https://twitter.com/yourhandle"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#888', transition: 'color 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--neon)'}
          onMouseLeave={e => e.currentTarget.style.color = '#888'}
        >
          <FaXTwitter size={28} />
        </a>
      </div>

      <p className="text-xs max-w-xl mb-4" style={{ color: '#fff' }}>
        $NAIJA is a memecoin with no intrinsic value or financial return expectation. Do your own research. Not financial advice.
      </p>

      <p className="text-xs" style={{ color: '#fff' }}>
        © 2026 $NAIJA. All rights reserved.
      </p>

    </div>
  )
}

export default Footer