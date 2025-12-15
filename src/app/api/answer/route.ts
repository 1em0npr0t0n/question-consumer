import { NextResponse } from 'next/server';
import { AnswerInfo, ComponentAnswer } from './answerType';
import { postAnswer } from '@/services/answer';
import { ReJson } from '@/services/ajax';

export async function POST(request: Request) {
  try {
    const data = await request.formData();
    const questionId = data.get('questionId');
    if (!questionId || typeof questionId !== 'string') {
      throw new Error('questionId error');
      // return NextResponse.json(
      //   { error: 'questionId is required' },
      //   { status: 400 },
      // );
    }
    const answerList: Array<ComponentAnswer> = [];
    for (const [key, val] of data.entries()) {
      if (key !== 'questionId' && typeof val === 'string') {
        answerList.push({ componentId: key, value: val });
      }
    }
    const result: AnswerInfo = {
      questionId: questionId,
      answerList: answerList,
    };
    console.log(result);
    const resData = (await postAnswer(result)) as ReJson;

    console.log(resData);
    if (resData.errno === 0) {
      return NextResponse.redirect(new URL('/success', request.url), 302);
    } else {
      return NextResponse.redirect(new URL('/fail', request.url), 302);
    }
  } catch (err) {
    console.log(err);
    return NextResponse.json({ error: err }, { status: 500 });
  }
}
