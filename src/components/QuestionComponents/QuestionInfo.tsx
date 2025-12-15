import { FC } from 'react';
export type QuestionInfoComponentPropsType = {
  title: string;
  desc: string;
};
export type QuestionInfoPropsType = {
  fe_id: string;
  props: QuestionInfoComponentPropsType;
};

export const QuestionInfo: FC<QuestionInfoPropsType> = ({
  props,
}: QuestionInfoPropsType) => {
  const { title, desc } = props;
  return (
    <div style={{ textAlign: 'center' }}>
      <h1>{title}</h1>
      <p>{desc}</p>
    </div>
  );
};
