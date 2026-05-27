import { PageContainer } from "./page-container";

type PlaceholderPageProps = {
  description: string;
  title: string;
};

export function PlaceholderPage({ description, title }: PlaceholderPageProps) {
  return (
    <PageContainer>
      <section className="rounded-xl border border-border bg-[--surface] p-6 shadow-[var(--shadow-sm)]">
        <p className="text-sm font-semibold uppercase text-[--text-secondary]">
          Dalam persiapan
        </p>
        <h2 className="mt-2 text-2xl font-bold text-[--text-primary]">{title}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[--text-secondary]">
          {description}
        </p>
      </section>
    </PageContainer>
  );
}
