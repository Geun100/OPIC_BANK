// 심화 가이드 — 셀프 난이도(Self Assessment) 선택 전략
import Link from 'next/link';
import type { Metadata } from 'next';
import { withSeo } from '@/lib/seo/with-seo';
import { GuideArticle } from '@/components/guide-article';

export const metadata: Metadata = withSeo('/guide/self-assessment', {
  title: '오픽 난이도 선택 전략 — 목표 등급별 권장 단계와 재조정',
  description:
    '오픽 셀프 난이도(Self Assessment) 1~6단계를 목표 등급에 맞춰 고르는 기준, 난이도 5~6에서만 나오는 14~15번 문항, 시험 중간 재조정을 판단하는 방법과 5-5·6-6 표기의 의미를 정리했습니다.',
});

export default function Page() {
  return (
    <GuideArticle
      step="심화 가이드"
      title="난이도(Self Assessment) 선택 전략"
      intro="난이도는 '내 실력을 신고하는 칸'이 아니라 '어떤 문제를 받을지 고르는 칸'이에요."
      prev={{ href: '/guide/survey-combos', label: '서베이 조합 비교' }}
      next={{ href: '/guide/roleplay', label: '롤플레이 11~13번 공략' }}
    >
      <section>
        <h2>셀프 난이도란?</h2>
        <p className="mt-2">
          서베이가 끝나면 1단계부터 6단계까지 여섯 개의 설명 중 내 말하기 수준에 가까운 것을 골라요.
          이 선택에 따라 질문의 난이도와 문항 구성이 달라져요. 그리고 시험 중간에 “더 어려운 질문”,
          “비슷한 질문”, “더 쉬운 질문” 중 하나를 골라 한 번 다시 조정할 수 있어요.
        </p>
      </section>

      <section>
        <h2>목표 등급별 권장 난이도</h2>
        <ul>
          <li>
            <strong>IL ~ IM2 목표 → 3~4단계.</strong> 일상 주제를 안정적으로 설명하는 것이 목표라면,
            무리하게 높은 단계를 고르기보다 준비한 주제를 실수 없이 말하는 데 집중하세요.
          </li>
          <li>
            <strong>IM3 ~ IH 목표 → 4~5단계.</strong> 경험을 에피소드로 풀어내는 질문이 늘어나는
            구간이에요. IH가 목표라면 5단계를 많이 권해요.
          </li>
          <li>
            <strong>IH ~ AL 목표 → 5~6단계.</strong> 5~6단계를 고른 사람에게만 14~15번 어드밴스
            문항(비교·대조, 사회 이슈)이 나와요. AL을 가르는 구간이 바로 여기예요.
          </li>
        </ul>
      </section>

      <section>
        <h2>낮게 고르면 쉬워서 유리하지 않나요?</h2>
        <p className="mt-2">
          쉬운 질문을 받으면 말하기는 편해요. 하지만 수험 후기에서는 “높은 등급을 받으려면 그만큼
          어려운 질문에서 실력을 보여 줄 기회가 필요하다”는 의견이 많아요. 비교, 의견, 문제 해결처럼
          높은 등급의 특징이 드러나는 질문이 낮은 단계에서는 적게 나오기 때문이에요. 그래서 목표
          등급보다 지나치게 낮은 단계는 권하지 않아요. 반대로 준비 없이 6단계를 고르면 대응하기
          어려운 질문이 몰려서 답변이 무너질 수 있어요.{' '}
          <strong>
            목표 등급에 맞는 단계를 고르고, 그 단계에서 나오는 문제 유형을 준비하는 것
          </strong>
          이 가장 안전해요.
        </p>
      </section>

      <section>
        <h2>중간 재조정은 어떻게 판단하나요?</h2>
        <p className="mt-2">
          시험 중간에 난이도를 다시 고르는 화면이 나와요. 이때는 앞부분 답변이 어땠는지 기준으로
          판단하면 돼요.
        </p>
        <ul>
          <li>
            <strong>준비한 주제가 나와서 편하게 답했다면</strong> — “비슷하게”를 골라 흐름을
            유지하세요. 목표가 AL이고 여유가 있다면 “더 어렵게”도 고려할 수 있어요.
          </li>
          <li>
            <strong>몇 문제에서 크게 막혔다면</strong> — 한 단계 낮추는 것도 방법이에요. 다만 목표
            등급의 권장 단계보다 너무 낮아지지 않게 주의하세요.
          </li>
          <li>
            <strong>즉흥으로 바꾸지 않기</strong> — 시험 전에 “이럴 땐 유지, 이럴 땐 낮춤”을 정해
            두면 시험장에서 고민하는 시간이 줄어요.
          </li>
        </ul>
        <p className="mt-3">
          후기에서 보는 “5-5”, “6-6” 같은 표기는 처음 고른 난이도를 중간에 바꾸지 않고 유지했다는
          뜻이에요.
        </p>
      </section>

      <section>
        <h2>단계별로 준비할 문제 유형</h2>
        <ul>
          <li>
            <strong>3~4단계</strong> — 콤보 주제의 묘사·습관·경험 질문, 기본 롤플레이. 준비한 주제
            3~4개를 완벽하게 만드는 것이 우선이에요.
          </li>
          <li>
            <strong>5단계</strong> — 위 내용에 더해, 경험 질문을 시점(최근 vs 가장 기억에 남는)별로
            나눠 준비하고 비교형 질문도 연습하세요.
          </li>
          <li>
            <strong>6단계</strong> — 14~15번의 비교·대조와 사회 이슈 질문에 내 의견과 근거를 붙이는
            연습이 핵심이에요. “예전에는 이랬는데 지금은 이렇다, 그 이유는 이렇다” 구조를 여러
            주제에 적용해 보세요.
          </li>
        </ul>
      </section>

      <section>
        <h2>정리</h2>
        <p className="mt-2">
          난이도는 목표 등급에 맞춰 고르고, 고른 단계에서 나오는 문제 유형을 미리 준비하는 것이
          핵심이에요. 목표 등급별 권장 단계는{' '}
          <Link href="/survey" className="text-primary hover:underline">
            서베이 추천
          </Link>
          결과에도 함께 나와요. 등급 체계 자체가 헷갈린다면{' '}
          <Link href="/guide/grades" className="text-primary hover:underline">
            등급 체계 가이드
          </Link>
          를 먼저 읽어 보세요.
        </p>
      </section>
    </GuideArticle>
  );
}
