import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../features/theme/themeSlice';
import { NavLink } from 'react-router';

export default function Header() {
  const theme = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();
  const baseClass = 'nav__link';

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function getNavLinkClass({ isActive, isPending }) {
    let classes = baseClass;
    if (isPending) {
      classes += ' nav__link--pending';
    }
    if (isActive) {
      classes += ' nav__link--active';
    }
    return classes;
  }

  return (
    <header className="header">
      <div className="header_inner">
        <h1 style={{ margin: 0, color: 'var(--brand)' }}>Лабораторна робота № 13</h1>
      </div>
      <nav className="nav" aria-label="Головна навігація">
        <NavLink to="/" end className={getNavLinkClass}>
          Головна
        </NavLink>
        <NavLink to="/about" className={getNavLinkClass}>
          Про нас
        </NavLink>
        <NavLink to="/contacts" className={getNavLinkClass}>
          Контакти
        </NavLink>
        <div style={{ marginLeft: 'auto', display: 'flex' }}>
          <button
            type="button"
            className="nav_link nav_link-cta"
            onClick={() => dispatch(toggleTheme())}
            title="Перемикач теми"
            style={{ cursor: 'pointer' }}
          >
            {theme === 'light' ? 'Темна' : 'Світла'}
          </button>
        </div>
      </nav>
    </header>
  );
}