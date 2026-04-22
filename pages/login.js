import styled from 'styled-components'
import Link from 'next/link'
import { useState } from 'react'

const Container = styled.div`
  max-width: 400px;
  margin: 32px auto;
  padding: 0 16px;
`

const LoginCard = styled.div`
  padding: 32px;
  border: 1px solid ${({ theme }) => theme.borderColor};
  border-radius: 4px;
`

const Header = styled.div`
  text-align: center;
  margin-bottom: 24px;
  
  h1 {
    font-size: 20px;
    margin-bottom: 8px;
    color: ${({ theme }) => theme.linkColor};
    margin-top: 0;
  }
  
  p {
    font-size: 13px;
    color: ${({ theme }) => theme.color};
    opacity: 0.7;
    margin: 0;
  }
`

const Form = styled.form`
  margin-bottom: 16px;
`

const FormGroup = styled.div`
  margin-bottom: 16px;
  
  label {
    display: block;
    margin-bottom: 6px;
    font-size: 13px;
    color: ${({ theme }) => theme.color};
  }
  
  input {
    width: 100%;
    padding: 8px 12px;
    border-radius: 4px;
    border: 1px solid ${({ theme }) => theme.borderColor};
    background: ${({ theme }) => theme.cardBgColor};
    color: ${({ theme }) => theme.color};
    font-size: 14px;
    outline: none;
    
    &:focus {
      border-color: ${({ theme }) => theme.linkColor};
    }
    
    &::placeholder {
      color: ${({ theme }) => theme.color};
      opacity: 0.5;
    }
  }
`

const SubmitButton = styled.button`
  width: 100%;
  padding: 10px 16px;
  background: ${({ theme }) => theme.countBgColor};
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  
  &:hover {
    opacity: 0.9;
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`

const RememberForgot = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  font-size: 12px;
  
  label {
    display: flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    color: ${({ theme }) => theme.color};
    opacity: 0.8;
    
    input {
      width: 14px;
      height: 14px;
      cursor: pointer;
      accent-color: ${({ theme }) => theme.accentColor};
    }
  }
  
  a {
    color: ${({ theme }) => theme.linkColor};
  }
`

const Footer = styled.div`
  text-align: center;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.borderColor};
  
  p {
    font-size: 13px;
    color: ${({ theme }) => theme.color};
    opacity: 0.7;
    margin: 0;
    
    a {
      color: ${({ theme }) => theme.linkColor};
      margin-left: 4px;
      font-weight: 500;
    }
  }
`

const BackButton = styled.div`
  margin-top: 24px;
  text-align: center;
  
  a {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: ${({ theme }) => theme.color};
    opacity: 0.7;
    font-size: 13px;
    
    &:hover {
      opacity: 1;
      color: ${({ theme }) => theme.linkColor};
      text-decoration: none;
    }
    
    &::before {
      content: '←';
      font-size: 14px;
    }
  }
`

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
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
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      alert('登录功能演示 - 实际项目中需要连接后端')
    }, 1500)
  }
  
  return (
    <Container>
      <LoginCard className="card">
        <Header>
          <h1>欢迎回来</h1>
          <p>登录您的 V2EX 账户</p>
        </Header>
        
        <Form onSubmit={handleSubmit}>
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
              placeholder="请输入您的密码"
              required
            />
          </FormGroup>
          
          <RememberForgot>
            <label>
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
              />
              记住我
            </label>
            <a href="#">忘记密码？</a>
          </RememberForgot>
          
          <SubmitButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? '登录中...' : '立即登录'}
          </SubmitButton>
        </Form>
        
        <Footer>
          <p>
            还没有账户？
            <Link href="/register">
              <a>立即注册</a>
            </Link>
          </p>
        </Footer>
      </LoginCard>
      
      <BackButton>
        <Link href="/">
          <a>返回首页</a>
        </Link>
      </BackButton>
    </Container>
  )
}
