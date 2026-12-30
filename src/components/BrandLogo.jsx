export function BrandLogo({ variant = 'dark', showTagline = true, className = '' }) {
  const textColor = variant === 'light' ? '#F5F0E6' : '#38251C';
  const subColor = variant === 'light' ? 'rgba(245, 240, 230, 0.78)' : '#477A3D';
  const strokeColor = variant === 'light' ? '#F5F0E6' : '#355C35';
  const leafFill = variant === 'light' ? '#A8C89E' : '#477A3D';

  return (
    <span className={`brand-logo ${className}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.68rem' }}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <circle cx="18" cy="18" r="16.25" stroke={strokeColor} strokeWidth="1.2" opacity="0.85" />
        <path
          d="M18 27C18 27 11.2 21.8 11.2 14.9C11.2 11.7 13.7 9 18 7.5C22.3 9 24.8 11.7 24.8 14.9C24.8 21.8 18 27 18 27Z"
          stroke={strokeColor}
          strokeWidth="1.25"
          fill="none"
        />
        <path
          d="M18 25.5V10.5"
          stroke={leafFill}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M18 19.2C16.2 18.2 14.8 16.9 14 15.2"
          stroke={leafFill}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M18 15.6C19.8 14.6 21.2 13.3 22 11.8"
          stroke={leafFill}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05, textAlign: 'left' }}>
        <span
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: variant === 'light' ? '1.38rem' : '1.32rem',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: textColor,
            whiteSpace: 'nowrap',
          }}
        >
          Bugiri Naturals
        </span>
        {showTagline && (
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.62rem',
              fontWeight: 500,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: subColor,
              marginTop: '0.26rem',
              whiteSpace: 'nowrap',
            }}
          >
            Soil to Soul
          </span>
        )}
      </span>
    </span>
  );
}
