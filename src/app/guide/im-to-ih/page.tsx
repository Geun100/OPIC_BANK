// 심화 가이드 — IM에서 IH로 올리는 법
import Link from 'next/link';
import type { Metadata } from 'next';
import { withSeo } from '@/lib/seo/with-seo';
import { GuideArticle } from '@/components/guide-article';

export const metadata: Metadata = withSeo('/guide/im-to-ih', {
  title: '오픽 IM에서 IH로 올리는 법 — 흔한 정체 원인과 2주 루틴',
  description:
    '오픽 IM에 계속 머무는 흔한 이유 4가지(짧은 답변, 묘사만 나열, 시제 혼동, 질문 일부만 답하기)와 IH를 목표로 할 때 바꿔야 할 연습 방법, 2주 루틴을 정리했습니다.',
});

export default function Page() {
  return (
    <GuideArticle
      step="심화 가이드"
      title="IM에서 IH로 올리는 법"
      intro="IM과 IH를 가르는 건 어려운 단어가 아니라, 질문에 맞게 충분히 길고 정돈된 답을 하느냐예요."
      next={{ href: '/guide/survey-combos', label: '서베이 조합 비교' }}
    >
      <section>
        <h2>IM과 IH는 무엇이 다른가요?</h2>
        <p className="mt-2">
          IM은 일상 주제를 문장으로 이어 말할 수 있는 단계이고, IH는 예상하지 못한 질문에도 당황하지
          않고 설명하고 비교할 수 있는 단계예요. 차이는 “영어를 얼마나 아느냐”보다{' '}
          <strong>질문 하나를 끝까지 책임지고 답하느냐</strong>에 가까워요. IM에서 오래 머무는
          사람들의 답변을 보면 대부분 문법이 크게 틀리지는 않아요. 대신 짧고, 같은 말을 반복하고,
          질문이 요구한 내용을 다 채우지 못하는 경우가 많아요.
        </p>
      </section>

      <section>
        <h2>IM에 머무는 흔한 이유 4가지</h2>
        <ul>
          <li>
            <strong>답변이 짧아요.</strong> 서너 문장으로 끝나면 보여 줄 수 있는 실력도 그만큼
            줄어요. 수험 후기에서 자주 언급되는 IH 기준은 문항당 평균 10문장, 1분 30초 내외예요.
          </li>
          <li>
            <strong>묘사만 나열해요.</strong> “공원이 크고, 나무가 많고, 벤치가 있어요”처럼 사실만
            늘어놓으면 길어져도 단조로워요. 이유와 내 경험이 붙어야 이야기가 돼요.
          </li>
          <li>
            <strong>시제가 섞여요.</strong> “최근에 다녀온 경험”을 묻는데 현재형으로 답하는 실수가
            많아요. 경험 질문은 과거형으로 시작해서 과거형으로 끝내는 것만 지켜도 답변이 훨씬
            안정적으로 들려요.
          </li>
          <li>
            <strong>질문의 일부만 답해요.</strong> “언제, 어디서, 누구와, 무엇이 기억에 남았는지”를
            묻는 질문에 장소만 길게 말하고 끝나는 경우예요. 질문을 들으면 요구한 항목을 먼저
            머릿속으로 세어 보세요.
          </li>
        </ul>
      </section>

      <section>
        <h2>답변을 늘리는 가장 쉬운 방법은 구조예요</h2>
        <p className="mt-2">
          길게 말하려고 애쓰면 오히려 같은 말을 반복하게 돼요. 대신 답변의 칸을 미리 정해 두면 칸을
          채우는 것만으로 자연스럽게 길어져요. 오픽 뱅크에서 권하는 칸은 네 개예요.
        </p>
        <ul>
          <li>
            <strong>Main Point</strong> — 질문에 대한 결론 한 문장. “제가 제일 자주 가는 곳은 집
            근처 공원이에요.”
          </li>
          <li>
            <strong>Reason</strong> — 왜 그런지 두세 문장. 가까워서, 조용해서, 산책로가 좋아서.
          </li>
          <li>
            <strong>Detail</strong> — 구체적인 장면이나 에피소드 서너 문장. 지난 주말에 있었던
            일처럼 시간과 장소가 있는 이야기가 가장 좋아요.
          </li>
          <li>
            <strong>Feeling</strong> — 그래서 어떤 기분인지 한두 문장으로 마무리.
          </li>
        </ul>
        <p className="mt-3">
          이 네 칸을 주제별로 미리 적어 두는 도구가{' '}
          <Link href="/mp-worksheet" className="text-primary hover:underline">
            MP 워크시트
          </Link>
          예요. 칸마다 두세 문장만 채워도 열 문장 안팎이 돼요.
        </p>
      </section>

      <section>
        <h2>연결어로 문장 사이를 이어 주세요</h2>
        <p className="mt-2">
          같은 내용이라도 문장 사이에 연결어가 있으면 생각하며 말하는 것처럼 들려요. 처음에는 대여섯
          개만 확실하게 쓰는 것이 좋아요.
        </p>
        <ul>
          <li>이유를 말할 때 — The main reason is that…, That&apos;s because…</li>
          <li>예를 들 때 — For example…, One time…</li>
          <li>반전을 줄 때 — But honestly…, Actually…</li>
          <li>마무리할 때 — So overall…, That&apos;s why…</li>
        </ul>
        <p className="mt-3">
          더 많은 표현은{' '}
          <Link href="/expressions/connectors" className="text-primary hover:underline">
            연결 표현
          </Link>
          과{' '}
          <Link href="/expressions/filler" className="text-primary hover:underline">
            필러
          </Link>
          에 모아 두었어요.
        </p>
      </section>

      <section>
        <h2>난이도는 5단계 이상을 고려하세요</h2>
        <p className="mt-2">
          IH 이상이 목표라면 셀프 난이도를 5단계 이상으로 고르는 것을 많이 권해요. 비교나 과거
          경험처럼 실력을 보여 줄 수 있는 질문이 더 많이 나오기 때문이에요. 난이도를 고르는 기준은{' '}
          <Link href="/guide/self-assessment" className="text-primary hover:underline">
            난이도 선택 전략
          </Link>
          에 따로 정리했어요.
        </p>
      </section>

      <section>
        <h2>2주 연습 루틴 예시</h2>
        <ul>
          <li>
            <strong>1~2일차</strong> — 서베이 조합을 정하고, 먼저 준비할 주제 3개를 고르세요.{' '}
            <Link href="/survey" className="text-primary hover:underline">
              서베이 추천
            </Link>
            의 “우선 준비 주제”를 그대로 써도 돼요.
          </li>
          <li>
            <strong>3~6일차</strong> — 주제 하나당 묘사·습관·경험 세 질문의 MP 워크시트를 한국어로
            채우세요. 영어는 아직 신경 쓰지 않아도 돼요.
          </li>
          <li>
            <strong>7~9일차</strong> — 워크시트를 영어 문장으로 옮기고, 표현 라이브러리에서 주제별
            표현을 두세 개씩 끼워 넣으세요.
          </li>
          <li>
            <strong>10~12일차</strong> — 휴대폰으로 녹음하면서 키워드만 보고 말해 보세요. 들어
            보면서 답변이 1분 30초에 가까운지, 경험 질문을 과거형으로 끝까지 말했는지 확인하세요.
          </li>
          <li>
            <strong>13~14일차</strong> — 돌발 주제와 롤플레이를 하나씩 섞어서 실제 시험 순서대로
            연습하세요. 막히는 지점에서 필러로 시간을 버는 연습도 함께 하세요.
          </li>
        </ul>
      </section>

      <section>
        <h2>답변 전에 확인할 체크리스트</h2>
        <ul>
          <li>첫 문장에서 질문에 대한 결론을 말했나요?</li>
          <li>이유와 구체적인 장면이 하나 이상 들어갔나요?</li>
          <li>경험 질문을 과거형으로 일관되게 말했나요?</li>
          <li>질문이 물어본 항목(언제·어디서·누구와·왜)을 모두 답했나요?</li>
          <li>감정이나 소감으로 마무리했나요?</li>
        </ul>
      </section>
    </GuideArticle>
  );
}
