// 실제 데이터인지 시연용 기능인지 표시하는 딱지.
export function RealBadge() {
  return <span className="src-badge real">실제 API</span>
}

export function DummyBadge({ children = '시연용' }) {
  return <span className="src-badge dummy">{children}</span>
}

