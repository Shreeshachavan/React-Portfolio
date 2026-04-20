import './app.css';

import Footer from './components/Footer';
import Navbar from './components/Navbar';

import ContactMe from './pages/ContactMe';
import Home from './pages/Home';
import PersonalDetails from './pages/PersonalDetails';
import ProjectDetails from './pages/ProjectDetails';
import Projects from './pages/Projects';

// import Comments from './components/project/Comments';
// import Likes from './components/project/Likes';

import { BrowserRouter, Route, Routes } from 'react-router-dom';

const App = () => {
  return (
    <BrowserRouter>

      {/* Full page layout wrapper */}
      <div className="d-flex flex-column min-vh-100">

        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <div className="flex-grow-1">

          <Routes>

            {/* Home */}
            <Route path="/" element={<Home />} />

            {/* Projects */}
            <Route path="/projects" element={<Projects />} />

            {/* Nested Routes */}
            <Route path="/projects/:projectID" element={<ProjectDetails />}>
              <Route path="like" element={<Likes />} />
              <Route path="comments" element={<Comments />} />
            </Route>

            {/* Personal Details */}
            <Route path="/personal_info" element={<PersonalDetails />} />

            {/* Contact Page */}
            <Route path="/contact_me" element={<ContactMe />} />

          </Routes>

        </div>

        {/* Footer */}
        <Footer />

      </div>

    </BrowserRouter>
  );
};

export default App;