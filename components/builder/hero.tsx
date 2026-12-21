export function Hero({
  heading,
  subheading,
  ctaText,
  ctaLink,
}: {
  heading: string;
  subheading: string;
  ctaText: string;
  ctaLink: string;
}) {
  return (
    <section className="flex flex-col items-center gap-6 px-6 py-24 text-center">
      <h1 className="max-w-3xl text-5xl font-semibold tracking-tight">{heading}</h1>
      <p className="max-w-2xl text-lg text-zinc-600">{subheading}</p>
      {ctaText ? (
        <a
          href={ctaLink}
          className="rounded-full bg-black px-6 py-3 text-white hover:bg-zinc-800"
        >
          {ctaText}
        </a>
      ) : null}
    </section>
  );
}
