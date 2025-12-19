// app/question/error.tsx
'use client';

//import { useEffect } from 'react';
import Link from 'next/link';
import styles from './error.module.scss';
interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorProps) {
  // useEffect(() => {
  //   console.error('页面错误:', error);
  // }, [error]);

  // 判断错误类型
  const is404 = error.message.includes('404');
  const isServerError =
    error.message.includes('5') || error.message.includes('服务器');
  const isAuthError =
    error.message.includes('401') || error.message.includes('403');

  return (
    <div className={styles['error-page']}>
      <div className={styles['error-content']}>
        {/* 不同的图标 */}
        {is404 ? (
          <div className={styles['error-icon']}>🔍</div>
        ) : isServerError ? (
          <div className={styles['error-icon']}>⚙️</div>
        ) : (
          <div className={styles['error-icon']}>⚠️</div>
        )}

        {/* 不同的标题 */}
        <h2 className={styles['error-title']}>
          {is404
            ? '页面未找到'
            : isServerError
              ? '服务器开小差了'
              : isAuthError
                ? '访问受限'
                : '出错了'}
        </h2>

        {/* 不同的描述 */}
        <p className={styles['error-description']}>
          {is404
            ? '您访问的页面不存在或已被移除。'
            : isServerError
              ? '服务器暂时无法处理您的请求，请稍后再试。'
              : isAuthError
                ? '您没有权限访问此页面。'
                : error.message}
        </p>

        <div className={styles['error-actions']}>
          {/* 不同的操作按钮 */}
          {is404 || isAuthError ? (
            <>
              <Link href="/" className={styles['btn-primary']}>
                返回首页
              </Link>
              {isAuthError && (
                <Link href="/login" className={styles['btn-secondary']}>
                  去登录
                </Link>
              )}
            </>
          ) : (
            <>
              <button onClick={reset} className={styles['btn-primary']}>
                重试
              </button>
              <Link href="/" className={styles['btn-gray']}>
                返回首页
              </Link>
            </>
          )}
        </div>

        {/* 技术支持信息 */}
        {isServerError && (
          <p className={styles['support-text']}>
            如果问题持续存在，请联系技术支持
          </p>
        )}
      </div>
    </div>
  );
}
