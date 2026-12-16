import styles from './Home.module.css';

/** Crop the egg from the original logo and set the wordmark beside it. */
export default function BrandMark() {
  return (
    <span className={styles.wordmark}>
      <svg viewBox="257 95 510 612" width="40" height="48" overflow="hidden" aria-hidden="true">
        <image href="/logo.png" width="1024" height="1024" />
      </svg>
      R GAMES
    </span>
  );
}
