import QuestionInput from '@/components/QuestionComponents/QuestionInput';
import QuestionRadio from '@/components/QuestionComponents/QuestionRadio';
import styles from './page.module.scss';
export default async function QuestionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <main>
      <h1> question page</h1>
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
    </main>
  );
}
