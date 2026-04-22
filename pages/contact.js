import styled from 'styled-components'
import Link from 'next/link'
import { useState } from 'react'

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 24px;
`

const PageHeader = styled.div`
  text-align: center;
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid ${({ theme }) => theme.borderColor};
  
  h1 {
    font-size: 24px;
    margin-bottom: 8px;
    color: ${({ theme }) => theme.linkColor};
  }
  
  p {
    font-size: 14px;
    color: ${({ theme }) => theme.color};
    opacity: 0.7;
    margin: 0;
  }
`

const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const Section = styled.div`
  h2 {
    font-size: 16px;
    margin-bottom: 16px;
    color: ${({ theme }) => theme.linkColor};
    margin-top: 0;
  }
`

const ContactForm = styled.form`
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.borderColor};
  border-radius: 4px;
`

const FormGroup = styled.div`
  margin-bottom: 16px;
  
  label {
    display: block;
    margin-bottom: 6px;
    font-size: 13px;
    color: ${({ theme }) => theme.color};
  }
  
  input, textarea {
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
  }
  
  textarea {
    min-height: 100px;
    resize: vertical;
    font-family: inherit;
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

const ContactInfo = styled.div`
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.borderColor};
  border-radius: 4px;
`

const InfoItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid ${({ theme }) => theme.borderColor};
  
  &:last-child {
    margin-bottom: 0;
    padding-bottom: 0;
    border-bottom: none;
  }
  
  .icon {
    width: 36px;
    height: 36px;
    border-radius: 4px;
    background: ${({ theme }) => theme.tagBgColor};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    flex-shrink: 0;
  }
  
  .content {
    flex: 1;
    
    h3 {
      font-size: 14px;
      margin-bottom: 4px;
      color: ${({ theme }) => theme.color};
      margin-top: 0;
    }
    
    p, a {
      font-size: 13px;
      color: ${({ theme }) => theme.color};
      opacity: 0.8;
      line-height: 1.5;
      margin: 0;
    }
    
    a {
      color: ${({ theme }) => theme.linkColor};
      opacity: 1;
    }
  }
`

const SuccessMessage = styled.div`
  padding: 16px;
  text-align: center;
  margin-top: 16px;
  background: ${({ theme }) => theme.tagBgColor};
  border-radius: 4px;
  
  h3 {
    color: ${({ theme }) => theme.linkColor};
    margin-bottom: 4px;
    margin-top: 0;
    font-size: 14px;
  }
  
  p {
    color: ${({ theme }) => theme.color};
    opacity: 0.8;
    font-size: 13px;
    margin: 0;
  }
`

const BackButton = styled.div`
  margin-top: 32px;
  text-align: center;
  
  a {
    display: inline-block;
    padding: 8px 24px;
    background: ${({ theme }) => theme.countBgColor};
    color: white;
    border-radius: 4px;
    font-size: 14px;
  }
  
  a:hover {
    text-decoration: none;
    opacity: 0.9;
  }
`

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 1500)
  }
  
  return (
    <div className="card">
      <Container>
        <PageHeader>
          <h1>联系我们</h1>
          <p>有任何问题或建议？我们很乐意听到您的声音</p>
        </PageHeader>
        
        <ContentWrapper>
          <Section>
            <h2>发送消息</h2>
            <ContactForm onSubmit={handleSubmit}>
              <FormGroup>
                <label>姓名</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="请输入您的姓名"
                  required
                />
              </FormGroup>
              
              <FormGroup>
                <label>邮箱</label>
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
                <label>主题</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="请输入消息主题"
                  required
                />
              </FormGroup>
              
              <FormGroup>
                <label>消息内容</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="请输入您想说的话..."
                  required
                />
              </FormGroup>
              
              <SubmitButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? '发送中...' : '发送消息'}
              </SubmitButton>
              
              {isSubmitted && (
                <SuccessMessage>
                  <h3>消息已发送！</h3>
                  <p>感谢您的留言，我们会尽快回复您。</p>
                </SuccessMessage>
              )}
            </ContactForm>
          </Section>
          
          <Section>
            <h2>联系方式</h2>
            <ContactInfo>
              <InfoItem>
                <div className="icon">📧</div>
                <div className="content">
                  <h3>电子邮箱</h3>
                  <a href="mailto:support@v2ex.com">support@v2ex.com</a>
                  <p>工作日 24 小时内回复</p>
                </div>
              </InfoItem>
              
              <InfoItem>
                <div className="icon">💬</div>
                <div className="content">
                  <h3>即时反馈</h3>
                  <a href="#">社区反馈板块</a>
                  <p>在社区中直接发帖反馈</p>
                </div>
              </InfoItem>
              
              <InfoItem>
                <div className="icon">📍</div>
                <div className="content">
                  <h3>办公地址</h3>
                  <p>北京市朝阳区科技园区</p>
                  <p>创新大厦 A 座 2088 室</p>
                </div>
              </InfoItem>
            </ContactInfo>
          </Section>
        </ContentWrapper>
        
        <BackButton>
          <Link href="/">
            <a>返回首页</a>
          </Link>
        </BackButton>
      </Container>
    </div>
  )
}
