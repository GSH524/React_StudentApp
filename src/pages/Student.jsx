import React from "react";
import studentinfo from "../data/studentinfo";
import StudentCard from "../components/StudentCard";
import { Outlet } from "react-router-dom";

const Student = () => {
  return (
    <>    <div className="container  my-3">
       <div className=' row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4'> 
          {studentinfo.map((ele, i) => (
           <div className="col" key={i}>  <StudentCard  {...ele}/></div> 
          ))}
        
      </div>
    </div>
    <Outlet/>
    </>

    
  );
};

export default Student;
