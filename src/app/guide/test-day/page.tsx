// 심화 가이드 — 시험 당일 체크리스트 (전날 밤 ~ 시험 종료)
import Link from 'next/link';
import type { Metadata } from 'next';
import { withSeo } from '@/lib/seo/with-seo';
import { GuideArticle } from '@/components/guide-article';

export const metadata: Metadata = withSeo('/guide/test-day', {
  title: '오픽 시험 당일 체크리스트 — 전날 밤부터 시험 종료까지',
  description:
    '오픽 시험 전날 정리할 것, 시험장 도착 전 확인할 것, 오리엔테이션 20분 동안 할 일, 본 시험 40분의 시간 배분과 막혔을 때 대처법을 순서대로 정리한 체크리스트입니다.',
});

export default function Page() {
  return (
    <GuideArticle
      step="심화 가이드"
      title="시험 당일 체크리스트"
      intro="준비를 잘 해 놓고 당일 실수로 흔들리는 경우가 많아요. 전날 밤부터 순서대로 확인하세요."
      prev={{ href: '/guide/sudden-topics', label: '돌발 주제 대비 전략' }}
    >
      <section>
        <h2>전날 밤</h2>
        <ul>
          <li>
            <strong>서베이에서 고를 항목을 메모로 정리하세요.</strong> 연습한 조합과 똑같이 고르는
            것이 가장 중요해요. 시험장에서 즉흥으로 바꾸면 준비한 답변을 쓸 수 없어요.
          </li>
          <li>
            <strong>난이도 계획을 정하세요.</strong> 처음에 몇 단계를 고를지, 중간 재조정에서 어떤
            경우에 유지하고 어떤 경우에 낮출지 미리 정해 두세요.
          </li>
          <li>
            <strong>주제별 키워드 카드를 훑어보세요.</strong> 전체 답변을 다시 외우기보다, 주제마다
            키워드 다섯 개 정도만 확인하는 편이 덜 지치고 시험장에서 더 잘 떠올라요.
          </li>
          <li>
            <strong>자기소개는 짧게 준비하세요.</strong> 1번 자기소개는 채점에 들어가지 않는다고
            알려져 있어요. 길게 외울 필요 없이 30초 안팎이면 충분해요.
          </li>
          <li>
            <strong>신분증과 시험 장소·시간을 확인하세요.</strong> 인정되는 신분증 종류와 입실 마감
            시간은 반드시 OPIc 공식 홈페이지와 접수 안내 메일로 확인하세요.
          </li>
        </ul>
      </section>

      <section>
        <h2>시험장 도착 전</h2>
        <ul>
          <li>여유 있게 도착해서 입실 절차에 쫓기지 않게 하세요.</li>
          <li>
            가는 길에 짧게 영어로 혼잣말을 해 보세요. 오늘 한 일을 영어로 설명하는 정도면 입이
            풀려요.
          </li>
          <li>필러 문장 두세 개를 한 번씩 소리 내어 말해 두면 막혔을 때 자연스럽게 나와요.</li>
        </ul>
      </section>

      <section>
        <h2>오리엔테이션 20분</h2>
        <p className="mt-2">
          오픽은 총 60분 중 앞의 약 20분이 오리엔테이션이에요. 서베이, 난이도 선택, 녹음 테스트가
          여기서 진행돼요.
        </p>
        <ul>
          <li>
            <strong>서베이</strong> — 전날 정리한 메모 그대로 고르세요. 여가·취미·운동·휴가에서 최소
            12개를 채워야 다음으로 넘어가요.
          </li>
          <li>
            <strong>난이도</strong> — 미리 정한 단계를 고르세요. 화면의 설명을 읽고 흔들리지 않는
            것이 중요해요.
          </li>
          <li>
            <strong>녹음 테스트</strong> — 실제 답변과 같은 목소리 크기로 말해 보세요. 너무 작게
            말하면 녹음이 잘 안 들릴 수 있어요.
          </li>
        </ul>
      </section>

      <section>
        <h2>본 시험 40분</h2>
        <ul>
          <li>
            <strong>시간 배분</strong> — 15문항을 약 40분 안에 답해요. 한 문항에 너무 오래 머물면
            뒤의 어려운 문항에서 시간이 부족해질 수 있어요. 1분 30초 안팎을 기준으로 삼으세요.
          </li>
          <li>
            <strong>질문 듣기</strong> — 질문을 들으며 “묘사인지, 습관인지, 경험인지”와 물어본
            항목(언제·어디서·누구와)을 먼저 파악하세요.
          </li>
          <li>
            <strong>막혔을 때</strong> — 침묵하지 말고 필러로 시작하세요. “That&apos;s a good
            question. Let me think…” 한 문장이면 생각할 시간이 생겨요.
          </li>
          <li>
            <strong>준비하지 않은 주제가 나오면</strong> — 비슷한 주제에서 준비한 에피소드를 가져와
            장소나 대상만 바꿔서 답하세요.
          </li>
          <li>
            <strong>실수했을 때</strong> — 앞 문장을 고치려고 멈추기보다 “I mean…”으로 바로 고쳐
            말하고 넘어가세요. 한 번의 실수보다 흐름이 끊기는 것이 더 아쉬워요.
          </li>
        </ul>
      </section>

      <section>
        <h2>시험이 끝난 뒤</h2>
        <ul>
          <li>
            기억나는 질문과 막혔던 부분을 바로 적어 두세요. 다시 응시하게 되면 가장 좋은 연습 자료가
            돼요.
          </li>
          <li>성적 발표 일정과 확인 방법은 공식 홈페이지 안내를 따르세요.</li>
        </ul>
      </section>

      <section>
        <h2>함께 보면 좋은 글</h2>
        <ul>
          <li>
            <Link href="/guide/exam-process" className="text-primary hover:underline">
              시험 진행 방식
            </Link>{' '}
            — 세트 구성과 문항 순서를 다시 확인하고 싶다면
          </li>
          <li>
            <Link href="/guide/sudden-topics" className="text-primary hover:underline">
              돌발 주제 대비 전략
            </Link>{' '}
            — 처음 보는 주제에서 무너지지 않으려면
          </li>
          <li>
            <Link href="/tips" className="text-primary hover:underline">
              오픽 TIP
            </Link>{' '}
            — 답변 구조와 자연스러운 말하기 요령
          </li>
        </ul>
      </section>
    </GuideArticle>
  );
}
