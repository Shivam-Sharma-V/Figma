'use client';
import { useEffect, useState } from 'react';

export default function Home() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('http://192.168.1.100:8080/api/test')
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  return (
    <main style={{ padding: 20 }}>
      <h1>Next.js + .NET Project</h1>

      {data ? (
        <>
          <p><b>Message:</b> {data.message}</p>
          <p><b>Status:</b> {data.success.toString()}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </main>
  );
}
