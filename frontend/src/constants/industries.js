// 서울시 상권 데이터의 외식업 업종 코드. 백엔드는 이 코드로만 업종을 알아듣는다.
export const INDUSTRIES = [
  { code: 'CS100001', name: '한식음식점' },
  { code: 'CS100002', name: '중식음식점' },
  { code: 'CS100003', name: '일식음식점' },
  { code: 'CS100004', name: '양식음식점' },
  { code: 'CS100005', name: '제과점' },
  { code: 'CS100006', name: '패스트푸드점' },
  { code: 'CS100007', name: '치킨전문점' },
  { code: 'CS100008', name: '분식전문점' },
  { code: 'CS100009', name: '호프-간이주점' },
  { code: 'CS100010', name: '커피-음료' },
]

// 음식 이름을 비워 두면 고른 업종 이름으로 대신 부른다
export function foodNameOf(base) {
  return base.food?.trim() || INDUSTRIES.find((i) => i.code === base.industryCode)?.name || ''
}

export const SALES_MODES = ['매장 식사', '포장', '배달']
