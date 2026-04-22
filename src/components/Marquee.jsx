function Marquee() {
  const items = Array(10).fill('$NAIJA')

  return (
    <div className="marquee-wrapper">
      <div className="marquee-track">
        {[...items, ...items].map((item, index) => (
          <span
            key={index}
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: '1.2rem',
              letterSpacing: '4px',
              color: '#000',
              display: 'flex',
              alignItems: 'center',
              gap: '48px',
            }}
          >
            {item}
            <span style={{ color: '#1a7a00', fontSize: '0.8rem' }}>★</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default Marquee