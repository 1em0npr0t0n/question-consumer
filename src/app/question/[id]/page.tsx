import QuestionInput from '@/components/QuestionComponents/QuestionInput';
import QuestionRadio from '@/components/QuestionComponents/QuestionRadio';
import styles from './page.module.scss';
import { getQuestion } from '@/services/question';
import type { Metadata } from 'next';
export type QuestionMain = {
  errno: number;
  data: QuestionInfo;
  msg?: string;
};
export type QuestionInfo = {
  id: string;
  title: string;
  isPublished?: boolean;
  desc?: string;
  jsCode?: string;
  cssCode?: string;
  isDeleted?: boolean;
  componentList: Array<unknown>;
};
type Props = {
  params: Promise<{ id: string }>;
};
//初始化问卷title
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  // 访问api获取问卷title
  const json = (await getQuestion(id)) as QuestionMain;
  const { title = '' } = json.data;
  return {
    title: title,
  };
}

export default async function QuestionPage({ params }: Props) {
  const { id: questionId } = await params;
  const json = (await getQuestion(questionId)) as QuestionMain;
  const { errno, data, msg = '' } = json;
  console.log(json);
  if (errno !== 0) {
    // 这里可以根据业务错误码抛出不同类型的错误
    if (errno === 404) {
      throw new Error('404: 内容不存在');
    } else if (errno >= 500) {
      throw new Error(`500: ${msg || '服务器错误'}`);
    } else {
      throw new Error(`${errno}: ${msg || '请求失败'}`);
    }
  }
  const { id, title = '', isPublished, isDeleted } = data;
  if (isDeleted) {
    throw new Error('404: 问卷已经被删除');
  }
  if (!isPublished) {
    throw new Error(`404: 问卷没有发布`);
  }

  return genQuestionPage(json);
}

export function genQuestionPage(q: QuestionMain) {
  const { errno, data, msg = '' } = q;
  const { id, title = '' } = data;
  return (
    <>
      <form method="post" action={'/api/answer'}>
        <input type="hidden" name="questionId" defaultValue={id} />
        <div className={styles.componentWarpper}>
          <QuestionInput
            fe_id="c1"
            props={{ title: '呢的姓名', placeholder: '嗯嗯' }}
          />
        </div>
        <div className={styles.componentWarpper}>
          <QuestionRadio
            fe_id="c2"
            props={{
              title: '喝酒吗？',
              value: 'b',
              isVertical: false,
              options: [
                { value: 'a', label: '不喝' },
                { value: 'b', label: '喝' },
              ],
            }}
          />
        </div>
        <div className={styles.submitBtnContainer}>
          <button type="submit">提交</button>
        </div>
      </form>
    </>
  );
}
