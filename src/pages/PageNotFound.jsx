import React from "react";
import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div className="container text-center mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow p-4">
            <h1 className="display-4 text-danger fw-bold">404</h1>
            <h3 className="mb-3">Page Not Found</h3>
            <p className="text-muted">Oops! The page you are looking for doesn’t exist.</p>

            <Link to="/" className="btn btn-primary mt-3">
              ⬅ Go Back Home
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PageNotFound;
