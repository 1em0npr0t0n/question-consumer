import { AnswerInfo } from '@/app/api/answer/answerType';
import { post } from './ajax';

export async function postAnswer(data: AnswerInfo) {
  const url = '/api/answer';
  const res = await post(url, data);
  return res;
}
