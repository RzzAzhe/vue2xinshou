import styled from 'styled-components'
import Link from 'next/link'
import { useState } from 'react'

const Container = styled.div`
  max-width: 450px;
  margin: 32px auto;
  padding: 0 16px;
`

const RegisterCard = styled.div`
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

const PasswordHint = styled.p`
  font-size: 11px;
  color: ${({ theme }) => theme.color};
  opacity: 0.6;
  margin-top: 4px;
  margin-bottom: 0;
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

const Terms = styled.div`
  margin-bottom: 16px;
  font-size: 12px;
  
  label {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    cursor: pointer;
    color: ${({ theme }) => theme.color};
    line-height: 1.5;
    
    input {
      margin-top: 2px;
      width: 14px;
      height: 14px;
      cursor: pointer;
      accent-color: ${({ theme }) => theme.accentColor};
      flex-shrink: 0;
    }
    
    a {
      color: ${({ theme }) => theme.linkColor};
    }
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
      <RegisterCard className="card">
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
