'use client';
import styles from './page.module.scss';
import Link from 'next/link';
import RetryButton from './reButton';
// export const metadata: Metadata = {
//   title: '失败',
//   description: '问卷提交出现问题',
// };
export default function Success() {
  return (
    <main className={styles['fail-page']}>
      <div className={styles['fail-content']}>
        <div className={styles['fail-icon']}>
          <svg
            width="auto"
            height="auto"
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="40"
              cy="40"
              r="35"
              fill="#FEF2F2"
              stroke="#EF4444"
              stroke-width="2"
            />

            <path
              d="M30 30L50 50M50 30L30 50"
              stroke="#DC2626"
              stroke-width="3"
              stroke-linecap="round"
            />
          </svg>
        </div>
        <h1 className={styles['fail-title']}>提交失败</h1>
        <p className={styles['fail-description']}>
          很抱歉，在处理您的请求时遇到了问题。这可能是由于网络连接不稳定或系统暂时繁忙。
          {/* 可选：显示具体错误码 */}
          {/* {errorCode && <span className="error-code">（错误码: {errorCode}）</span>} */}
        </p>
        <div className={styles['fail-actions']}>
          {RetryButton()}
          <Link href="/" className={styles['btn-gray']}>
            返回首页
          </Link>
        </div>
        <p className={styles['fail-note']}>
          如果问题持续存在，请联系技术支持
          {/* <a href="/contact" className={styles['link']}>
            联系技术支持
          </a> */}
          。
        </p>
      </div>
    </main>
  );
}
