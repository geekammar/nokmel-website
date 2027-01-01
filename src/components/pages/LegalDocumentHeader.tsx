import { Container } from '@/components/ui/Container';
import { LegalBackLink } from './LegalTabs';

export function LegalDocumentHeader({ title, intro }: { title: string; intro: string }) {
  return <div className="pt-5 pb-2 sm:pt-8">
    <Container className="flex max-w-3xl flex-col gap-2">
      <LegalBackLink />
      <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{title}</h1>
      <p className="text-base leading-relaxed text-text-secondary sm:text-lg">{intro}</p>
    </Container>
  </div>;
}

export function LegalContents({ sections }: { sections: readonly { heading: string }[] }) {
  return <nav aria-label="محتويات السياسة" className="rounded-card border border-border-subtle bg-surface p-4">
    <h2 className="font-semibold">محتويات السياسة</h2>
    <ul className="mt-2 list-none space-y-1 p-0">
      {sections.map(({ heading }, index) => <li key={heading}><a href={`#section-${index + 1}`} className="inline-flex min-h-control items-center text-sm text-action-secondary underline underline-offset-4">{heading}</a></li>)}
    </ul>
  </nav>;
}
