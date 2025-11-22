"use client";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function Stats({ metrics = [] }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  const items = metrics.length
    ? metrics
    : [
        { label: "Happy Members", value: 10000, suffix: "+" },
        { label: "Diabetes Reversal Rate", value: 85, suffix: "%" },
        { label: "Client Satisfaction", value: 95, suffix: "%" },
      ];

  return (
    <div ref={ref} className="flex gap-4 flex-wrap p-4">
      {items.map((m, i) => (
        <div
          key={i}
          className="min-w-[158px] flex-1 bg-[#e6f4f1] p-6 rounded-lg"
        >
          <p className="text-fitText font-medium">{m.label}</p>
          <p className="text-2xl font-bold text-fitText">
            {inView ? <CountUp end={m.value} duration={1.5} /> : 0}
            {m.suffix}
          </p>
        </div>
      ))}
    </div>
  );
}
