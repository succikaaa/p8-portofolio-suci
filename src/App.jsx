import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route 
          path="*" 
          element={
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
              <div className="text-center">
                <h1 className="text-9xl font-bold text-gray-300">404</h1>
                <p className="text-2xl text-gray-600 mt-4">Halaman Tidak Ditemukan</p>
              </div>
            </div>
          } 
        />
      </Routes>
    </div>
  );
}

export default App;