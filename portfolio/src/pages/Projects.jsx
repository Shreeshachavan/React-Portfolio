import { Link } from 'react-router-dom';
import projects from '../projectList';

const Projects = () => {
  return (
    <div className="container my-5">

      <h1 className="text-center mb-5">Projects List</h1>

      <div className="row g-4">

        {projects.map((p, i) => (
          <div className="col-12 col-sm-6 col-md-3 d-flex justify-content-center" key={i}>

            <div className="card shadow-sm h-100 w-100" style={{ maxWidth: "18rem" }}>

              <div className="card-body text-center">

                <h5 className="card-title">{p.title}</h5>

                <h6 className="card-subtitle mb-3 text-muted">
                  {p.year}
                </h6>

                <Link
                  to={`/projects/${p.id}`}
                  className="btn btn-outline-primary btn-sm"
                >
                  View Details
                </Link>

              </div>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Projects;