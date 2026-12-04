import { NavLink } from 'react-router-dom'

function HomeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="m20 20-3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  )
}

function LibraryIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="7"
        y="4"
        width="13"
        height="13"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M4 8v10a2 2 0 0 0 2 2h10"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M12 13V8.5l4-1V12"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const NAV_ITEMS = [
  { to: '/', label: 'Inicio', end: true, Icon: HomeIcon },
  { to: '/search', label: 'Buscar', end: false, Icon: SearchIcon },
  { to: '/library', label: 'Biblioteca', end: false, Icon: LibraryIcon },
]

export function Navbar() {
  const brandName = import.meta.env.VITE_APP_NAME || 'Kodigo Music'

  return (
    <>
      <aside className="sidebar" aria-label="Barra lateral">
        <div className="sidebar__top">
          <NavLink to="/" className="sidebar__brand">
            <span className="sidebar__logo" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 15V9M10 18V6M14 16V8M18 14v-4"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span>{brandName}</span>
          </NavLink>

          <nav className="sidebar__nav" aria-label="Navegación principal">
            {NAV_ITEMS.map(({ to, label, end, Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`.trim()
                }
              >
                <Icon />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar__footer">
          <p className="status-badge status-badge--plain">
            <span className="status-dot" aria-hidden="true" />
            <span>Datos actualizados</span>
          </p>
          <div className="profile-chip">
            <span className="profile-chip__avatar" aria-hidden="true">
              KM
            </span>
            <div>
              <p className="profile-chip__title">Buenas tardes</p>
              <p className="profile-chip__subtitle">Perfil Kodigo</p>
            </div>
          </div>
        </div>
      </aside>

      <nav className="mobile-nav" aria-label="Navegación móvil">
        {NAV_ITEMS.map(({ to, label, end, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `mobile-nav__link ${isActive ? 'mobile-nav__link--active' : ''}`.trim()
            }
          >
            <Icon />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  )
}
