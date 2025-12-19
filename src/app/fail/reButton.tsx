// components/RetryButton.client.jsx
'use client';
import { useRouter } from 'next/navigation';
import styles from './page.module.scss';
export default function RetryButton() {
  const router = useRouter();
  const handleRetry = () => {
    router.back();
  };

  return (
    <button onClick={handleRetry} className={styles['btn-primary']}>
      重试
    </button>
  );
}
