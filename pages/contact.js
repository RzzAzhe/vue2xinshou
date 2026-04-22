import styled from 'styled-components'
import Link from 'next/link'
import { useState } from 'react'

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`

const PageHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, ${({ theme }) => theme.linkColor || '#667eea'}, ${({ theme }) => theme.logoGradientColor || '#764ba2'});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  p {
    font-size: 1.1rem;
    color: ${({ theme }) => theme.color || '#666'};
    opacity: 0.8;
  }
`

const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const Section = styled.div`
  h2 {
    font-size: 1.3rem;
    margin-bottom: 1.5rem;
    color: ${({ theme }) => theme.linkColor || '#667eea'};
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`

const ContactForm = styled.form`
  background: ${({ theme }) => theme.cardBgColor || 'rgba(255, 255, 255, 0.9)'};
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 4px 20px ${({ theme }) => theme.shadowColor || 'rgba(0, 0, 0, 0.1)'};
  border: 1px solid ${({ theme }) => theme.borderColor || 'rgba(255, 255, 255, 0.1)'};
`

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: ${({ theme }) => theme.color || '#333'};
  }
  
  input, textarea {
    width: 100%;
    padding: 0.75rem 1rem;
    border-radius: 0.5rem;
    border: 2px solid ${({ theme }) => theme.borderColor || 'rgba(0, 0, 0, 0.1)'};
    background: ${({ theme }) => theme.tagBgColor || 'rgba(99, 102, 241, 0.05)'};
    color: ${({ theme }) => theme.color || '#333'};
    font-size: 1rem;
    transition: all 0.3s ease;
    outline: none;
    
    &:focus {
      border-color: ${({ theme }) => theme.linkColor || '#667eea'};
      box-shadow: 0 0 0 3px ${({ theme }) => theme.navHoverBg || 'rgba(102, 126, 234, 0.2)'};
    }
  }
  
  textarea {
    min-height: 120px;
    resize: vertical;
    font-family: inherit;
  }
`

const SubmitButton = styled.button`
  width: 100%;
  padding: 0.875rem 2rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.linkColor || '#667eea'}, ${({ theme }) => theme.logoGradientColor || '#764ba2'});
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
`

const ContactInfo = styled.div`
  background: ${({ theme }) => theme.cardBgColor || 'rgba(255, 255, 255, 0.9)'};
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 4px 20px ${({ theme }) => theme.shadowColor || 'rgba(0, 0, 0, 0.1)'};
  border: 1px solid ${({ theme }) => theme.borderColor || 'rgba(255, 255, 255, 0.1)'};
`

const InfoItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.borderColor || 'rgba(0, 0, 0, 0.05)'};
  
  &:last-child {
    margin-bottom: 0;
    padding-bottom: 0;
    border-bottom: none;
  }
  
  .icon {
    width: 48px;
    height: 48px;
    border-radius: 0.75rem;
    background: linear-gradient(135deg, ${({ theme }) => theme.linkColor || '#667eea'}, ${({ theme }) => theme.logoGradientColor || '#764ba2'});
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    flex-shrink: 0;
  }
  
  .content {
    flex: 1;
    
    h3 {
      font-size: 1.05rem;
      margin-bottom: 0.3rem;
      color: ${({ theme }) => theme.color || '#333'};
    }
    
    p, a {
      font-size: 0.95rem;
      color: ${({ theme }) => theme.color || '#666'};
      opacity: 0.85;
      line-height: 1.5;
    }
    
    a {
      color: ${({ theme }) => theme.linkColor || '#667eea'};
      opacity: 1;
      
      &:hover {
        text-decoration: underline;
      }
    }
  }
`

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  
  a {
    width: 40px;
    height: 40px;
    border-radius: 0.5rem;
    background: ${({ theme }) => theme.tagBgColor || 'rgba(99, 102, 241, 0.1)'};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    transition: all 0.3s ease;
    
    &:hover {
      background: linear-gradient(135deg, ${({ theme }) => theme.linkColor || '#667eea'}, ${({ theme }) => theme.logoGradientColor || '#764ba2'});
      transform: translateY(-3px);
      color: white;
    }
  }
`

const SuccessMessage = styled.div`
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(6, 182, 212, 0.1));
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 0.75rem;
  padding: 1.5rem;
  text-align: center;
  margin-top: 1.5rem;
  
  h3 {
    color: #10b981;
    margin-bottom: 0.5rem;
  }
  
  p {
    color: ${({ theme }) => theme.color || '#666'};
    opacity: 0.8;
  }
`

const BackButton = styled.div`
  margin-top: 3rem;
  text-align: center;
  
  a {
    display: inline-block;
    padding: 0.75rem 2rem;
    background: linear-gradient(135deg, ${({ theme }) => theme.linkColor || '#667eea'}, ${({ theme }) => theme.logoGradientColor || '#764ba2'});
    color: white;
    border-radius: 0.5rem;
    font-weight: 600;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
      color: white;
    }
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
    <div className="card fade-in-up">
      <Container>
        <PageHeader>
          <h1>联系我们</h1>
          <p>有任何问题或建议？我们很乐意听到您的声音</p>
        </PageHeader>
        
        <ContentWrapper>
          <Section>
            <h2>📝 发送消息</h2>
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
                  <h3>🎉 消息已发送！</h3>
                  <p>感谢您的留言，我们会尽快回复您。</p>
                </SuccessMessage>
              )}
            </ContactForm>
          </Section>
          
          <Section>
            <h2>📞 联系方式</h2>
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
              
              <InfoItem>
                <div className="icon">🌐</div>
                <div className="content">
                  <h3>关注我们</h3>
                  <p>通过社交媒体获取最新动态</p>
                  <SocialLinks>
                    <a href="#" title="GitHub">🐙</a>
                    <a href="#" title="Twitter">🐦</a>
                    <a href="#" title="微博">📱</a>
                    <a href="#" title="知乎">💡</a>
                  </SocialLinks>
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
