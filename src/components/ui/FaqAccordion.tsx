export type FaqItem = {
  question: string;
  answer: string;
};

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left">
            <span className="title-20 text-ink transition-colors group-hover:text-teal-700">
              {item.question}
            </span>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="size-5 shrink-0 text-teal-700 transition-transform duration-200 group-hover:text-coral-500 group-open:rotate-180"
            >
              <path
                d="M3.75 6L8 10.25L12.25 6"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </summary>
          <p className="body-16 mt-4 max-w-[760px] pr-10 text-ink-70">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
