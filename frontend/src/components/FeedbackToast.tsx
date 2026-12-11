import styles from './FeedbackToast.module.css'

interface FeedbackToastProps {
  message: string | null
}

export function FeedbackToast({ message }: FeedbackToastProps) {
  if (!message) return null

  return (
    <div className={styles.toast} role="status" aria-live="polite">
      {message}
    </div>
  )
}
