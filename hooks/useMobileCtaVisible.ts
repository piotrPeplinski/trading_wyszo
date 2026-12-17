import { useEffect, useState } from "react";

export const useMobileCtaVisible = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const pricing = document.getElementById("cennik")?.getBoundingClientRect();
      const inPricing =
        !!pricing && pricing.top < window.innerHeight * 0.75 && pricing.bottom > 80;
      setVisible(window.scrollY > 560 && !inPricing);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return visible;
};
