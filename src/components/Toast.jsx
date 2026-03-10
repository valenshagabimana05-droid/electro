import { useToast } from '../context/ToastContext'
import styles from './Toast.module.css'

const ICONS = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' }

function Toast({ toast }) {
  const { removeToast } = useToast()
  return (
    <div className={`${styles.toast} ${styles[toast.type]}`}>
      <span className={styles.icon}>{ICONS[toast.type]}</span>
      <span className={styles.msg}>{toast.message}</span>
      <button className={styles.close} onClick={() => removeToast(toast.id)}>✕</button>
    </div>
  )
}

export default function ToastContainer() {
  const { toasts } = useToast()
  if (!toasts.length) return null
  return (
    <div className={styles.container}>
      {toasts.map(t => <Toast key={t.id} toast={t} />)}
    </div>
  )
}
