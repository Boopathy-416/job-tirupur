import { MapPin } from "lucide-react";

export default function JobCard({ job }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-yellow-400 transition">
      <h3 className="text-lg font-semibold text-yellow-400">
        {job.title}
      </h3>

      <p className="text-sm text-white/70 flex items-center gap-1 mt-1">
        <MapPin size={14} /> {job.location}
      </p>

      <p className="mt-2 text-white">{job.salary}</p>

      <button className="mt-4 w-full py-2 rounded-lg bg-yellow-400 text-black font-semibold">
        Contact
      </button>
    </div>
  );
}
