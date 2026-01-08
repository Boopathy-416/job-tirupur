import JobCard from "./JobCard";
import { jobs } from "../../data/jobs";

export default function JobList({ activeCategory }) {
  const filteredJobs =
    activeCategory === "All"
      ? jobs
      : jobs.filter((job) => job.category === activeCategory);

  return (
    <div className="grid md:grid-cols-3  gap-3 mt-10">
      {filteredJobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}
