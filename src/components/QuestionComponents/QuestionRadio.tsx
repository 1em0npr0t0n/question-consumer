import { FC } from 'react';
import styles from './QuestionRadio.module.scss';
type PropsType = {
  fe_id: string;
  props: {
    title: string;
    isVertical: boolean;
    value: string;
    options: Array<{
      value: string;
      label: string;
    }>;
  };
};
const QuestionRadio: FC<PropsType> = (props: PropsType) => {
  const { fe_id } = props;
  const { title, isVertical, value, options = [] } = props.props;
  //组合横/竖 css
  let comboClassname = '';
  if (isVertical) comboClassname = styles.verticalItem;
  else comboClassname = styles.horizontalItem;
  return (
    <>
      <p>{title}</p>
      <ul className={styles.list}>
        {options.map(opt => {
          const { label, value: val } = opt;
          return (
            <li key={val} className={comboClassname}>
              <label>
                <input
                  type="radio"
                  name={fe_id}
                  value={val}
                  defaultChecked={value === val}
                />
                {label}
              </label>
            </li>
          );
        })}
      </ul>
    </>
  );
};
export default QuestionRadio;
