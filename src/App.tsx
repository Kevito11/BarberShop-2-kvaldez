import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import BeautyButton from './components/BeautyButton';
import AdminDashboard from './components/Admin/AdminDashboard';
import './App.css';

function App() {
  return (
    <main>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Services />
            <Gallery />
            <Contact />
          </>
        } />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>

      <BeautyButton />
    </main>
  );
}

export default App;
