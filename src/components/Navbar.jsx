import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="bg-[#313131] text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold hover:text-[#C67C4E] transition">
            Portfolio
          </Link>

          <div className="flex gap-8">
            <Link 
              to="/" 
              className={`text-lg font-medium hover:text-[#C67C4E] transition ${
                location.pathname === '/' ? 'text-[#C67C4E]' : ''
              }`}
            >
              Home
            </Link>
            <Link 
              to="/projects" 
              className={`text-lg font-medium hover:text-[#C67C4E] transition ${
                location.pathname === '/projects' ? 'text-[#C67C4E]' : ''
              }`}
            >
              Projects
            </Link>
            <Link 
              to="/contact" 
              className={`text-lg font-medium hover:text-[#C67C4E] transition ${
                location.pathname === '/contact' ? 'text-[#C67C4E]' : ''
              }`}
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;