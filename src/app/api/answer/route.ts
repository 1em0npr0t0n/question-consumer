import { NextResponse } from 'next/server';
import { AnswerInfo } from './answerType';

function comboData(req: any) {
  const a = {} as AnswerInfo;
  a.questionId = req.questionId;
  for (const key of Object.keys(req)) {
    if (key !== 'questionId') {
      a.answerList.push({ componentId: key, value: req[key] });
    }
  }
  return a;
}
export async function POST(request: Request) {
  try {
    const body = await request.formData();

    //const json = await request.json();
    console.log(comboData(body));
    return NextResponse.json({}, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: '内部服务器错误' }, { status: 500 });
  }
}
