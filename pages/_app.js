import { GlobalStyles } from '../styles/globalStyles'
import '../styles/nprogess.css'
import Link from 'next/link'
import Router from 'next/router'
import NProgress from 'nprogress'
import { useState, useEffect } from 'react'
import { ThemeProvider } from 'styled-components'
import Head from 'next/head'

Router.events.on('routeChangeStart', () => {
  NProgress.start()
})

Router.events.on('routeChangeComplete', () => {
  NProgress.done()
})

Router.events.on('routeChangeError', () => {
  NProgress.done()
})

const blackTheme = {
  logoColor: '#60a5fa',
  color: '#e5e7eb',
  bgColor: '#111827',
  cardBgColor: '#1f2937',
  navBgColor: '#1f2937',
  tagBgColor: '#374151',
  countBgColor: '#3b82f6',
  tabActiveBgColor: '#3b82f6',
  linkColor: '#60a5fa',
  linkHoverColor: '#93c5fd',
  borderColor: '#374151',
  shadowColor: 'rgba(0, 0, 0, 0.1)',
  navHoverBg: '#374151',
  accentColor: '#3b82f6',
  themeToggleColor: '#9ca3af',
  scrollbarTrack: '#1f2937',
  scrollbarThumb: '#4b5563',
  scrollbarThumbHover: '#6b7280',
}

const whiteTheme = {
  logoColor: '#3b82f6',
  color: '#1f2937',
  bgColor: '#ffffff',
  cardBgColor: '#ffffff',
  navBgColor: '#f9fafb',
  tagBgColor: '#f3f4f6',
  countBgColor: '#3b82f6',
  tabActiveBgColor: '#3b82f6',
  linkColor: '#3b82f6',
  linkHoverColor: '#2563eb',
  borderColor: '#e5e7eb',
  shadowColor: 'rgba(0, 0, 0, 0.05)',
  navHoverBg: '#e5e7eb',
  accentColor: '#3b82f6',
  themeToggleColor: '#6b7280',
  scrollbarTrack: '#f1f5f9',
  scrollbarThumb: '#cbd5e1',
  scrollbarThumbHover: '#94a3b8',
}

export default function MyApp({ Component, pageProps }) {
  const [theme, setTheme] = useState(blackTheme)
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('theme')
      const isWhite = savedTheme === 'white'
      setTheme(isWhite ? whiteTheme : blackTheme)
      setIsDark(!isWhite)
    } catch (e) {
      console.log('localStorage not available')
    }
  }, [])

  function changeThemeHandler(e) {
    if (e.target.checked) {
      setTheme(blackTheme)
      setIsDark(true)
      try {
        localStorage.setItem('theme', 'black')
      } catch (e) {}
    } else {
      setTheme(whiteTheme)
      setIsDark(false)
      try {
        localStorage.setItem('theme', 'white')
      } catch (e) {}
    }
  }

  return (
    <>
      <ThemeProvider theme={theme}>
        <GlobalStyles theme={theme} />
        <Head>
          <title>v2ex</title>
        </Head>
        <div className="wrapper">
          <nav className="header">
            <div className="logo">
              <Link href="/">
                <a>V2EX</a>
              </Link>
            </div>
            <div className="menu">
              <Link href="/">
                <a>首页</a>
              </Link>
              <Link href="/about">
                <a>关于</a>
              </Link>
              <Link href="/company">
                <a>公司</a>
              </Link>
              <Link href="/contact">
                <a>联系</a>
              </Link>
              <span className="theme">
                <label>
                  <input
                    onChange={changeThemeHandler}
                    type="checkbox"
                    checked={isDark}
                  />
                  暗黑
                </label>
              </span>
              <Link href="/login">
                <a>登录</a>
              </Link>
              <Link href="/register">
                <a>注册</a>
              </Link>
            </div>
          </nav>
          <main className="container">
            <Component {...pageProps} />
          </main>
          <footer className="footer">
            <div className="info">
              本项目为开源项目
            </div>
            <p>如果对你有帮助，请给一个star⭐️，Thank you！😊</p>
          </footer>
        </div>
      </ThemeProvider>
    </>
  )
}
