// app/question/error.tsx
'use client';

import { useEffect } from 'react';
import Link from 'next/link';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('页面错误:', error);
  }, [error]);

  // 判断错误类型
  const is404 = error.message.includes('404');
  const isServerError =
    error.message.includes('5') || error.message.includes('服务器');
  const isAuthError =
    error.message.includes('401') || error.message.includes('403');

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full text-center">
        {/* 不同的图标 */}
        {is404 ? (
          <div className="text-6xl mb-6">🔍</div>
        ) : isServerError ? (
          <div className="text-6xl mb-6">⚙️</div>
        ) : (
          <div className="text-6xl mb-6">⚠️</div>
        )}

        {/* 不同的标题 */}
        <h2 className="text-3xl font-bold mb-4">
          {is404
            ? '页面未找到'
            : isServerError
              ? '服务器开小差了'
              : isAuthError
                ? '访问受限'
                : '出错了'}
        </h2>

        {/* 不同的描述 */}
        <p className="text-gray-600 mb-6">
          {is404
            ? '您访问的页面不存在或已被移除。'
            : isServerError
              ? '服务器暂时无法处理您的请求，请稍后再试。'
              : isAuthError
                ? '您没有权限访问此页面。'
                : error.message}
        </p>

        <div className="space-x-4">
          {/* 不同的操作按钮 */}
          {is404 || isAuthError ? (
            <>
              <Link
                href="/"
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 inline-block"
              >
                返回首页
              </Link>
              {isAuthError && (
                <Link
                  href="/login"
                  className="px-6 py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 inline-block"
                >
                  去登录
                </Link>
              )}
            </>
          ) : (
            <>
              <button
                onClick={reset}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                重试
              </button>
              <Link
                href="/"
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
              >
                返回首页
              </Link>
            </>
          )}
        </div>

        {/* 技术支持信息 */}
        {isServerError && (
          <p className="mt-8 text-sm text-gray-500">
            如果问题持续存在，请联系技术支持
          </p>
        )}
      </div>
    </div>
  );
}
