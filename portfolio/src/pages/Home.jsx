import { Link } from 'react-router-dom';
import profile from '../assets/M1.jpeg';

const Home = () => {
  return (
    <div className="container mt-4">

      {/* Hero Section */}
    <div className="p-5 bg-success text-white rounded">
  <div className="row align-items-center">

    {/* LEFT SIDE - IMAGE */}
    <div className="col-md-4 text-center mb-3 mb-md-0">
      <img
        src={profile}
        alt="Manasi Patil"
        className="rounded-circle"
        style={{ width: "300px", height: "300px", objectFit: "cover" }}
      />
    </div>

    {/* RIGHT SIDE - TEXT */}
    <div className="col-md-8 text-center text-md-start">
      <h1>Hello, I'm Manasi Patil 👋</h1>
      <p>I am a Frontend Developer passionate about building websites</p>

      <Link to="/contact_me" className="btn btn-light mt-2">
        Contact Me
      </Link>
    </div>

  </div>
</div>

      <hr />

      {/* About Section */}
      <div className="mt-4">
        <h3>About Me</h3>
        <p>
          I am a student learning web development. I enjoy creating modern and responsive websites using React and Bootstrap.
        </p>
      </div>

      <hr />

      {/* Skills Section */}
      <div className="mt-4">
  <h3>My Skills</h3>
  <span className="badge bg-primary m-1">HTML</span>
  <span className="badge bg-secondary m-1">CSS</span>
  <span className="badge bg-warning text-dark m-1">JavaScript</span>
  <span className="badge bg-info text-dark m-1">React</span>
  <span className="badge bg-success m-1">Bootstrap</span>
  <span className="badge bg-dark m-1">DOM</span>
</div>

      <hr />

      {/* Projects Section */}
      <div className="mt-4">
        <h3>Projects</h3>

        <div className="card p-3 mb-2 shadow-sm">
          <h5>Portfolio Website</h5>
          <p>My personal portfolio built using React</p>
        </div>

        <div className="card p-3 shadow-sm">
          <h5>Todo App</h5>
          <p>A simple todo app with add/delete features</p>
        </div>
      </div>

    </div>
  );
};

export default Home;