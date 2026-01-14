'use client';

import { useEffect, useState } from 'react';

type Status = 'pending' | 'approved' | 'rejected';

export default function AdminPage() {
  const [status, setStatus] = useState<Status>('pending');

  useEffect(() => {
    const savedStatus = localStorage.getItem('proof_status') as Status;
    if (savedStatus) {
      setStatus(savedStatus);
    }
  }, []);

  const approve = () => {
    localStorage.setItem('proof_status', 'approved');
    setStatus('approved');
  };

  const reject = () => {
    localStorage.setItem('proof_status', 'rejected');
    setStatus('rejected');
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>관리자 페이지</h1>

      <p>사용자: demo_user</p>
      <p>종목: BTCUSDT</p>
      <p>수익률: 12.5%</p>

      <div style={{ marginTop: 20 }}>
        <button onClick={approve}>승인</button>
        <button onClick={reject} style={{ marginLeft: 10 }}>
          거절
        </button>
      </div>

      <p style={{ marginTop: 20 }}>현재 상태: {status}</p>
    </div>
  );
}
