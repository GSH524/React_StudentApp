import React from "react";
import { useParams } from "react-router-dom";
import studentinfo from "../data/studentinfo";

const Marks = () => {
  const { sid } = useParams();
  const studentData = studentinfo.find((ele) => ele.id == sid);

  const { name, img_url, roll_no, marks } = studentData;

  return (
    <div className="container mt-4">
      <div className="card mx-auto shadow" style={{ maxWidth: "600px" }}>
        <div className="card-header bg-primary text-white text-center">
          <h4>Student Marks Card</h4>
        </div>

        <div className="card-body text-center">
          <img
            src={img_url}
            alt="Profile"
            className="img-fluid rounded-circle mb-3"
            style={{ width: "180px", height: "180px", objectFit: "cover" }}
          />

          <h5 className="card-title">{name}</h5>
          <p className="card-text text-muted">Roll No: {roll_no}</p>

          <ul className="list-group text-start mt-3">
            <li className="list-group-item">
              <strong>Marks:</strong>
              <ul className="list-group mt-2">
                {Object.entries(marks).map(([subject, score], index) => (
                  <li className="list-group-item text-capitalize" key={index}>
                    {subject}: <strong>{score}</strong>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Marks;
