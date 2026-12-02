import Image from 'next/image';
import styles from '../account.module.css';

export function StoreBadge({
  platform,
  onDownload,
}: {
  platform: 'apple' | 'google';
  onDownload: (
    platform: 'apple' | 'google',
    trigger: HTMLButtonElement,
  ) => void;
}) {
  const name = platform === 'apple' ? 'App Store' : 'Google Play';
  return (
    <button
      type="button"
      className={styles.storeBadge}
      onClick={(event) => onDownload(platform, event.currentTarget)}
      aria-label={'Download HushVPN from ' + name}
    >
      <Image
        src={
          '/brand/' +
          (platform === 'apple' ? 'app-store' : 'google-play') +
          '.svg'
        }
        width={platform === 'apple' ? 150 : 163}
        height={50}
        alt={name}
      />
    </button>
  );
}
