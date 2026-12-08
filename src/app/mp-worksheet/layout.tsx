// MP 워크시트 레이아웃 — 메타데이터 + 서버 렌더링 사용법·예시·FAQ (page.tsx가 클라이언트 컴포넌트라 여기서 지정)
import Link from 'next/link';
import type { Metadata } from 'next';
import { withSeo } from '@/lib/seo/with-seo';
import { ToolGuide } from '@/components/tool-guide';
import { mpWorksheetExamples } from '@/data/mp-worksheet-examples';

export const metadata: Metadata = withSeo('/mp-worksheet', {
  title: 'MP 워크시트 — 답변 구조 정리 도구',
  description:
    '주제별로 Main Point → Reason·Detail → Feeling 순서로 내 답변을 한 줄씩 정리하고, 실제로 말할 영어 문장까지 채워보는 오픽 답변 구조화 도구입니다.',
});

const steps = [
  {
    title: '주제를 고르고 Main Point를 한 문장으로 쓰세요',
    desc: '질문에 대한 결론부터 정해요. "제일 좋아하는 자리는 창가 소파예요"처럼 한 문장이면 충분해요. 한국어로 써도 괜찮아요.',
  },
  {
    title: 'Reason·Detail에 이유와 에피소드를 채우세요',
    desc: '왜 그런지, 언제 어떤 일이 있었는지를 적어요. 답변 길이는 대부분 여기서 늘어나요.',
  },
  {
    title: 'Feeling으로 마무리 문장을 정하세요',
    desc: '그래서 어떤 기분인지 한 줄로 정리하면 답변이 자연스럽게 끝나요.',
  },
  {
    title: '실제로 말할 영어 문장과 키워드를 적으세요',
    desc: '문장 2~3개와 핵심 키워드를 적어 두고, 나중에는 키워드만 보고 다시 말해 보세요. 통째로 외운 답변보다 시험장에서 덜 막혀요.',
  },
];

const faqs = [
  {
    q: 'MP가 뭔가요?',
    a: 'Main Point의 줄임말로, 질문에 대한 내 답의 결론 한 문장이에요. 결론부터 말하고 이유·에피소드·감정을 붙이면 답변이 흐트러지지 않아요.',
  },
  {
    q: '왜 한국어로 먼저 정리하나요?',
    a: '무슨 말을 할지(내용)와 어떻게 말할지(영어)를 한꺼번에 고민하면 쉽게 막혀요. 내용을 먼저 한국어로 정해 두면 영어 문장을 만드는 데만 집중할 수 있어요.',
  },
  {
    q: '내가 쓴 워크시트는 어디에 저장되나요?',
    a: '지금 쓰고 있는 브라우저에만 저장되고 서버로 보내지 않아요. 브라우저 데이터를 지우거나 다른 기기에서 열면 보이지 않으니, 중요한 내용은 따로 옮겨 두세요.',
  },
  {
    q: '워크시트 하나를 여러 주제에 써도 되나요?',
    a: '네. 영화·공연·콘서트처럼 소재가 겹치는 주제는 같은 에피소드를 장소와 대상만 바꿔서 쓸 수 있어요. 서베이를 이렇게 묶어 고르면 준비할 워크시트 수가 줄어요.',
  },
  {
    q: '문장을 통째로 외워야 하나요?',
    a: '권하지 않아요. 한 단어만 막혀도 답변 전체가 멈추기 쉬워요. 키워드 흐름만 기억하고 매번 조금씩 다르게 말해 보는 연습이 더 안전해요.',
  },
];

const example = mpWorksheetExamples[0];

export default function MpWorksheetLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <div className="mx-auto max-w-3xl px-5 pb-16">
        <ToolGuide
          steps={steps}
          exampleTitle={`작성 예시 — ${example.topicName}`}
          example={
            <div className="flex flex-col gap-3 text-[14px]">
              <p>
                <span className="font-medium">Main Point</span> · {example.mp}
              </p>
              <p>
                <span className="font-medium">Reason·Detail</span> · {example.reasonDetail}
              </p>
              <p>
                <span className="font-medium">Feeling</span> · {example.feeling}
              </p>
              <ul className="mt-1 list-disc pl-5 text-secondary-foreground">
                {example.sentences.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="text-muted-foreground">키워드 · {example.keywords.join(' / ')}</p>
            </div>
          }
          faqs={faqs}
        />
        <p className="mt-12 text-[14px] text-muted-foreground">
          답변을 IH 수준으로 늘리는 방법은{' '}
          <Link href="/guide/im-to-ih" className="text-primary hover:underline">
            IM에서 IH로 올리는 법
          </Link>
          에 자세히 정리했어요.
        </p>
      </div>
    </>
  );
}
