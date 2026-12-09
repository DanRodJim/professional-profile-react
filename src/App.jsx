import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Main from './pages/Main';
import Studies from './pages/Studies';
import Skills from './pages/Skills';
import Experience from './pages/Experience';
import Projects from './pages/Projects';
import Hobbies from './pages/Hobbies';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

import './styles/styles.css';
import './styles/home.css';
import './styles/contact.css';
import './styles/skills.css';
import './styles/studies.css';
import './styles/hobbies.css';
import './styles/language-selector.css';
import './styles/experiences.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Main />} />
          <Route path="studies" element={<Studies />} />
          <Route path="skills" element={<Skills />} />
          <Route path="experience" element={<Experience />} />
          <Route path="projects" element={<Projects />} />
          <Route path="hobbies" element={<Hobbies />} />
          <Route path="contact" element={<Contact />} />
          {/* Old URL of the former "About this page", kept so shared links still work */}
          <Route path="about" element={<Navigate to="/contact" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
