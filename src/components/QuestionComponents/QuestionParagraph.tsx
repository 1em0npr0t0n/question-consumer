import { CSSProperties, FC } from 'react';
export type QuestionParagraphComponentPropsType = {
  text: string;
  isCenter?: boolean;
};
export type QuestionParagraphPropsType = {
  fe_id: string;
  props: QuestionParagraphComponentPropsType;
};

export const QuestionParagraph: FC<QuestionParagraphPropsType> = ({
  props,
}: QuestionParagraphPropsType) => {
  const { text, isCenter } = props;
  const style: CSSProperties = {};
  if (isCenter) style.textAlign = 'center';
  const textList = text.split('\n');
  return (
    <p style={style}>
      {textList.map((t, index) => {
        return (
          <span key={index}>
            {index > 0 && <br />}
            {t}
          </span>
        );
      })}
    </p>
  );
};
