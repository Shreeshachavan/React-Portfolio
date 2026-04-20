import { Link, Outlet, useParams } from "react-router-dom";
import projectList from "../projectList";

const ProjectDetails = () => {
  const { projectID } = useParams();

  const PROJECT = projectList.find(
    (p) => p.id === Number(projectID)
  );

  if (!PROJECT) {
    return (
      <div className="container mt-5 text-center">
        <h4 className="text-dark">Project Not Found</h4>
      </div>
    );
  }

  return (
    <div className="container my-5">

      <div className="card shadow p-4 border-0">
        <div className="row g-4">

          {/* DETAILS FULL WIDTH */}
          <div className="col-12">

            <h2 className="mb-1">{PROJECT.title}</h2>

            <small className="text-muted">{PROJECT.year}</small>

            <p className="mt-3 text-secondary">
              {PROJECT.description}
            </p>

            {/* TOOLS */}
            <div className="mb-3">
              <h6 className="mb-2">Technologies Used</h6>

              <div className="d-flex flex-wrap gap-2">
                {PROJECT.tools.map((tool, i) => (
                  <span key={i} className="badge bg-secondary">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* BUTTON */}
            <a
              href={PROJECT.githubLink}
              target="_blank"
              rel="noreferrer"
              className="btn btn-dark btn-sm"
            >
              View Code
            </a>

            {/* LIKE + COMMENTS */}
            <div className="d-flex gap-3 mt-4">

              <Link to="like" className="btn btn-outline-success btn-sm">
                👍 Like
              </Link>

              <Link to="comments" className="btn btn-outline-primary btn-sm">
                💬 Comments
              </Link>

            </div>

            {/* NESTED OUTPUT */}
            <div className="mt-3 border-top pt-3">
              <Outlet />
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;