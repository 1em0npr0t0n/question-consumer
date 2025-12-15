import { QuestionInfo, QuestionInfoComponentPropsType } from './QuestionInfo';
import QuestionInput, {
  QuestionInputComponentPropsType,
} from './QuestionInput';
import {
  QuestionParagraph,
  QuestionParagraphComponentPropsType,
} from './QuestionParagraph';
import QuestionRadio, {
  QuestionRadioComponentPropsType,
} from './QuestionRadio';
import QuestionTextarea, {
  QuestionTextareaComponentPropsType,
} from './QuestionTextarea';
import {
  QuestionTitle,
  QuestionTitleComponentPropsType,
} from './QuestionTitle';
type QuestionComponentProps =
  | QuestionInputComponentPropsType
  | QuestionRadioComponentPropsType
  | QuestionTitleComponentPropsType
  | QuestionParagraphComponentPropsType
  | QuestionInfoComponentPropsType
  | QuestionTextareaComponentPropsType;
export type ComponentInfoType = {
  fe_id: string;
  type: string;
  title: string;
  isHidden: boolean;
  props: QuestionComponentProps;
};
export const GetComponent = (comp: ComponentInfoType): React.ReactNode => {
  const { fe_id, type, title, isHidden, props = {} } = comp;
  if (isHidden) return null;
  switch (type) {
    case 'questionInput':
      return (
        <QuestionInput
          fe_id={fe_id}
          props={props as QuestionInputComponentPropsType}
        />
      );
    case 'questionRadio':
      return (
        <QuestionRadio
          fe_id={fe_id}
          props={props as QuestionRadioComponentPropsType}
        />
      );
    case 'questionTitle':
      return (
        <QuestionTitle
          fe_id={fe_id}
          props={props as QuestionTitleComponentPropsType}
        />
      );
    case 'questionParagraph':
      return (
        <QuestionParagraph
          fe_id={fe_id}
          props={props as QuestionParagraphComponentPropsType}
        />
      );
    case 'questionInfo':
      return (
        <QuestionInfo
          fe_id={fe_id}
          props={props as QuestionInfoComponentPropsType}
        />
      );
    case 'questionTextarea':
      return (
        <QuestionTextarea
          fe_id={fe_id}
          props={props as QuestionTextareaComponentPropsType}
        />
      );
  }
  return null;
};

//  // 使用显式的组件映射而不是switch语句
// const componentMap: Record<string, () => JSX.Element> = {
//   questionInput: () => <QuestionInput fe_id={fe_id}  props={props} />
// };

// const Component = componentMap[type];
// return Component ? Component() : null;
