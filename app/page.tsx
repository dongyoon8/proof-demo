'use client';

import { useEffect, useState } from 'react';

type Status = 'pending' | 'approved' | 'rejected';

export default function ProofDemoPage() {
  const [status, setStatus] = useState<Status>('pending');

  useEffect(() => {
    const savedStatus = localStorage.getItem('proof_status') as Status;
    if (savedStatus) {
      setStatus(savedStatus);
    }
  }, []);

  const requestApproval = () => {
    localStorage.setItem('proof_status', 'pending');
    setStatus('pending');
  };

  return (
    <div style={{ padding: 40, maxWidth: 600 }}>
      <h1>투자 성과 인증 (사용자)</h1>

      <h3>매수 인증</h3>
      <input type="file" />

      <h3 style={{ marginTop: 20 }}>매도 인증</h3>
      <input type="file" />

      <h3 style={{ marginTop: 20 }}>종목</h3>
      <input type="text" placeholder="BTCUSDT" />

      <h3 style={{ marginTop: 20 }}>수익률 (%)</h3>
      <input type="number" placeholder="12.5" />

      <button style={{ marginTop: 30 }} onClick={requestApproval}>
        관리자 승인 요청
      </button>

      <p style={{ marginTop: 20 }}>
        상태:{' '}
        {status === 'pending' && '승인 대기중'}
        {status === 'approved' && '승인 완료 ✅ (보상 지급)'}
        {status === 'rejected' && '거절 ❌'}
      </p>
    </div>
  );
}
