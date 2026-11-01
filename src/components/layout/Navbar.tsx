// Generated from the legacy legacy export by scripts/convert.py. Edit the source HTML
// in legacy/ and re-run, or take ownership of this file and delete this header.
import { Link } from "react-router";

export default function Navbar() {
  return (
    <>
      <div role="banner" className="navbar w-nav">
        <div className="nav_container w-container">
          <div className="content nav">
            <Link to="/" id="w-node-_98febe1b-824d-1562-da97-664fcff804f6-cff804f3" className="brand w-nav-brand">
              <div>✸ PAUSAPAUS</div>
            </Link>
            <nav role="navigation" id="w-node-_98febe1b-824d-1562-da97-664fcff804f9-cff804f3" className="nav-menu w-nav-menu">
              <Link to="/" className="nav-link w-nav-link">Home</Link>
              <Link to="/about" className="nav-link w-nav-link">About</Link>
              <Link to="/menu" className="nav-link w-nav-link">Menu</Link>
              <Link to="/shop" className="nav-link w-nav-link">Shop</Link>
              <Link to="/contact" className="nav-link w-nav-link">Contact</Link>
            </nav>
            <div id="w-node-_98febe1b-824d-1562-da97-664fcff80504-cff804f3" className="nav-right">
              <div className="menu-button-container w-nav-button">
                <div className="menu-button">
                  <div>Menu</div>
                  <div className="menu-circle">
                    <div className="menu-line _1 light-6"></div>
                    <div className="menu-line _2 light-7"></div>
                  </div>
                </div>
              </div>
              <a href="tel:+1234567890" className="nav-link nav-phone w-nav-brand">
                <div className="paragraph">+1 123 456 789</div>
              </a>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}
