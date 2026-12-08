// 심화 가이드 — 롤플레이 11~13번 공략 (질문하기·문제 해결·관련 경험)
import Link from 'next/link';
import type { Metadata } from 'next';
import { withSeo } from '@/lib/seo/with-seo';
import { GuideArticle } from '@/components/guide-article';

export const metadata: Metadata = withSeo('/guide/roleplay', {
  title: '오픽 롤플레이 11~13번 공략 — 질문하기·문제 해결·경험 말하기',
  description:
    '오픽 롤플레이 세트(11~13번)의 세 가지 유형별 답변 틀과 예시 문장, 자주 하는 실수를 정리했습니다. 질문 3~4개 하기, 문제 상황 설명과 대안 제시, 비슷한 내 경험 말하기를 순서대로 연습하세요.',
});

export default function Page() {
  return (
    <GuideArticle
      step="심화 가이드"
      title="롤플레이 11~13번 공략"
      intro="롤플레이는 틀이 거의 정해져 있어서, 틀만 익혀 두면 처음 보는 상황에서도 무너지지 않아요."
      prev={{ href: '/guide/self-assessment', label: '난이도 선택 전략' }}
      next={{ href: '/guide/sudden-topics', label: '돌발 주제 대비 전략' }}
    >
      <section>
        <h2>롤플레이는 어떻게 나오나요?</h2>
        <p className="mt-2">
          롤플레이는 시험의 네 번째 세트, 11~13번에 고정으로 나와요. 같은 상황을 두고 세 문제가
          이어지는데, 순서가 거의 일정해요.
        </p>
        <ul>
          <li>
            <strong>11번 — 질문하기.</strong> 주어진 상황에서 상대에게 질문 3~4개를 해요. 예를 들어
            “새로 생긴 헬스장에 전화해서 이용 방법을 물어보세요” 같은 문제예요.
          </li>
          <li>
            <strong>12번 — 문제 해결.</strong> 같은 상황에서 문제가 생겨요. 상황을 설명하고 대안을
            두세 개 제시해요.
          </li>
          <li>
            <strong>13번 — 관련 경험.</strong> 비슷한 문제를 실제로 겪었던 경험을 이야기해요.
          </li>
        </ul>
      </section>

      <section>
        <h2>11번 — 질문하기 틀</h2>
        <p className="mt-2">
          인사 → 상황 설명 → 질문 3~4개 → 마무리 인사 순서면 충분해요. 질문은 “언제, 얼마, 어떻게,
          무엇이 필요한지”처럼 서로 다른 정보를 묻도록 고르면 짧은 시간에 다양하게 말할 수 있어요.
        </p>
        <ul>
          <li>Hi, I&apos;m calling because I saw your ad and I have a few questions.</li>
          <li>First of all, what time do you open and close?</li>
          <li>Also, how much is a monthly membership?</li>
          <li>And do I need to bring anything on my first day?</li>
          <li>Okay, that&apos;s all I wanted to know. Thanks so much for your help.</li>
        </ul>
        <p className="mt-3">
          흔한 실수는 질문을 한두 개만 하고 끝내는 거예요. 문제가 “3~4개”를 요구하면 개수를 꼭
          채우세요.
        </p>
      </section>

      <section>
        <h2>12번 — 문제 해결 틀</h2>
        <p className="mt-2">
          사과(또는 양해) → 문제 상황 설명 → 대안 2~3개 → 상대의 선택을 묻고 마무리 순서예요. 대안을
          여러 개 내는 것이 핵심이에요.
        </p>
        <ul>
          <li>Hi, I&apos;m really sorry to bother you, but I have a problem.</li>
          <li>
            I bought tickets for tonight&apos;s show, but something came up and I can&apos;t make
            it.
          </li>
          <li>Would it be possible to change them to another date?</li>
          <li>If that&apos;s not possible, could I get a refund instead?</li>
          <li>Or maybe I could give them to a friend. Which option works best for you?</li>
        </ul>
        <p className="mt-3">
          문제를 설명하는 부분에서 “무엇이, 왜” 잘못됐는지 두세 문장으로 구체적으로 말하면 답변이
          훨씬 자연스러워져요.
        </p>
      </section>

      <section>
        <h2>13번 — 관련 경험 틀</h2>
        <p className="mt-2">
          12번과 비슷한 문제를 겪었던 경험을 과거형으로 이야기해요. 콤보 문제의 경험 질문과 같은
          구조로 답하면 돼요.
        </p>
        <ul>
          <li>
            <strong>언제·어디서</strong> — 작년 여름, 친구와 콘서트를 가기로 했을 때
          </li>
          <li>
            <strong>무슨 문제</strong> — 예매한 날짜를 잘못 확인해서 표가 하루 지난 것이었어요
          </li>
          <li>
            <strong>어떻게 해결</strong> — 현장 매표소에 사정을 설명했고, 남은 자리로 바꿔 받았어요
          </li>
          <li>
            <strong>느낀 점</strong> — 그 뒤로는 예매 내역을 꼭 두 번 확인해요
          </li>
        </ul>
        <p className="mt-3">
          딱 맞는 경험이 없다면, 비슷한 문제(예약 실수, 물건 고장, 일정 변경)를 겪었던 경험을
          가져와도 괜찮아요. 미리 “문제 해결 경험” 두세 개를 준비해 두면 대부분의 13번에 쓸 수
          있어요.
        </p>
      </section>

      <section>
        <h2>서베이에서 고른 주제의 롤플레이도 나와요</h2>
        <p className="mt-2">
          내가 고른 주제의 롤플레이는 돌발이 아니라 서베이 출제로 나올 수 있어요. 음악 감상을
          골랐다면 MP3 플레이어, 콘서트를 골랐다면 티켓 관련 상황이 대표적이에요. 서베이 조합을
          정했다면 그 주제로 11~13번을 한 세트씩 연습해 두세요.
        </p>
      </section>

      <section>
        <h2>연습 방법</h2>
        <ul>
          <li>세 유형의 틀을 종이에 적고, 상황만 바꿔 가며 소리 내어 말해 보세요.</li>
          <li>11번은 질문 개수, 12번은 대안 개수, 13번은 과거형 유지를 체크 포인트로 삼으세요.</li>
          <li>
            유형별 예시 질문과 답안은{' '}
            <Link href="/questions/roleplay" className="text-primary hover:underline">
              롤플레이 질문 모음
            </Link>
            에서 볼 수 있어요.
          </li>
        </ul>
      </section>
    </GuideArticle>
  );
}
