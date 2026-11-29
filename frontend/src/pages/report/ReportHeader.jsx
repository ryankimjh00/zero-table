// 보고서 상단의 제목, 저장·다운로드 버튼, 입력한 계획 요약을 보여 준다.
import { useState } from 'react'
import SummaryBar from '../../components/SummaryBar.jsx'
import { DummyBadge } from '../../components/Badges.jsx'
import { exactWon, UNDECIDED_TEXT, withObjectParticle, won } from '../../format.js'
import { labelOf } from './reportLabels.js'
import { TOTAL_QUESTIONS } from '../../constants/questions.js'
import { foodNameOf } from '../../constants/industries.js'

// 고르지 않았거나 '미정'을 고른 항목은 무엇이 미정인지 알 수 있게 '항목 미정'으로 쓴다
function choiceText(answers, key, name) {
  const label = labelOf(key, answers[key])
  return label === UNDECIDED_TEXT ? `${name} ${UNDECIDED_TEXT}` : label
}

function numberText(value, text, name) {
  return value ? text : `${name} ${UNDECIDED_TEXT}`
}

export default function ReportHeader({ base, answers, plan }) {
  const [notice, setNotice] = useState('')
  const { targetMonthlySales } = plan.demand
  const { menuPrice, startupCapital, monthlyCapital } = plan.strategy
  const { areaPyeong, seatCount, tableCount, dailyTurns } = answers

  const storeSizeText = [
    numberText(areaPyeong, `${areaPyeong}평`, '면적'),
    numberText(seatCount, `${seatCount}좌석`, '좌석'),
    numberText(tableCount, `${tableCount}테이블`, '테이블'),
    numberText(dailyTurns, `하루 ${dailyTurns}회전`, '회전 수'),
  ].join(' · ')

  const mainTime = choiceText(answers, 'mainTime', '판매 시간')
  const mainTimeText = mainTime.endsWith(UNDECIDED_TEXT) ? mainTime : `${mainTime} 중심`

  return (
    <>
      <div className="row-between wrap">
        <div>
          <span className="pill">내 아이디어 상세 분석 · 보고서</span>
          <h1 className="title">{base.district?.name}에서 {withObjectParticle(foodNameOf(base))} 판다면</h1>
          <p className="muted">{TOTAL_QUESTIONS}개 답변으로 살펴본 입지, 수요, 비용과 준비 과제입니다.</p>
        </div>
        <div className="pill-row">
          <button type="button" className="btn ghost" onClick={() => setNotice('아이디어 저장은 시연용이라 실제로 저장되지 않아요.')}>
            아이디어 저장 <DummyBadge />
          </button>
          <button type="button" className="btn primary" onClick={() => setNotice('보고서 다운로드는 시연용이라 실제로 내려받지 않아요.')}>
            보고서 다운로드 <DummyBadge />
          </button>
        </div>
      </div>
      {notice && <p className="dummy-banner inline">{notice}</p>}

      <SummaryBar analyzedBase={base} />
      <div className="recap">
        <div>
          <p className="muted small">고객 · 판매 계획</p>
          <strong>
            {choiceText(answers, 'customerType', '고객 유형')} / {choiceText(answers, 'ageGroup', '연령대')}
            {' / '}{choiceText(answers, 'visitPurpose', '방문 목적')}
          </strong>
          <p className="muted small">
            {choiceText(answers, 'businessDays', '영업 요일')} · {mainTimeText}
            {' / '}{base.salesModes.join(' · ') || `판매 방식 ${UNDECIDED_TEXT}`}
          </p>
        </div>
        <div>
          <p className="muted small">매출 · 점포 계획</p>
          <strong>월 목표 {won(targetMonthlySales, UNDECIDED_TEXT)} · 메뉴 {exactWon(menuPrice, UNDECIDED_TEXT)}</strong>
          <p className="muted small">{storeSizeText}</p>
        </div>
        <div>
          <p className="muted small">자금 · 운영 계획</p>
          <strong>자본금 {won(startupCapital, UNDECIDED_TEXT)} · 월 운영 자금 {won(monthlyCapital, UNDECIDED_TEXT)}</strong>
          <p className="muted small">
            {choiceText(answers, 'experience', '운영 경험')} · {choiceText(answers, 'participation', '운영 참여')}
          </p>
        </div>
      </div>
    </>
  )
}
