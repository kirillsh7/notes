import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Login.module.css'
import { useAuth } from '../../context/AuthProvider'

export const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setIsLoading(true)

    await new Promise(resolve => setTimeout(resolve, 1000))
    login(email)
    if (email) {
      navigate('/')
    }

    setIsLoading(false)
  }
  return (
    <div className={styles.loginContainer}>
      <div className={styles.macosWindow}>
        <div className={styles.windowHeader}>
          <div className={styles.windowControls}>
            <div
              className={styles.controlButton}
              style={{ backgroundColor: '#FF5F57' }}
            />
            <div
              className={styles.controlButton}
              style={{ backgroundColor: '#FEBC2E' }}
            />
            <div
              className={styles.controlButton}
              style={{ backgroundColor: '#28C840' }}
            />
          </div>
          <div className={styles.windowTitle}>Notes App</div>
        </div>

        <div className={styles.windowContent}>
          <div className={styles.logoContainer}>
            <div className={styles.notesLogo}>
              <div className={styles.logoIcon}>📝</div>
            </div>
            <h1 className={styles.appName}>Notes for macOS</h1>
            <p className={styles.appSubtitle}>Войдите в свою учётную запись</p>
          </div>

          <form
            className={styles.loginForm}
            onSubmit={handleSubmit}
          >
            <div className={styles.formGroup}>
              <label
                htmlFor='email'
                className={styles.label}
              >
                Адрес электронной почты
              </label>
              <input
                id='email'
                type='email'
                placeholder='name@example.com'
                className={styles.input}
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                autoFocus
              />
            </div>

            <div className={styles.formGroup}>
              <label
                htmlFor='password'
                className={styles.label}
              >
                Пароль
              </label>
              <input
                id='password'
                type='password'
                placeholder='••••••••'
                className={styles.input}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type='submit'
              className={styles.loginButton}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className={styles.spinner} />
                  Вход...
                </>
              ) : (
                'Войти'
              )}
            </button>
          </form>
        </div>

        <div className={styles.windowFooter}>
          <p className={styles.footerText}>© 2024 Notes App. Все права защищены.</p>
          <div className={styles.footerLinks}>
            <a
              href='#'
              className={styles.footerLink}
            >
              Конфиденциальность
            </a>
            <a
              href='#'
              className={styles.footerLink}
            >
              Условия
            </a>
            <a
              href='#'
              className={styles.footerLink}
            >
              Помощь
            </a>
          </div>
        </div>
      </div>

      <div className={styles.blobBackground}>
        <div className={`${styles.blob} ${styles.blob1}`} />
        <div className={`${styles.blob} ${styles.blob2}`} />
        <div className={`${styles.blob} ${styles.blob3}`} />
      </div>
    </div>
  )
}
