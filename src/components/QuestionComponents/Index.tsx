import QuestionInput, {
  QuestionInputComponentPropsType,
} from './QuestionInput';
import QuestionRadio, {
  QuestionRadioComponentPropsType,
} from './QuestionRadio';
type QuestionComponentProps =
  | QuestionInputComponentPropsType
  | QuestionRadioComponentPropsType;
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
  }
  return null;
};

//  // 使用显式的组件映射而不是switch语句
// const componentMap: Record<string, () => JSX.Element> = {
//   questionInput: () => <QuestionInput fe_id={fe_id}  props={props} />
// };

// const Component = componentMap[type];
// return Component ? Component() : null;
