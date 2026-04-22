import { createGlobalStyle } from 'styled-components'

export const GlobalStyles = createGlobalStyle`
html,
body {
  padding: 0;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  line-height: 1.5;
  font-size: 14px;
  color: ${({ theme }) => theme.color};
  background: ${({ theme }) => theme.bgColor};
  min-height: 100vh;
}

.wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

* {
  box-sizing: border-box;
}

a {
  color: ${({ theme }) => theme.linkColor};
  text-decoration: none;
}

a:hover {
  color: ${({ theme }) => theme.linkHoverColor};
  text-decoration: underline;
}

img {
  max-width: 100%;
  display: block;
}

.header {
  display: flex;        
  align-items: center;
  font-size: 14px;
  border-bottom: 1px solid ${({ theme }) => theme.borderColor};
  padding: 12px 24px;
  background-color: ${({ theme }) => theme.navBgColor};
  position: sticky;
  top: 0;
  z-index: 100;
  
  .logo {
    flex: 1;
    display: flex;
    font-size: 20px;
    font-weight: 700;
    
    a { 
      text-decoration: none;
      color: ${({ theme }) => theme.logoColor};
    }
    
    a:hover {
      text-decoration: none;
    }
  }
  
  .menu {
    display: flex;
    align-items: center;
    
    a {
      margin-left: 8px;
      padding: 6px 12px;
      border-radius: 4px;
      font-weight: 500;
      color: ${({ theme }) => theme.color};
    }
    
    a:hover {
      background: ${({ theme }) => theme.navHoverBg};
      color: ${({ theme }) => theme.linkColor};
      text-decoration: none;
    }
  }
}

.container {
  max-width: 100%;
  margin: 16px auto;
  flex: 1;
  padding: 0 16px;
}

.footer {
  padding: 24px 16px;
  background-color: ${({ theme }) => theme.navBgColor};
  text-align: center;
  border-top: 1px solid ${({ theme }) => theme.borderColor};
  color: ${({ theme }) => theme.color};
  opacity: 0.7;
  font-size: 13px;
  
  .info {
    margin-bottom: 8px;
  }
  
  p {
    margin: 0;
  }
}

.card {
  background-color: ${({ theme }) => theme.cardBgColor};
  padding: 16px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.borderColor};
}

@media (max-width: 1024px) {
  .container {
    width: 100%;
  }
  
  .header {
    padding: 10px 16px;
    
    .menu {
      a {
        margin-left: 4px;
        padding: 4px 8px;
        font-size: 13px;
      }
    }
  }
}

@media (min-width: 1024px) {
  .container {
    width: 1024px;
  }
}

.theme {
  font-size: 13px;
  margin: 0 12px;
  color: ${({ theme }) => theme.themeToggleColor};
  display: flex;
  align-items: center;
  
  label {
    display: flex;
    align-items: center;
    cursor: pointer;
    gap: 6px;
    
    input {
      width: 14px;
      height: 14px;
      cursor: pointer;
      accent-color: ${({ theme }) => theme.accentColor};
    }
  }
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: ${({ theme }) => theme.scrollbarTrack};
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: ${({ theme }) => theme.scrollbarThumb};
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: ${({ theme }) => theme.scrollbarThumbHover};
}
`
