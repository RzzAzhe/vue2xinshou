import { GlobalStyles } from '../styles/globalStyles'
import '../styles/nprogess.css'
import Link from 'next/link'
import Router from 'next/router'
import NProgress from 'nprogress'
import { useState, useEffect } from 'react'
import { ThemeProvider } from 'styled-components'
import ReactGA from 'react-ga'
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
  logoColor: '#667eea',
  logoGradientColor: '#764ba2',
  color: '#e2e8f0',
  bgColor: '#0f172a',
  bgGradient: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
  cardBgColor: 'rgba(30, 41, 59, 0.8)',
  navBgColor: 'rgba(15, 23, 42, 0.95)',
  tagBgColor: 'rgba(99, 102, 241, 0.2)',
  countBgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  tabBgColor: 'rgba(99, 102, 241, 0.3)',
  tabActiveBgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  linkColor: '#818cf8',
  linkHoverColor: '#a5b4fc',
  borderColor: 'rgba(255, 255, 255, 0.1)',
  shadowColor: 'rgba(0, 0, 0, 0.3)',
  navHoverBg: 'rgba(99, 102, 241, 0.2)',
  accentColor: '#667eea',
  themeToggleColor: '#9ca3af',
  scrollbarTrack: 'rgba(255, 255, 255, 0.05)',
  scrollbarThumb: 'rgba(99, 102, 241, 0.5)',
  scrollbarThumbHover: 'rgba(99, 102, 241, 0.7)',
}

const whiteTheme = {
  logoColor: '#4f46e5',
  logoGradientColor: '#7c3aed',
  color: '#1e293b',
  bgColor: '#f8fafc',
  bgGradient: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
  cardBgColor: 'rgba(255, 255, 255, 0.9)',
  navBgColor: 'rgba(255, 255, 255, 0.95)',
  tagBgColor: 'rgba(99, 102, 241, 0.1)',
  countBgColor: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
  tabBgColor: 'rgba(99, 102, 241, 0.15)',
  tabActiveBgColor: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
  linkColor: '#4f46e5',
  linkHoverColor: '#6366f1',
  borderColor: 'rgba(0, 0, 0, 0.1)',
  shadowColor: 'rgba(0, 0, 0, 0.1)',
  navHoverBg: 'rgba(99, 102, 241, 0.1)',
  accentColor: '#4f46e5',
  themeToggleColor: '#6b7280',
  scrollbarTrack: 'rgba(0, 0, 0, 0.05)',
  scrollbarThumb: 'rgba(79, 70, 229, 0.4)',
  scrollbarThumbHover: 'rgba(79, 70, 229, 0.6)',
}

export default function MyApp({ Component, pageProps }) {
  const [theme, setTheme] = useState(blackTheme)
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    const isWhite = savedTheme === 'white'
    setTheme(isWhite ? whiteTheme : blackTheme)
    setIsDark(!isWhite)
    
    if (typeof window !== 'undefined') {
      if (!window.GA_INITIALIZED) {
        ReactGA.initialize('UA-168042043-1')
        window.GA_INITIALIZED = true
      }
      ReactGA.set({ page: window.location.pathname })
      ReactGA.pageview(window.location.pathname)
    }
  }, [])

  function changeThemeHandler(e) {
    if (e.target.checked) {
      setTheme(blackTheme)
      setIsDark(true)
      localStorage.setItem('theme', 'black')
    } else {
      setTheme(whiteTheme)
      setIsDark(false)
      localStorage.setItem('theme', 'white')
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
              <Link href="/about">
                <a>关于我们</a>
              </Link>
              <Link href="/company">
                <a>公司介绍</a>
              </Link>
              <Link href="/contact">
                <a>联系我们</a>
              </Link>
              <span className="theme">
                <label>
                  <input
                    onChange={changeThemeHandler}
                    type="checkbox"
                    checked={isDark}
                  />
                  暗黑模式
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
              <iframe
                src="https://ghbtns.com/github-btn.html?user=sedgwickz&repo=new_v2ex&type=star&count=true&v=2"
                frameBorder="0"
                scrolling="0"
                width="150"
                height="20"
                title="GitHub"
              ></iframe>
            </div>
            <br />
            如果对你有帮助，请给一个star⭐️，Thank you！😊
          </footer>
        </div>
      </ThemeProvider>
    </>
  )
}
