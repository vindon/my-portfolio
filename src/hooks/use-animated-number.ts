import { useEffect, useState } from "react";
import { animate, useInView } from "framer-motion";
import { RefObject } from "react";

export function useAnimatedNumber(
  ref: RefObject<HTMLElement | null>,
  end: number,
  duration: number = 2
) {
  const [value, setValue] = useState(0);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, end, {
        duration,
        ease: "easeOut",
        onUpdate: (latest) => {
          setValue(Math.floor(latest));
        },
      });

      return () => controls.stop();
    }
  }, [isInView, end, duration]);

  return value;
}
