import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';


// Page imports
import Home from './pages/Home';
import About from './pages/About';
import Museum from './pages/Museum';
import Programs from './pages/Programs';
import Courses from './pages/Courses';
import Awards from './pages/Awards';
import Events from './pages/Events';
import Contact from './pages/Contact';
import RTI from './pages/RTI';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import AdminRoute from './components/AdminRoute';
import Projects from './pages/Projects';
import Notification from './pages/Notification';
import NotificationPopup from './components/NotificationPopup';

function App() {
  return (
    <Router>
      <div style={styles.appContainer}>
        {/* Centered Welcome Notification Popup */}
        <NotificationPopup />

        {/* Responsive Header Navigation */}
        <Navbar />

        {/* Dynamic Route Pages */}
        <main style={styles.mainContent}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/museum" element={<Museum />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/awards" element={<Awards />} />
            <Route path="/events" element={<Events />} />
            <Route path="/notification" element={<Notification />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/rti" element={<RTI />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />



            {/* Catch-all fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Cultural Heritage Footer */}
        <Footer />
      </div>
    </Router>
  );
}

const styles = {
  appContainer: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: 'var(--bg-main)',
  },
  mainContent: {
    flexGrow: 1,
  },
};

export default App;
