import { useState } from "react";
import { Link, NavLink } from "react-router";

const links = [
  { to: "/", label: "Home", end: true, icon: "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" },
  { to: "/about", label: "About", icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2zm0-8h-2V7h2z" },
  { to: "/menu", label: "Menu", icon: "M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 5h-2V5h2zM4 19h16v2H4z" },
  { to: "/contact", label: "Contact", icon: "M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <div role="banner" className="navbar w-nav">
        <div className="nav_container w-container">
          <div className="content nav">
            <Link to="/" id="w-node-_98febe1b-824d-1562-da97-664fcff804f6-cff804f3" className="brand w-nav-brand">
              <div>✸ PAUSAPAUS</div>
            </Link>
            {open && <div className="drawer-scrim" aria-hidden="true" onClick={close} />}
            <nav role="navigation" id="w-node-_98febe1b-824d-1562-da97-664fcff804f9-cff804f3" className={`nav-menu w-nav-menu${open ? " open" : ""}`}>
              <div className="drawer-header">
                <div className="drawer-brand">✸ PAUSAPAUS</div>
                <div className="paragraph">A moment to slow down</div>
              </div>
              {links.map(({ to, label, end, icon }) => (
                <NavLink key={to} to={to} end={end} onClick={close} className="nav-link w-nav-link drawer-link">
                  <svg className="drawer-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={icon} />
                  </svg>
                  <span>{label}</span>
                </NavLink>
              ))}
              <div className="drawer-contact">
                <div className="paragraph">Open 3 PM – 11 PM</div>
                <div className="paragraph">Samrudhi 6, Ram Indu Park Rd, Balewadi, Pune, Maharashtra 411045</div>
                <a href="mailto:info@pausapaus.com" className="nav-link">info@pausapaus.com</a>
                <a href="https://www.instagram.com/pausapune/" target="_blank" rel="noreferrer" className="nav-link">Instagram</a>
              </div>
            </nav>
            <div id="w-node-_98febe1b-824d-1562-da97-664fcff80504-cff804f3" className="nav-right">
              <button
                type="button"
                className="menu-button-container w-nav-button"
                aria-expanded={open}
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((value) => !value)}
              >
                <div className="menu-button">
                  <div>Menu</div>
                  <div className="menu-circle">
                    <div className="menu-line _1 light-6"></div>
                    <div className="menu-line _2 light-7"></div>
                  </div>
                </div>
              </button>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}
