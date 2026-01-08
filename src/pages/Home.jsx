import { useState } from "react";
import Navbar from "../components/navbar/Navbar";
import JobList from "../components/jobs/JobList";
import Marquee from "../components/common/Marquee";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <>
      <Navbar
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />
      <Marquee
        text="District Health Society, Tiruppur District – Recruitment for Lab Technician and Counsellor vacant posts in GMCH and PHCs under NHM supported	
District Health Society, Tiruppur District – Recruitment for Lab Technician and Counsellor vacant posts in GMCH and PHCs under NHM supported 
09/12/2025	24/12/2025 | Apply Now •  Government Jobs •  Latest Jobs • District Co-operative Milk Producer’s Union Limited, Aavin Tiruppur – Employment Notification for recruitment of Veterinary Consultant on contract basis	
District Co-operative Milk Producer’s Union Limited, Aavin Tiruppur – Employment Notification for recruitment of Veterinary Consultant on contract basis

01/12/2025	16/12/2025 | Apply Now •  Government Jobs •  Latest Jobs • Tamil Nadu Generation and Distribution Corporation Limited (TANGEDCO) – Recruitment Notification for Junior Assistant, Steno Typist and Other Vacancies  
Tamil Nadu Generation and Distribution Corporation Limited (TANGEDCO) – Recruitment Notification for Junior Assistant, Steno Typist and Other Vacancies"
        speed={80}
        direction="left"
      />

      <main className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold mt-10">
          Latest Jobs in Tirupur District
        </h2>

        <JobList activeCategory={activeCategory} />
      </main>
    </>
  );
}
