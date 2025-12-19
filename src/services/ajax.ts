const HOST = 'http://localhost:3005';
export type ReJson = {
  errno: number;
  message?: string;
};
export async function get(url: string) {
  const res = await fetch(`${HOST}${url}`);
  const json = res.json();
  return json;
}
export async function post<T = unknown, D = Record<string, unknown>>(
  url: string,
  data: D,
): Promise<T> {
  const res = await fetch(`${HOST}${url}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  const json = res.json();
  return json;
}
