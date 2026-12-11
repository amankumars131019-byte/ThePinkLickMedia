import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { stats } from "@/content/stats";

/** Big serif numbers that count up in view. Hidden until real numbers are added. */
export function Stats() {
  if (stats.length === 0) return null;
  return (
    <section aria-label="Our numbers" className="border-b border-light-outline bg-warm-off-white py-section-sm text-ink-black md:py-section-lg">
      <dl className="container-site grid gap-10 sm:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="flex flex-col-reverse">
            <dt className="type-mono-label mt-4 text-muted-grey">{s.label}</dt>
            <dd className="type-stat flex items-start">
              {s.display ? <span>{s.display}</span> : <CountUp value={s.value} />}
              {s.suffix && <span className="font-light text-hot-pink">{s.suffix}</span>}
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
