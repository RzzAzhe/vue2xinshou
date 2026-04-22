import styled from 'styled-components'
import Link from 'next/link'
import { useState } from 'react'

const Container = styled.div`
  max-width: 500px;
  margin: 3rem auto;
  padding: 0 1rem;
`

const RegisterCard = styled.div`
  background: ${({ theme }) => theme.cardBgColor || 'rgba(255, 255, 255, 0.9)'};
  border-radius: 1.5rem;
  padding: 2.5rem;
  box-shadow: 0 8px 40px ${({ theme }) => theme.shadowColor || 'rgba(0, 0, 0, 0.15)'};
  border: 1px solid ${({ theme }) => theme.borderColor || 'rgba(255, 255, 255, 0.1)'};
  backdrop-filter: blur(10px);
  animation: fadeInUp 0.5s ease-out;
`

const Header = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  h1 {
    font-size: 1.8rem;
    margin-bottom: 0.5rem;
    background: linear-gradient(135deg, ${({ theme }) => theme.linkColor || '#667eea'}, ${({ theme }) => theme.logoGradientColor || '#764ba2'});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  p {
    color: ${({ theme }) => theme.color || '#666'};
    opacity: 0.7;
    font-size: 0.95rem;
  }
`

const Form = styled.form`
  margin-bottom: 1.5rem;
`

const FormGroup = styled.div`
  margin-bottom: 1.25rem;
  position: relative;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    font-size: 0.95rem;
    color: ${({ theme }) => theme.color || '#333'};
  }
  
  input {
    width: 100%;
    padding: 0.875rem 1.25rem;
    border-radius: 0.75rem;
    border: 2px solid ${({ theme }) => theme.borderColor || 'rgba(0, 0, 0, 0.1)'};
    background: ${({ theme }) => theme.tagBgColor || 'rgba(99, 102, 241, 0.05)'};
    color: ${({ theme }) => theme.color || '#333'};
    font-size: 1rem;
    transition: all 0.3s ease;
    outline: none;
    
    &:focus {
      border-color: ${({ theme }) => theme.linkColor || '#667eea'};
      box-shadow: 0 0 0 4px ${({ theme }) => theme.navHoverBg || 'rgba(102, 126, 234, 0.15)'};
    }
    
    &::placeholder {
      color: ${({ theme }) => theme.color || '#999'};
      opacity: 0.5;
    }
  }
`

const SubmitButton = styled.button`
  width: 100%;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.linkColor || '#667eea'}, ${({ theme }) => theme.logoGradientColor || '#764ba2'});
  color: white;
  border: none;
  border-radius: 0.75rem;
  font-size: 1.05rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  margin-top: 0.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 25px rgba(102, 126, 234, 0.5);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
`

const Divider = styled.div`
  display: flex;
  align-items: center;
  margin: 1.5rem 0;
  
  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: ${({ theme }) => theme.borderColor || 'rgba(0, 0, 0, 0.1)'};
  }
  
  span {
    padding: 0 1rem;
    font-size: 0.85rem;
    color: ${({ theme }) => theme.color || '#999'};
  }
`

const SocialLogin = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
`

const SocialButton = styled.button`
  padding: 0.75rem;
  border-radius: 0.75rem;
  border: 2px solid ${({ theme }) => theme.borderColor || 'rgba(0, 0, 0, 0.1)'};
  background: ${({ theme }) => theme.tagBgColor || 'rgba(99, 102, 241, 0.05)'};
  font-size: 1.3rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: ${({ theme }) => theme.linkColor || '#667eea'};
    background: ${({ theme }) => theme.navHoverBg || 'rgba(102, 126, 234, 0.1)'};
    transform: translateY(-2px);
  }
`

const Footer = styled.div`
  text-align: center;
  
  p {
    color: ${({ theme }) => theme.color || '#666'};
    opacity: 0.7;
    font-size: 0.9rem;
    
    a {
      color: ${({ theme }) => theme.linkColor || '#667eea'};
      font-weight: 600;
      margin-left: 0.25rem;
      
      &:hover {
        text-decoration: underline;
      }
    }
  }
`

const Terms = styled.div`
  margin-bottom: 1.5rem;
  font-size: 0.85rem;
  
  label {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    cursor: pointer;
    color: ${({ theme }) => theme.color || '#666'};
    line-height: 1.5;
    
    input {
      margin-top: 0.15rem;
      width: 1.1rem;
      height: 1.1rem;
      cursor: pointer;
      accent-color: ${({ theme }) => theme.accentColor || '#667eea'};
      flex-shrink: 0;
    }
    
    a {
      color: ${({ theme }) => theme.linkColor || '#667eea'};
      
      &:hover {
        text-decoration: underline;
      }
    }
  }
`

const PasswordHint = styled.p`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.color || '#999'};
  margin-top: 0.4rem;
  opacity: 0.7;
`

const BackButton = styled.div`
  margin-top: 2rem;
  text-align: center;
  
  a {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: ${({ theme }) => theme.color || '#666'};
    opacity: 0.7;
    font-size: 0.95rem;
    transition: all 0.2s ease;
    
    &:hover {
      opacity: 1;
      color: ${({ theme }) => theme.linkColor || '#667eea'};
    }
    
    &::before {
      content: '←';
      font-size: 1.1rem;
    }
  }
`

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (formData.password !== formData.confirmPassword) {
      alert('两次输入的密码不一致')
      return
    }
    
    if (!formData.agreeTerms) {
      alert('请先同意服务条款和隐私政策')
      return
    }
    
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      alert('注册功能演示 - 实际项目中需要连接后端')
    }, 1500)
  }
  
  return (
    <Container>
      <RegisterCard className="fade-in-up">
        <Header>
          <h1>创建账户</h1>
          <p>加入 V2EX 社区，开启您的创意之旅</p>
        </Header>
        
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <label>用户名</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="请输入用户名"
              required
            />
          </FormGroup>
          
          <FormGroup>
            <label>邮箱地址</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="请输入您的邮箱"
              required
            />
          </FormGroup>
          
          <FormGroup>
            <label>密码</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="请输入密码"
              required
            />
            <PasswordHint>密码至少 8 位，建议包含字母、数字和特殊字符</PasswordHint>
          </FormGroup>
          
          <FormGroup>
            <label>确认密码</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="请再次输入密码"
              required
            />
          </FormGroup>
          
          <Terms>
            <label>
              <input
                type="checkbox"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
              />
              我已阅读并同意 <a href="#">服务条款</a> 和 <a href="#">隐私政策</a>
            </label>
          </Terms>
          
          <SubmitButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? '注册中...' : '立即注册'}
          </SubmitButton>
        </Form>
        
        <Divider>
          <span>或者使用以下方式注册</span>
        </Divider>
        
        <SocialLogin>
          <SocialButton type="button">🐙</SocialButton>
          <SocialButton type="button">🐦</SocialButton>
          <SocialButton type="button">📱</SocialButton>
        </SocialLogin>
        
        <Footer>
          <p>
            已有账户？
            <Link href="/login">
              <a>立即登录</a>
            </Link>
          </p>
        </Footer>
      </RegisterCard>
      
      <BackButton>
        <Link href="/">
          <a>返回首页</a>
        </Link>
      </BackButton>
    </Container>
  )
}
