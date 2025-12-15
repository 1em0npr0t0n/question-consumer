'use client';
import { FC, useEffect, useState } from 'react';
import styles from './QuestionCheckbox.module.scss';

export type QuestionCheckboxComponentPropsType = {
  title: string;
  value: string;
  isVertical?: boolean;
  list: Array<{
    value: string;
    label: string;
    checked: boolean;
  }>;
};
export type QuestionCheckboxPropsType = {
  fe_id: string;
  props: QuestionCheckboxComponentPropsType;
};
function initSelectedValue(
  list: Array<{
    value: string;
    label: string;
    checked: boolean;
  }>,
) {
  return list.filter(item => item.checked).map(item => item.value);
}
export const QuestionCheckbox: FC<QuestionCheckboxPropsType> = ({
  fe_id,
  props,
}: QuestionCheckboxPropsType) => {
  const { title, isVertical, list = [] } = props;
  //初始化选中项
  const [selectedValues, setSelectedValues] = useState<Array<string>>(
    initSelectedValue(list),
  );
  const classN = isVertical ? styles.verticalItem : styles.horizontalItem;
  return (
    <>
      <p>{title}</p>
      <input name={fe_id} type="hidden" value={selectedValues.toString()} />
      <ul className={styles.list}>
        {list.map(c => {
          const { value, label } = c;

          return (
            <li key={value} className={classN}>
              <label>
                <input
                  type="checkbox"
                  onChange={() => {
                    if (selectedValues.includes(value)) {
                      setSelectedValues(
                        selectedValues.filter(v => v !== value),
                      );
                    } else {
                      setSelectedValues(selectedValues.concat(value));
                    }
                  }}
                  checked={selectedValues.includes(value)}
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
