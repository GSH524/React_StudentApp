import React from "react";
import { Link } from "react-router-dom";
 

const StudentCard = (props) => {
    let { id,name, img_url, roll_no } = props || {}
   

    
  return (
    <>
      <div className="card border border-secondary border-3 shadow">
        <img src={img_url} className="card-img-top" alt="profile" height={"200px"} />
        <div className="card-body">
          <h5 className="card-title">{name}</h5>
          <h6 className="card-subtitle mb-2 text-body-secondary"><strong>Roll No:</strong>{roll_no}</h6>
          <Link to={`/student/${id}`} className="card-link">
            <button type="button" class="btn btn-outline-primary">See Details</button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default StudentCard;
