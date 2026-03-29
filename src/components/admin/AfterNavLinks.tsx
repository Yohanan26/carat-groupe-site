'use client'

export default function AfterNavLinks() {
  return (
    <>
      {/* ── Styles globaux admin injectés dans le DOM ── */}
      <style>{`
        /* === FOND GÉNÉRAL === */
        body {
          background: #F8F7F5 !important;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif !important;
          color: #1D1D1B !important;
        }

        /* Rétablir ce que Tailwind casse */
        h1, h2, h3, h4, h5, h6 {
          font-size: revert;
          font-weight: revert;
          margin: revert;
        }

        /* === HEADER === */
        .app-header {
          background: #ffffff !important;
          border-bottom: 1px solid #ECEAE7 !important;
          box-shadow: none !important;
        }

        /* === SIDEBAR === */
        .nav {
          background: #ffffff !important;
          border-right: 1px solid #ECEAE7 !important;
        }

        /* Titres de groupe */
        .nav-group__toggle,
        .nav-group__label {
          font-size: 8px !important;
          letter-spacing: 0.4em !important;
          text-transform: uppercase !important;
          font-weight: 700 !important;
          color: #bbb !important;
        }

        /* Liens */
        .nav__link,
        .nav-group__link {
          font-size: 12px !important;
          font-weight: 400 !important;
          color: #666 !important;
          border-left: 2px solid transparent !important;
          border-radius: 0 !important;
          transition: all 0.15s !important;
        }

        .nav__link:hover,
        .nav-group__link:hover {
          background: #F8F7F5 !important;
          color: #1D1D1B !important;
        }

        .nav__link--active,
        .nav-group__link--active {
          background: rgba(201,169,110,0.08) !important;
          color: #C9A96E !important;
          border-left-color: #C9A96E !important;
          font-weight: 500 !important;
        }

        /* === BOUTONS === */
        .btn {
          border-radius: 0 !important;
          font-size: 9px !important;
          letter-spacing: 0.2em !important;
          text-transform: uppercase !important;
          font-weight: 600 !important;
          transition: all 0.2s !important;
          font-family: inherit !important;
        }

        .btn--style-primary {
          background: #1D1D1B !important;
          border-color: #1D1D1B !important;
          color: #ffffff !important;
        }
        .btn--style-primary:hover {
          background: #C9A96E !important;
          border-color: #C9A96E !important;
        }

        .btn--style-secondary {
          background: transparent !important;
          border-color: #ECEAE7 !important;
          color: #1D1D1B !important;
        }
        .btn--style-secondary:hover {
          border-color: #C9A96E !important;
          color: #C9A96E !important;
        }

        /* === DASHBOARD === */
        .dashboard {
          background: #F8F7F5 !important;
        }

        .card,
        .card--has-link {
          background: #ffffff !important;
          border: 1px solid #ECEAE7 !important;
          border-radius: 0 !important;
          transition: all 0.2s !important;
        }

        .card--has-link:hover {
          border-color: rgba(201,169,110,0.5) !important;
          box-shadow: 0 4px 20px rgba(0,0,0,0.06) !important;
          transform: translateY(-1px) !important;
        }

        .card__title {
          font-size: 9px !important;
          letter-spacing: 0.22em !important;
          text-transform: uppercase !important;
          font-weight: 600 !important;
          color: #1D1D1B !important;
        }

        /* === LISTE / TABLE === */
        .table th {
          font-size: 8px !important;
          letter-spacing: 0.28em !important;
          text-transform: uppercase !important;
          font-weight: 700 !important;
          color: #bbb !important;
          background: #FAFAF9 !important;
          border-bottom: 1px solid #ECEAE7 !important;
        }

        .table tbody tr {
          border-bottom: 1px solid #F4F3F1 !important;
          transition: background 0.12s !important;
        }
        .table tbody tr:hover {
          background: rgba(201,169,110,0.03) !important;
        }

        /* === FORMULAIRES === */
        .field-label,
        .label__wrap {
          font-size: 9px !important;
          letter-spacing: 0.22em !important;
          text-transform: uppercase !important;
          font-weight: 600 !important;
          color: #aaa !important;
        }

        input[type="text"],
        input[type="email"],
        input[type="number"],
        input[type="password"],
        input[type="url"],
        textarea {
          border: 1px solid #ECEAE7 !important;
          border-radius: 0 !important;
          background: #ffffff !important;
          color: #1D1D1B !important;
          font-family: inherit !important;
          outline: none !important;
          transition: border-color 0.2s, box-shadow 0.2s !important;
        }

        input[type="text"]:focus,
        input[type="email"]:focus,
        input[type="number"]:focus,
        input[type="password"]:focus,
        input[type="url"]:focus,
        textarea:focus {
          border-color: #C9A96E !important;
          box-shadow: 0 0 0 3px rgba(201,169,110,0.08) !important;
        }

        /* === POPUPS / MODALES === */
        .popup__content {
          border-radius: 0 !important;
          border: 1px solid #ECEAE7 !important;
          box-shadow: 0 8px 32px rgba(0,0,0,0.08) !important;
        }

        /* === ARRAY FIELDS === */
        .array-field__row-header {
          border-radius: 0 !important;
          background: #FAFAF9 !important;
          border: 1px solid #ECEAE7 !important;
          font-size: 9px !important;
          letter-spacing: 0.15em !important;
          text-transform: uppercase !important;
        }

        /* === SCROLLBAR === */
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: #F4F3F1; }
        ::-webkit-scrollbar-thumb { background: rgba(201,169,110,0.4); border-radius: 0; }
        ::-webkit-scrollbar-thumb:hover { background: #C9A96E; }

        /* === PALETTE OR (remplace bleu Payload) === */
        :root {
          --color-blue-450: #C9A96E;
          --color-blue-500: #ba9a5e;
          --color-blue-400: #d4b16e;
          --color-blue-300: #e2c98a;
          --color-blue-600: #997c41;
          --color-blue-700: #776028;
          --color-blue-100: #faf4e5;
          --color-blue-50:  #fdfaf4;
          --color-success-450: #C9A96E;
          --color-success-500: #ba9a5e;
          --color-success-400: #d4b16e;
          --color-success-600: #997c41;
          --color-success-100: #faf4e5;
        }
      `}</style>

      {/* ── Pied de sidebar ── */}
      <div style={{
        padding: '1rem 1rem 1.25rem',
        borderTop: '1px solid #F0EFED',
        marginTop: '0.5rem',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          marginBottom: '0.75rem',
        }}>
          <div style={{
            width: '5px',
            height: '5px',
            borderRadius: '50%',
            background: '#4ade80',
            boxShadow: '0 0 5px rgba(74,222,128,0.5)',
            flexShrink: 0,
          }} />
          <span style={{
            fontFamily: '-apple-system, "Helvetica Neue", sans-serif',
            fontSize: '8px',
            letterSpacing: '0.18em',
            color: '#bbb',
            textTransform: 'uppercase' as const,
          }}>
            Connecté
          </span>
        </div>

        <div style={{
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: '12px',
          fontWeight: 300,
          letterSpacing: '0.35em',
          color: '#C9A96E',
          lineHeight: 1,
        }}>
          CARAT
        </div>
        <div style={{
          fontFamily: '-apple-system, "Helvetica Neue", sans-serif',
          fontSize: '6px',
          letterSpacing: '0.55em',
          fontWeight: 700,
          color: '#ccc',
          marginTop: '3px',
          textTransform: 'uppercase' as const,
        }}>
          GROUPE
        </div>
        <div style={{
          fontFamily: '-apple-system, "Helvetica Neue", sans-serif',
          fontSize: '9px',
          color: '#ddd',
          marginTop: '6px',
        }}>
          © {new Date().getFullYear()} · Paris
        </div>
      </div>
    </>
  )
}
