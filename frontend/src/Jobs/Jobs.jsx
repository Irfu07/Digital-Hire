import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../Services/axios";

const Jobs = () => {
  const location = useLocation();
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);

    const category = params.get("category") || "";
    const type = params.get("type") || "";
    const company = params.get("company") || "";

    API.get(`/jobs?category=${category}&type=${type}&company=${company}`)
      .then(res => setJobs(res.data));
      
  }, [location.search]);

  return (
    <div style={{ marginTop: "80px" }}>
      <h2>Jobs</h2>

      {jobs.map(job => (
        <div key={job._id}>
          <h3>{job.title}</h3>
          <p>{job.company}</p>
          <p>{job.category}</p>
          <p>{job.type}</p>
        </div>
      ))}
    </div>
  );
};

export default Jobs;