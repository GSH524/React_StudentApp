import React from 'react'
import { useParams } from "react-router-dom";
import studentinfo from "../data/studentinfo";

const Attendence = () => {
  const { sid } = useParams();
  const studentData = studentinfo.find((ele) => ele.id == sid);

  const { name, img_url, roll_no,attendance} = studentData;

  return (
    <div className="container mt-4">
      <div className="card mx-auto shadow" style={{ maxWidth: "600px" }}>
        <div className="card-header bg-primary text-white text-center">
          <h4>Student Attendance Card</h4>
        </div>

        <div className="card-body text-center">
          <img
            src={img_url}
            alt="Profile"
            className="img-fluid rounded-circle mb-3"
            style={{ width: "150px", height: "150px", objectFit: "cover" }}
          />

          <h5 className="card-title">{name}</h5>
          <p className="card-text text-muted">Roll No: {roll_no}</p>
          <p className="card-title">Attendance: {attendance}%</p>
        
        </div>
      </div>
    </div>
  );
}

export default Attendence
