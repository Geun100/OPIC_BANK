// 서베이 추천 페이지 — 위저드 렌더링 + 사용법·예시 결과·FAQ + SEO 메타데이터
import Link from 'next/link';
import type { Metadata } from 'next';
import { withSeo } from '@/lib/seo/with-seo';
import { SurveyWizard } from '@/components/survey-wizard';
import { ToolGuide } from '@/components/tool-guide';
import { goalTierInfo, recommend } from '@/data/survey';

export const metadata: Metadata = withSeo('/survey', {
  title: '오픽 서베이 추천 — 나에게 유리한 조합 찾기',
  description:
    '목표 등급(IM·IH·AL)과 성향에 맞는 오픽 백그라운드 서베이 조합을 추천하고, 그 조합으로 연습할 수 있는 GPT 프롬프트까지 만들어 드립니다.',
});

const steps = [
  {
    title: '목표 등급 구간을 고르세요',
    desc: 'IL~IM2, IM3~IH, IH~AL 중 하나를 고르면 권장 난이도와 준비 전략이 정해져요.',
  },
  {
    title: '준비 스타일을 고르세요',
    desc: '이야기 하나를 여러 주제에 돌려 쓰고 싶은지(안전형), 주제마다 다른 소재를 준비하고 싶은지(다양형) 고르세요.',
  },
  {
    title: '실내형인지 야외형인지 고르세요',
    desc: '평소 실제로 하는 활동에 가까운 쪽을 고르면, 시험장에서 떠올릴 경험이 많아져요.',
  },
  {
    title: '결과를 받고 GPT 프롬프트를 복사하세요',
    desc: '추천 조합과 이유, 먼저 깊게 준비할 주제가 나와요. 함께 나오는 프롬프트를 ChatGPT 같은 AI에 붙여 넣으면 그 조합으로 질문을 받고 피드백을 받으며 연습할 수 있어요.',
  },
];

const faqs = [
  {
    q: '추천 조합을 그대로 골라도 되나요?',
    a: '출발점으로는 충분해요. 다만 실제로 해 본 활동일수록 구체적인 이야기가 나오기 쉬워요. 자신 있는 경험이 있다면 1~2개를 바꿔도 되는데, 영화·공연·콘서트처럼 소재가 서로 겹치는 묶음은 유지하는 게 좋아요.',
  },
  {
    q: '서베이에서 몇 개를 골라야 하나요?',
    a: '여가·취미·운동·휴가 항목을 합쳐 최소 12개를 채워야 시험이 진행돼요. 이 페이지의 기본 조합은 정확히 12개로 맞춰져 있어요.',
  },
  {
    q: '직장인이나 학생인데 "일 경험 없음", "학생 아님"을 골라도 되나요?',
    a: '수험 후기에서는 출제 범위를 줄이려고 이렇게 고르는 전략이 널리 쓰여요. 다만 고른 설정과 답변 내용이 서로 어긋나지 않게, 시험 내내 같은 설정으로 이야기하는 것이 중요해요.',
  },
  {
    q: '음악 감상이나 콘서트를 고르면 주의할 점이 있나요?',
    a: '내가 고른 주제의 롤플레이는 돌발이 아니라 서베이 출제로 나올 수 있어요. 음악 감상을 골랐다면 MP3, 콘서트를 골랐다면 티켓 관련 롤플레이를 같이 준비해 두세요.',
  },
  {
    q: '난이도는 서베이와 따로 정하나요?',
    a: '네. 서베이 다음 단계에서 1~6단계 중 스스로 고르고, 시험 중간에 한 번 다시 조정할 수 있어요. 목표 등급별 권장 난이도는 추천 결과에 함께 나오고, 자세한 기준은 난이도 선택 가이드에 정리했어요.',
  },
  {
    q: '오픽 뱅크가 AI 답변을 대신 써 주나요?',
    a: '아니요. 오픽 뱅크는 조합과 연습용 프롬프트만 만들어요. 답변은 내 경험으로 직접 만들어야 시험장에서 자연스럽게 나오기 때문이에요.',
  },
];

const exampleTier = goalTierInfo.episode;
const examplePicks = recommend('episode', { style: 'safe', place: 'indoor' });

export default function SurveyPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <p className="text-[13px] font-medium tracking-wide text-primary">SURVEY</p>
      <h1 className="mt-2 text-[34px]">서베이 추천</h1>
      <p className="mt-3 text-[16px] text-muted-foreground">
        오픽은 시험 범위를 내가 정하는 시험이에요. 백그라운드 서베이에서 무엇을 고르느냐가 시험의
        절반을 결정해요. 세 번의 선택으로 나에게 유리한 조합을 찾아보세요.
      </p>
      <p className="mt-2 text-[14px] text-muted-foreground">
        추천이 끝나면 그 조합으로 바로 연습할 수 있는{' '}
        <strong className="text-foreground">GPT 학습 프롬프트</strong>도 복사해 드려요.
      </p>
      <div className="mt-10">
        <SurveyWizard />
      </div>

      <ToolGuide
        steps={steps}
        exampleTitle="결과 예시 — IM3~IH 목표, 실내·안전형"
        example={
          <div className="text-[14px]">
            <p className="text-muted-foreground">
              {exampleTier.label} · 권장 {exampleTier.difficulty}
            </p>
            <p className="mt-1">{exampleTier.strategy}</p>
            <ul className="mt-4 flex flex-col gap-3">
              {examplePicks.map((p) => (
                <li key={p.category} className="border-t border-border pt-3">
                  <p className="text-[12px] text-muted-foreground">{p.category}</p>
                  <p className="mt-0.5 font-medium">{p.pick}</p>
                  <p className="mt-0.5 text-secondary-foreground">{p.reason}</p>
                </li>
              ))}
            </ul>
          </div>
        }
        faqs={faqs}
      />

      <p className="mt-12 text-[14px] text-muted-foreground">
        조합을 고르는 원리가 더 궁금하다면{' '}
        <Link href="/guide/survey-combos" className="text-primary hover:underline">
          서베이 조합 비교 가이드
        </Link>
        와{' '}
        <Link href="/guide/self-assessment" className="text-primary hover:underline">
          난이도 선택 가이드
        </Link>
        를 읽어 보세요.
      </p>
    </div>
  );
}
