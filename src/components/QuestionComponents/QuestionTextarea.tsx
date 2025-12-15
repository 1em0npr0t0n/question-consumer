import { FC } from 'react';
import styles from './QuestionTextarea.module.scss';
export type QuestionTextareaComponentPropsType = {
  title: string;
  placeholder?: string;
};
export type QuestionTextareaPropsType = {
  fe_id: string;
  props: QuestionTextareaComponentPropsType;
};

const QuestionTextarea: FC<QuestionTextareaPropsType> = ({
  fe_id,
  props,
}: QuestionTextareaPropsType) => {
  const { title, placeholder } = props;
  return (
    <>
      <p>{title}</p>
      <div className={styles.textareaWrapper}>
        <textarea name={fe_id} placeholder={placeholder} rows={5}></textarea>
      </div>
    </>
  );
};
export default QuestionTextarea;
