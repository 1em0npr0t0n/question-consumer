import { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.scss';
export const metadata: Metadata = {
  title: '成功',
  description: '您已正确提交了问卷',
};

export default async function Success() {
  return (
    <main className={styles['success-page']}>
      <div className={styles['success-content']}>
        <div className={styles['success-icon']}>
          <svg width="auto" height="auto" viewBox="0 0 80 80" fill="none">
            <circle cx="40" cy="40" r="30" fill="#10b981" />
            <path
              d="M30 40L38 48L50 32"
              stroke="white"
              stroke-width="3"
              stroke-linecap="round"
            />
          </svg>
        </div>
        <h1 className={styles['success-title']}>提交成功</h1>
        <p className={styles['success-description']}>感谢您的参与！</p>
        <div className={styles['success-actions']}>
          <Link href="/" className={styles['btn-primary']}>
            返回首页
          </Link>
        </div>
        <p className={styles['success-note']}>
          如有任何疑问，请随时 联系我们 。
        </p>
      </div>
    </main>
  );
}
