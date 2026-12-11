import Link from "next/link";
import { BookCallButton } from "@/components/layout/Booking";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import type { Service } from "@/content/types";

/** Services index card (design: services_detail screen). */
export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-light-outline bg-pure-white p-6 transition-[transform,box-shadow] duration-300 ease-card hover:-translate-y-1.5 hover:shadow-card-hover md:p-10">
      <div className="flex items-center justify-between gap-4">
        <p className="type-mono-label text-deep-magenta">
          {String(index + 1).padStart(2, "0")} / {service.category}
        </p>
        <ServiceIcon name={service.icon} className="size-6 text-ink-black" />
      </div>
      <h2 className="type-headline-md mt-6">
        <Link href={`/services/${service.slug}`} className="hover:text-deep-magenta">
          {service.name}
        </Link>
      </h2>
      <p className="mt-4 text-body-md text-muted-grey md:text-[1.0625rem] md:leading-[1.6]">{service.intro}</p>
      <ul className="mt-6 flex flex-col gap-2.5">
        {service.included.slice(0, 4).map((item) => (
          <li key={item} className="flex items-center gap-3 text-body-sm">
            <span className="size-1.5 shrink-0 rounded-full bg-hot-pink" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-light-outline pt-5">
          <Link href={`/services/${service.slug}`} className="type-mono-label text-muted-grey hover:text-ink-black">
            See details<span className="sr-only">: {service.name}</span> →
          </Link>
          <BookCallButton variant="dark" size="sm">
            {service.cta}
          </BookCallButton>
        </div>
      </div>
    </article>
  );
}
