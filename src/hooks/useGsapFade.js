import { useEffect } from "react";
import gsap from "gsap";

export const useGsapFade = (ref) => {
  useEffect(() => {
    gsap.from(ref.current, {
      opacity: 0,
      y: 40,
      duration: 0.6,
    });
  }, []);
};
