import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '失败',
  description: '问卷提交出现问题',
};
export default async function Success() {
  return (
    <main>
      <div>提交失败</div>
    </main>
  );
}
