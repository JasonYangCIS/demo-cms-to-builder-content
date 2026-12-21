export function CallToAction({
  heading,
  body,
  buttonText,
  buttonLink,
}: {
  heading: string;
  body: string;
  buttonText: string;
  buttonLink: string;
}) {
  return (
    <section className="mx-6 my-16 rounded-2xl bg-zinc-900 px-6 py-16 text-center text-white">
      <h2 className="mb-4 text-3xl font-semibold">{heading}</h2>
      <p className="mx-auto mb-8 max-w-xl text-zinc-300">{body}</p>
      {buttonText ? (
        <a
          href={buttonLink}
          className="rounded-full bg-white px-6 py-3 font-medium text-black hover:bg-zinc-200"
        >
          {buttonText}
        </a>
      ) : null}
    </section>
  );
}
