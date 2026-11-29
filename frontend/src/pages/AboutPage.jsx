// 서비스 소개: 무엇을 해 주는 서비스인지와 실제 데이터 기능·시연용 기능을 알려 준다.
import { Link } from 'react-router-dom'
import { START_PATH } from '../constants/routes.js'

export default function AboutPage() {
  return (
    <div className="page narrow">
      <h1 className="title">서비스 소개</h1>
      <p className="lead">
        창업하려는 음식과 동네를 넣으면, 서울시 상권 공공데이터로 그 동네가 아이디어와 잘 맞는지 살펴보고
        시작 전에 확인할 것을 정리해 드려요.
      </p>
      <div className="panel">
        <h3>실제 데이터로 보여 주는 것</h3>
        <ul className="plain-list">
          <li>동네 검색: 서울시 상권 1,650곳</li>
          <li>종합 점수와 항목별 평가: 입력한 조건을 상권 자료와 비교해 계산</li>
          <li>상권 자료: 유동인구, 상주인구, 업종 추정매출, 점포 수, 프랜차이즈 수, 개업률·폐업률</li>
          <li>시간대·연령대·요일별 매출 그래프</li>
          <li>가장 가까운 주변 상권 3곳과 비교</li>
          <li>영업 시간대 대안 제안, 자료 출처와 기준 분기</li>
        </ul>
        <h3>시연용 기능 (실제로 동작하지 않음)</h3>
        <ul className="plain-list">
          <li>로그인, 아이디어 저장, 보고서 다운로드, 광고 보고 결과 열기</li>
        </ul>
      </div>
      <Link className="btn primary" to={START_PATH}>분석 시작하기</Link>
    </div>
  )
}
