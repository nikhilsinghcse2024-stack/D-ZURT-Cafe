import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Accessibility, Baby, Bike, ShoppingBag, Utensils } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { useApp } from "../context/AppContext";
import { SmartImage } from "../components/SmartImage";
import { FloatingDoodles } from "../components/FloatingDoodles";

const AnimatedCounter: React.FC<{
  target: number;
  suffix: string;
  decimals?: number;
}> = ({ target, suffix, decimals = 0 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 1200;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString("en-IN")}
      {suffix}
    </span>
  );
};

export const AboutSection: React.FC = () => {
  const { lang } = useApp();

  const iconMap: Record<string, React.ReactNode> = {
    "dine-in": <Utensils className="h-4 w-4 text-[#C58B4E]" />,
    takeaway: <ShoppingBag className="h-4 w-4 text-[#C58B4E]" />,
    delivery: <Bike className="h-4 w-4 text-[#C58B4E]" />,
    "kid-friendly": <Baby className="h-4 w-4 text-[#C58B4E]" />,
    wheelchair: <Accessibility className="h-4 w-4 text-[#C58B4E]" />,
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F6EFE6] py-20 sm:py-24 dark:bg-[#1E120E]"
    >
      <FloatingDoodles />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <p className="font-script text-2xl text-[#A66E36] dark:text-[#C58B4E]">
              Our Story · {siteConfig.brand.hindiName}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#2A1A14] sm:text-4xl dark:text-[#F6EFE6]">
              A warm, pure vegetarian corner in Kamla Nagar
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4A2F25] dark:text-[#E7D8C6]/85">
              Tucked along Pani Ki Tanki Road in Ghatwasan, D&apos;ZURT Cafe was created
              to be Agra&apos;s easy, feel-good hangout — where friends catch up over
              tandoori momos and loaded fries, couples linger over hot drinking chocolate
              and brownies, and families share creamy pasta without ever worrying about
              pure vegetarian kitchens.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#4A2F25] dark:text-[#E7D8C6]/85">
              Every plate is served hot, neat, and generously portioned at honest
              everyday prices ({siteConfig.brand.priceRangeText}, inclusive of all
              taxes). Come for a quick coffee, stay for the conversations.
            </p>

            {/* Facilities */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {siteConfig.facilities.map((fac) => (
                <span
                  key={fac.id}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C58B4E]/30 bg-[#FBF7F1] px-3.5 py-2 text-xs font-medium text-[#2A1A14] dark:bg-[#2A1A14] dark:text-[#F6EFE6]"
                >
                  {iconMap[fac.id]}
                  <span>{lang === "hi" ? fac.labelHi : fac.label}</span>
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            <SmartImage
              src={siteConfig.images.ambience}
              alt="Cosy interior corner at D'ZURT Cafe Kamla Nagar Agra"
              className="aspect-[3/4] rounded-2xl shadow-md"
            />
            <SmartImage
              src={siteConfig.images.hotChocolate}
              alt="Thick hot drinking chocolate and classic brownie"
              className="mt-8 aspect-[3/4] rounded-2xl shadow-md"
            />
          </motion.div>
        </div>

        {/* Animated Counters */}
        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-[#C58B4E]/25 pt-10 lg:grid-cols-4">
          {siteConfig.counters.map((c) => (
            <div key={c.label} className="text-center lg:text-left">
              <p className="font-display text-3xl font-bold text-[#2A1A14] sm:text-4xl dark:text-[#C58B4E]">
                <AnimatedCounter
                  target={c.value}
                  suffix={c.suffix}
                  decimals={c.decimals}
                />
              </p>
              <p className="mt-1 text-xs font-medium text-[#4A2F25]/80 sm:text-sm dark:text-[#E7D8C6]/75">
                {lang === "hi" ? c.labelHi : c.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
