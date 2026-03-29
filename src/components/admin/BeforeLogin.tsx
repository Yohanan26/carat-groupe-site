'use client'

export default function BeforeLogin() {
  return (
    <>
      {/* ── Styles injectés directement dans le DOM ── */}
      <style>{`
        /* Fond page login */
        .template-minimal {
          background: #F8F7F5 !important;
          min-height: 100vh !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          padding: 2rem !important;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif !important;
        }

        /* Carte login */
        .template-minimal__wrap {
          background: #ffffff !important;
          border: none !important;
          border-radius: 0 !important;
          box-shadow: 0 0 0 1px rgba(201,169,110,0.25), 0 12px 48px rgba(0,0,0,0.1) !important;
          width: 400px !important;
          max-width: 100% !important;
          padding: 0 !important;
          overflow: hidden !important;
        }

        /* Trait doré haut de carte */
        .template-minimal__wrap::before {
          content: '' !important;
          display: block !important;
          height: 2px !important;
          background: linear-gradient(90deg, transparent, #C9A96E 30%, #C9A96E 70%, transparent) !important;
        }

        /* Cacher le H1 "Login" */
        .template-minimal h1,
        .template-minimal h2 {
          display: none !important;
        }

        /* Formulaire */
        .template-minimal form {
          padding: 0 2.25rem 2.25rem !important;
        }

        /* Labels */
        .template-minimal label,
        .template-minimal .field-label {
          font-size: 9px !important;
          letter-spacing: 0.25em !important;
          text-transform: uppercase !important;
          font-weight: 600 !important;
          color: #aaa !important;
          display: block !important;
          margin-bottom: 6px !important;
        }

        /* Inputs */
        .template-minimal input[type="email"],
        .template-minimal input[type="password"],
        .template-minimal input[type="text"] {
          border: none !important;
          border-bottom: 1px solid #E8E7E4 !important;
          border-radius: 0 !important;
          background: transparent !important;
          padding: 8px 0 !important;
          font-size: 14px !important;
          color: #1D1D1B !important;
          width: 100% !important;
          outline: none !important;
          box-shadow: none !important;
          transition: border-color 0.2s !important;
          font-family: inherit !important;
        }

        .template-minimal input:focus {
          border-bottom-color: #C9A96E !important;
        }

        /* Lien */
        .template-minimal a {
          font-size: 10px !important;
          color: #C9A96E !important;
          text-decoration: none !important;
          letter-spacing: 0.05em !important;
        }

        /* Bouton submit */
        .template-minimal .btn--style-primary,
        .template-minimal button[type="submit"] {
          background: #1D1D1B !important;
          border: none !important;
          border-radius: 0 !important;
          color: #fff !important;
          font-size: 9px !important;
          letter-spacing: 0.25em !important;
          text-transform: uppercase !important;
          font-weight: 600 !important;
          padding: 14px 24px !important;
          cursor: pointer !important;
          transition: background 0.2s !important;
          font-family: inherit !important;
          width: 100% !important;
          margin-top: 8px !important;
        }

        .template-minimal .btn--style-primary:hover,
        .template-minimal button[type="submit"]:hover {
          background: #C9A96E !important;
        }
      `}</style>

      {/* ── Logo & entête de la carte ── */}
      <div style={{
        padding: '2.5rem 2.25rem 0',
        textAlign: 'center',
        background: '#fff',
      }}>
        {/* Losange */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '46px',
          height: '46px',
          border: '1px solid #C9A96E',
          transform: 'rotate(45deg)',
          marginBottom: '1.75rem',
          position: 'relative',
        }}>
          <div style={{ width: '13px', height: '13px', background: '#C9A96E' }} />
        </div>

        {/* Wordmark */}
        <div style={{
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: '24px',
          fontWeight: 300,
          letterSpacing: '0.5em',
          textIndent: '0.5em',
          color: '#1D1D1B',
          lineHeight: 1,
        }}>
          CARAT
        </div>
        <div style={{
          fontFamily: '-apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
          fontSize: '7px',
          letterSpacing: '0.65em',
          textIndent: '0.65em',
          fontWeight: 700,
          color: '#C9A96E',
          marginTop: '5px',
          textTransform: 'uppercase' as const,
        }}>
          GROUPE
        </div>

        {/* Sous-titre */}
        <p style={{
          fontFamily: '-apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
          fontSize: '9px',
          letterSpacing: '0.2em',
          color: '#bbb',
          textTransform: 'uppercase' as const,
          margin: '1.25rem 0 0',
        }}>
          Espace de gestion
        </p>

        {/* Séparateur */}
        <div style={{
          height: '1px',
          background: '#F0EFED',
          margin: '1.75rem -2.25rem 0',
        }} />
      </div>
    </>
  )
}
