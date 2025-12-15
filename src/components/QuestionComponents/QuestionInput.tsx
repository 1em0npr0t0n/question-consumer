import { FC } from 'react';
import styles from './QuestionInput.module.scss';
export type QuestionInputComponentPropsType = {
  title: string;
  placeholder?: string;
};
export type QuestionInputPropsType = {
  fe_id: string;
  props: QuestionInputComponentPropsType;
};

const QuestionInput: FC<QuestionInputPropsType> = (
  props: QuestionInputPropsType,
) => {
  const fe_id = props.fe_id;
  const { title, placeholder } = props.props;
  return (
    <>
      <p>{title}</p>
      <div className={styles.inputWrapper}>
        <input name={fe_id} placeholder={placeholder}></input>
      </div>
    </>
  );
};
export default QuestionInput;
