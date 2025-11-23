import React from 'react';
import { useParams, Link } from 'react-router-dom';
import studentinfo from "../data/studentinfo";

const StudentDetails = () => {
  const { sid } = useParams();

  const stdinfo = studentinfo.find(ele => ele.id == sid);

  const { id, img_url, name, roll_no } = stdinfo;

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">

          <div className="card shadow-lg">
            <img 
              src={img_url} 
              className="card-img-top" 
              alt="profile" 
              style={{ height: "250px", objectFit: "cover" }}
            />

            <div className="card-body text-center">
              <h4 className="card-title">{name}</h4>
              <h6 className="text-muted mb-3">
                <strong>Roll No:</strong> {roll_no}
              </h6>

              <div className="d-flex justify-content-around mt-3">

                <Link to={`/student/${id}/profile`} className="btn btn-primary btn-sm">
                  Profile
                </Link>

                <Link to={`/student/${id}/attendance`} className="btn btn-success btn-sm">
                  Attendance
                </Link>

                <Link to={`/student/${id}/marks`} className="btn btn-info btn-sm text-white">
                  Marks
                </Link>

              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default StudentDetails;
