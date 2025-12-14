import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '成功',
  description: '您已正确提交了问卷',
};

export default async function Success() {
  return (
    <main>
      <div>成功提交</div>
    </main>
  );
}
