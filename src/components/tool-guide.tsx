// 도구 페이지 하단 설명 — 사용법·예시 결과·FAQ를 서버에서 렌더링 (FAQPage 구조화 데이터 포함)
type Faq = { q: string; a: string };

type Props = {
  steps: { title: string; desc: string }[];
  exampleTitle: string;
  example: React.ReactNode;
  faqs: Faq[];
};

export function ToolGuide({ steps, exampleTitle, example, faqs }: Props) {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="mt-20 flex flex-col gap-14 border-t border-border pt-14 text-[15px] leading-relaxed">
      <section>
        <h2 className="text-[22px] tracking-tight">이렇게 사용해요</h2>
        <ol className="mt-5 flex flex-col gap-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-[12px] font-medium text-primary-foreground">
                {i + 1}
              </span>
              <div>
                <p className="font-medium">{s.title}</p>
                <p className="mt-1 text-[14px] text-muted-foreground">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-[22px] tracking-tight">{exampleTitle}</h2>
        <div className="mt-5 rounded-xl border border-border bg-card p-5">{example}</div>
      </section>

      <section>
        <h2 className="text-[22px] tracking-tight">자주 묻는 질문</h2>
        <dl className="mt-5 flex flex-col gap-6">
          {faqs.map((f) => (
            <div key={f.q}>
              <dt className="font-medium">Q. {f.q}</dt>
              <dd className="mt-1.5 text-[14px] text-secondary-foreground">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />
    </div>
  );
}
