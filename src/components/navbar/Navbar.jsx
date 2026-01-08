import { Locate, LocateFixedIcon, LocateIcon, Map } from "lucide-react";
import CategoryNav from "./CategoryNav";

export default function Navbar({ activeCategory, setActiveCategory }) {
  return (
    <nav className="sticky top-0 bg-teal-950 z-50 border-b  border-black">
      <div className="max-w-7xl border-b  mx-auto px-4 py-4 flex justify-between">
        <h1 className="md:text-xl text-white/70 text-md font-bold  pr-4 text-black-400">
           <span className="md:text-3xl text-2xl text-yellow-500">தி</span>ருப்பூர் மாவட்டம் வேலைவாய்ப்பு தகவல்கள்  <img src="https://res.cloudinary.com/dpm3bum4n/image/upload/v1765423407/ok_1_coin_fwkwh2.png " width={40}  className="shadow-2xl  inline-block mb-1 ml-2" size={18} />
        </h1>
 
        <p className="text-gray-400 text-xs tracking-wider italic mt-1">
          திருப்பூரின் திறமையான தொழிலாளர்களுக்கான <br /> No 1. வேலைவாய்ப்பு இணையதளம்
        </p>
        {/* <span className="text-xs md:mt-2 mt-1 text-white/20">By Bpy Creations © 2026</span> */}
      </div>

      <CategoryNav
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />
    </nav>
  );
}
