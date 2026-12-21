export function FeatureGrid({
  heading,
  features,
}: {
  heading: string;
  features: { title: string; description: string }[];
}) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      {heading ? (
        <h2 className="mb-10 text-center text-3xl font-semibold">{heading}</h2>
      ) : null}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {(features ?? []).map((f, i) => (
          <div key={i} className="rounded-xl border border-zinc-200 p-6">
            <h3 className="mb-2 text-lg font-semibold">{f.title}</h3>
            <p className="text-zinc-600">{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
