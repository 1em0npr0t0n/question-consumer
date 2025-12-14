import { FC } from 'react';
import styles from './QuestionInput.module.scss';
type PropsType = {
  fe_id: string;
  props: {
    title: string;
    placeholder?: string;
  };
};

const QuestionInput: FC<PropsType> = (props: PropsType) => {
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
