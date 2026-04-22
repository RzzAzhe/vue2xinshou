import { createGlobalStyle } from 'styled-components'

export const GlobalStyles = createGlobalStyle`
html,
body {
  padding: 0;
  margin: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  line-height: 1.6;
  font-size: 14px;
  color: ${({ theme }) => theme.color};
  background: ${({ theme }) => theme.bgGradient || theme.bgColor}; 
  transition: all 0.3s ease;
  min-height: 100vh;
}

.wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
}

* {
  box-sizing: border-box;
}

a {
  color: ${({ theme }) => theme.linkColor || '#667eea'};
  text-decoration: none;
  transition: all 0.2s ease;
}

a:hover {
  color: ${({ theme }) => theme.linkHoverColor || '#5a67d8'};
  text-decoration: none;
}

img {
  max-width: 100%;
  display: block;
}

.header {
  display: flex;        
  align-items: center;
  font-size: 1.1rem;
  border-bottom: 1px solid ${({ theme }) => theme.borderColor || 'rgba(255, 255, 255, 0.1)'};
  padding: 0.75rem 2rem;
  background-color:  ${({ theme }) => theme.navBgColor};
  backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 8px ${({ theme }) => theme.shadowColor || 'rgba(0, 0, 0, 0.1)'};
  
  .logo {
    flex: 1 1 auto;
    display: flex;
    font-size: 1.6rem;
    font-weight: 800;
    position: relative;
    
    a { 
      text-decoration: none;
      color:${({ theme }) => theme.logoColor};
      background: linear-gradient(135deg, ${({ theme }) => theme.logoColor || '#667eea'}, ${({ theme }) => theme.logoGradientColor || '#764ba2'});
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transition: all 0.3s ease;
      
      &:hover {
        transform: scale(1.05);
      }
    }
  }
  
  .menu {
    display: flex;
    align-items: center;
    
    a {
      margin-right: 1rem;
      padding: 0.5rem 1rem;
      border-radius: 0.5rem;
      font-weight: 500;
      transition: all 0.2s ease;
      
      &:hover {
        background: ${({ theme }) => theme.navHoverBg || 'rgba(102, 126, 234, 0.1)'};
        color: ${({ theme }) => theme.linkHoverColor || '#667eea'};
        transform: translateY(-1px);
      }
    }
  }
}

.container {
  max-width: 100%;
  margin: 12px auto;
  flex: 1 1 auto;
  padding: 0 1rem;
}

.footer {
  padding: 3rem 1.1rem;
  background-color: ${({ theme }) => theme.navBgColor};
  text-align: center;
  border-top: 1px solid ${({ theme }) => theme.borderColor || 'rgba(255, 255, 255, 0.1)'};
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    height: 1px;
    background: linear-gradient(90deg, transparent, ${({ theme }) => theme.borderColor || 'rgba(255, 255, 255, 0.3)'}, transparent);
  }
  
  .info {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 1rem;
    
    iframe {
      margin: 0 1rem;
    }
  }
  
  .badge {
    display: flex;
    text-align: center;
    justify-content: center;
    
    img {
      margin: 1rem 0.5rem;
      transition: transform 0.3s ease;
      
      &:hover {
        transform: scale(1.1);
      }
    }
  }
}

.card {
  background-color: ${({ theme }) => theme.cardBgColor}; 
  padding: 1rem;
  border-radius: 1rem;
  box-shadow: 0 4px 20px ${({ theme }) => theme.shadowColor || 'rgba(0, 0, 0, 0.1)'};
  backdrop-filter: blur(10px);
  border: 1px solid ${({ theme }) => theme.borderColor || 'rgba(255, 255, 255, 0.1)'};
  transition: all 0.3s ease;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.fade-in-up {
  animation: fadeInUp 0.5s ease-out;
}

@media (max-width: 1024px) {
  .container {
    width: 100%;
  }
  
  .header {
    padding: 0.5rem 1rem;
    
    .menu {
      a {
        margin-right: 0.5rem;
        padding: 0.4rem 0.8rem;
        font-size: 0.9rem;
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
  font-size: 0.85rem;
  margin: 0 1rem;
  color: ${({ theme }) => theme.themeToggleColor || '#9ca3af'};
  display: flex;
  align-items: center;
  
  label {
    display: flex;
    align-items: center;
    cursor: pointer;
    gap: 0.5rem;
    
    input {
      width: 1.1rem;
      height: 1.1rem;
      cursor: pointer;
      accent-color: ${({ theme }) => theme.accentColor || '#667eea'};
    }
  }
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: ${({ theme }) => theme.scrollbarTrack || 'rgba(0, 0, 0, 0.05)'};
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: ${({ theme }) => theme.scrollbarThumb || 'rgba(102, 126, 234, 0.5)'};
  border-radius: 4px;
  
  &:hover {
    background: ${({ theme }) => theme.scrollbarThumbHover || 'rgba(102, 126, 234, 0.7)'};
  }
}
`
