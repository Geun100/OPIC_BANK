// 심화 가이드 — 돌발 주제 대비 전략
import Link from 'next/link';
import type { Metadata } from 'next';
import { withSeo } from '@/lib/seo/with-seo';
import { GuideArticle } from '@/components/guide-article';

export const metadata: Metadata = withSeo('/guide/sudden-topics', {
  title: '오픽 돌발 주제 대비 전략 — 적은 준비로 막는 방법',
  description:
    '서베이와 상관없이 나오는 오픽 돌발 주제를 어떻게 준비할지 정리했습니다. 빈출 주제별 기본 답변 만들기, 에피소드 재활용, 사회 변화형 질문의 비교 구조, 모르는 질문에서 시간 버는 방법까지 담았습니다.',
});

export default function Page() {
  return (
    <GuideArticle
      step="심화 가이드"
      title="돌발 주제 대비 전략"
      intro="돌발은 피할 수 없지만, 모든 주제를 따로 준비할 필요도 없어요. 공통 틀과 재활용할 에피소드가 핵심이에요."
      prev={{ href: '/guide/roleplay', label: '롤플레이 11~13번 공략' }}
      next={{ href: '/guide/test-day', label: '시험 당일 체크리스트' }}
    >
      <section>
        <h2>돌발 주제란?</h2>
        <p className="mt-2">
          돌발 주제는 서베이에서 고르지 않아도 나오는 주제예요. 날씨, 재활용, 교통, 인터넷과 기술,
          건강, 약속, 은행, 명절, 패션, 산업 같은 주제가 자주 언급돼요. 보통 시험의 세 번째 세트
          (8~10번)에서 나오고, 두 번째 세트에서 섞여 나오기도 해요. 서베이 주제처럼 미리 범위를 좁힐
          수 없어서 많은 수험생이 가장 부담스러워하는 구간이에요.
        </p>
      </section>

      <section>
        <h2>전략 1 — 빈출 주제마다 기본 답변 하나씩</h2>
        <p className="mt-2">
          돌발도 콤보처럼 묘사 → 습관 → 경험 순서로 묻는 경우가 많아요. 그래서 주제마다 아래 세
          가지를 한 줄씩만 정해 두면 대부분의 질문에 출발점이 생겨요.
        </p>
        <ul>
          <li>
            <strong>묘사</strong> — 우리나라(또는 우리 동네)는 이 주제가 어떤지. 예: 사계절이
            뚜렷하고 여름은 습하다.
          </li>
          <li>
            <strong>습관</strong> — 나는 이 주제와 관련해 평소 어떻게 하는지. 예: 출근할 때 지하철을
            탄다.
          </li>
          <li>
            <strong>경험</strong> — 이 주제와 관련해 기억나는 일 하나. 예: 폭우 때문에 약속을 미룬
            날.
          </li>
        </ul>
        <p className="mt-3">
          주제별 질문과 예시 답안은{' '}
          <Link href="/questions/sudden" className="text-primary hover:underline">
            돌발 주제 질문 모음
          </Link>
          에서 볼 수 있어요.
        </p>
      </section>

      <section>
        <h2>전략 2 — 에피소드를 여러 주제에 재활용하기</h2>
        <p className="mt-2">
          경험 질문은 주제가 달라도 쓸 수 있는 이야기가 겹쳐요. 아래처럼 하나의 에피소드를 여러
          주제에 맞춰 각도만 바꿔 보세요.
        </p>
        <ul>
          <li>
            <strong>“비 때문에 약속이 미뤄진 날”</strong> → 날씨 경험, 약속 변경 경험, 교통 불편
            경험
          </li>
          <li>
            <strong>“휴대폰 앱으로 은행 일을 처리한 날”</strong> → 은행 경험, 인터넷·기술이 바꾼
            생활
          </li>
          <li>
            <strong>“감기에 걸려 일정을 취소한 주”</strong> → 건강 경험, 약속 취소 경험
          </li>
        </ul>
        <p className="mt-3">
          이렇게 서너 개의 에피소드만 준비해도 돌발 경험 질문의 상당수를 막을 수 있어요.
        </p>
      </section>

      <section>
        <h2>전략 3 — 사회 변화형 질문은 비교 구조로</h2>
        <p className="mt-2">
          “기술이 사람들의 삶을 어떻게 바꿨나요?”, “예전과 지금 무엇이 달라졌나요?” 같은 질문은
          정해진 정답이 없어서 당황하기 쉬워요. 이럴 때는 비교 구조 하나로 대응하세요.
        </p>
        <ul>
          <li>
            <strong>예전에는</strong> — In the past, people used to…
          </li>
          <li>
            <strong>요즘은</strong> — But these days, most people…
          </li>
          <li>
            <strong>그 이유는</strong> — I think the main reason is…
          </li>
          <li>
            <strong>내 생각은</strong> — Personally, I think it&apos;s a good change because…
          </li>
        </ul>
        <p className="mt-3">
          이 구조는 교통, 은행, 쇼핑, 인터넷 등 거의 모든 변화형 질문에 그대로 쓸 수 있어요.
        </p>
      </section>

      <section>
        <h2>전략 4 — 모르는 질문에서 시간 벌기</h2>
        <p className="mt-2">
          처음 보는 주제가 나와도 침묵하지 않는 것이 중요해요. 생각할 시간을 버는 문장을 먼저
          말하고, 그동안 위의 묘사·습관·경험 중 무엇으로 답할지 정하세요.
        </p>
        <ul>
          <li>
            Oh, that&apos;s an interesting question. I&apos;ve never really thought about it, but…
          </li>
          <li>Well, let me think for a second…</li>
          <li>To be honest, I&apos;m not an expert on this, but from what I&apos;ve seen…</li>
        </ul>
        <p className="mt-3">
          시간 버는 표현은{' '}
          <Link href="/expressions/filler" className="text-primary hover:underline">
            필러 모음
          </Link>
          에 더 있어요. 다만 필러만 반복하면 오히려 내용이 비어 보이니, 한 문장으로 시작한 뒤 바로
          답으로 넘어가세요.
        </p>
      </section>

      <section>
        <h2>준비 순서 추천</h2>
        <ul>
          <li>
            먼저 날씨, 교통, 인터넷·기술, 건강처럼 일상과 가까운 주제부터 기본 답변을 만드세요.
          </li>
          <li>
            재활용할 에피소드 3~4개를 정하고, 각 에피소드가 어떤 주제에 쓰일 수 있는지 적어 두세요.
          </li>
          <li>비교 구조를 두세 개 주제에 적용해서 소리 내어 말해 보세요.</li>
          <li>마지막으로 은행, 산업처럼 낯선 주제를 필러로 시작하는 연습을 하세요.</li>
        </ul>
      </section>
    </GuideArticle>
  );
}
