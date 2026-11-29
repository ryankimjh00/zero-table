// 숫자와 자료 상태를 화면에 보여 줄 글자로 바꾼다.
import { isFactFailed } from './api.js'

// 불러오다 실패한 자료의 칸에 쓰는 문구. 자료가 원래 없는 경우('자료 없음')와 구분한다.
export const FAILED_TEXT = '불러오지 못함'

// 사용자가 '미정'을 골랐거나 비워 둔 입력 칸에 쓰는 문구
export const UNDECIDED_TEXT = '미정'

// 값이 없으면 fallback(기본값: '자료 없음')을 보여 준다.
export function won(amount, fallback = '자료 없음') {
  if (amount === null || amount === undefined || amount === '') return fallback
  if (amount >= 100_000_000) return `${(amount / 100_000_000).toFixed(1)}억 원`
  if (amount >= 10_000) return `${Math.round(amount / 10_000).toLocaleString()}만 원`
  return `${Math.round(amount).toLocaleString()}원`
}

// 메뉴 가격처럼 정확한 금액이 중요한 값은 만 원으로 줄이지 않고 원 단위 그대로 쓴다 (12,000원)
export function exactWon(amount, fallback = '자료 없음') {
  if (amount === null || amount === undefined || amount === '') return fallback
  return `${Math.round(amount).toLocaleString()}원`
}

export function count(value, unit) {
  if (value === null || value === undefined) return '자료 없음'
  return `${Math.round(value).toLocaleString()}${unit}`
}

export function percent(value, fallback = '자료 없음') {
  if (value === null || value === undefined || value === '') return fallback
  const num = Number(value)
  if (Number.isNaN(num)) return fallback
  // 소수점 첫째 자리까지 쓰고 끝의 0은 뺀다 (12.0 → 12%)
  return `${Number(num.toFixed(1))}%`
}

// 불러오지 못한 자료의 칸이면 '불러오지 못함', 아니면 text를 그대로 쓴다
export function factText(facts, sourceName, text) {
  return isFactFailed(facts, sourceName) ? FAILED_TEXT : text
}

// 단어 끝 받침에 맞춰 '을/를'을 붙인다 (김밥을, 수제버거를). 한글이 아니면 '을(를)'
export function withObjectParticle(word) {
  const last = word.charCodeAt(word.length - 1) - 0xac00
  if (last < 0 || last > 11171) return `${word}을(를)`
  return `${word}${last % 28 ? '을' : '를'}`
}

export function assessmentScore(assessment) {
  if (assessment.availablePoints <= 0) return null
  return assessment.scoreOutOf100
    ?? Math.round(10000 * assessment.earnedScore / assessment.availablePoints) / 100
}
