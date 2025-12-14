import { get } from './ajax';

export async function getQuestion(id: string) {
  const url = `/api/question/${id}`;
  const json = await get(url);
  return json;
}
