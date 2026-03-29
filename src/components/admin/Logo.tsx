export default function Logo() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '9px',
      padding: '0 6px',
    }}>
      <div style={{
        width: '22px',
        height: '22px',
        border: '1px solid #C9A96E',
        transform: 'rotate(45deg)',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{ width: '7px', height: '7px', background: '#C9A96E' }} />
      </div>
      <div>
        <div style={{
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: '15px',
          fontWeight: 300,
          letterSpacing: '0.3em',
          color: '#1D1D1B',
          lineHeight: 1,
        }}>
          CARAT
        </div>
        <div style={{
          fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
          fontSize: '5.5px',
          letterSpacing: '0.5em',
          fontWeight: 700,
          color: '#C9A96E',
          marginTop: '2px',
          textTransform: 'uppercase' as const,
        }}>
          GROUPE
        </div>
      </div>
    </div>
  )
}
