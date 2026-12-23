export async function executeCode(code: string) {
  const url = process.env.NEXT_PUBLIC_CODE_EXECUTOR_URL || 'http://localhost:5000/api/execute';

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ code }),
  });

  if (!response.ok) {
    throw new Error('実行に失敗しました');
  }

  return await response.json();
}
