import { Link } from "react-router-dom";
import { menuLinks } from "../content/site";

export const MobileMenu = ({menuOpen, setMenuOpen}) => {
    
    return (
        <div className={`fixed top-0 left-0 w-full z-40 flex flex-col items-center justify-center 
                        transition-all duration-300 ease-in-out
                        ${
                            menuOpen
                            ? "h-screen opacity-100 pointer-events-auto"
                            : "h-0 opacity-0 pointer-events-none"
                        }`}
                        style={{backgroundColor: '#F9F1E6'}}
        >
            <button onClick={() => setMenuOpen(false)} className="absolute top-6 right-6 text-3xl focus:outline-none touch-manipulation" style={{color: 'var(--text-nav)'}} aria-label="Close Menu">
                &times;
            </button>
            
            {menuLinks.map((link) => (
                <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className={`text-2xl font-semibold my-4 transform transition-transform duration-300
                    ${menuOpen
                        ? "translate-y-0 opacity-100"
                        : "-translate-y-4 opacity-0"}`}
                    style={{color: 'var(--text-nav)', fontFamily: 'Outfit, sans-serif'}}
                >
                    {link.label}
                </Link>
            ))}
        </div>
    );
}
