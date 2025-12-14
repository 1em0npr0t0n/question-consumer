// app/success/layout.tsx
/** 
// 在 app/blog/[slug]/page.tsx 中
import type { Metadata } from 'next';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // 模拟根据文章slug获取文章数据
  const post = await getPostBySlug(params.slug);

  return {
    title: post.title,
    description: post.excerpt,
  };
}
*/
import styles from './page.module.scss';
export default function SuccessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <main className={styles.container}>{children}</main>;
}
