import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import schoolLogo from "/images/logo.png"; 

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .navbar {
          width: 100%;
          background: #ffffff;
          box-shadow: 0 2px 12px rgba(0,0,0,0.08);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .navbar-container {
          max-width: 1200px;
          margin: auto;
          padding: 10px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .school-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
        }

        .logo-img {
          width: 56px;
          height: 56px;
          object-fit: contain;
          border-radius: 50%;
          display: block;
        }

        .school-name h2 {
          color: #14532d;
          font-size: 19px;
          margin: 0;
        }

        .school-name p {
          color: #777;
          font-size: 11px;
          margin: 4px 0 0;
          letter-spacing: 1px;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .nav-links a {
          text-decoration: none;
          color: #333;
          font-size: 15px;
          font-weight: 600;
          transition: 0.3s;
        }

        .nav-links a:hover,
        .nav-links a.active {
          color: #16834a;
        }

        .admission-btn {
          background: #f59e0b;
          color: white !important;
          padding: 12px 20px;
          border-radius: 7px;
        }

        .admission-btn:hover {
          background: #d97706;
        }

        .menu-toggle {
          display: none;
          background: none;
          border: none;
          color: #14532d;
          cursor: pointer;
        }

        @media(max-width: 768px) {
          .school-name h2 {
            font-size: 15px;
          }

          .school-name p {
            font-size: 9px;
          }

          .logo-img {
            width: 46px;
            height: 46px;
          }

          .menu-toggle {
            display: block;
          }

          .nav-links {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: white;
            padding: 24px;
            flex-direction: column;
            align-items: stretch;
            gap: 22px;
            box-shadow: 0 8px 12px rgba(0,0,0,0.08);
          }

          .nav-links.open {
            display: flex;
          }

          .admission-btn {
            text-align: center;
          }
        }
      `}</style>

      <header className="navbar">
        <div className="navbar-container">

          <Link to="/" className="school-logo">
            <img
              src={schoolLogo}
              alt="Nigamananda Saraswati Shishu Mandir Logo"
              className="logo-img"
            />

            <div className="school-name">
              <h2>Nigamananda Saraswati Shishu Mandir</h2>
              
            </div>
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>

          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={location.pathname === link.path ? "active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            <Link
              to="/contact"
              className="admission-btn"
              onClick={() => setMenuOpen(false)}
            >
              Admission Enquiry
            </Link>
          </nav>

        </div>
      </header>
    </>
  );
}

export default Navbar;