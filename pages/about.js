import styled from 'styled-components'
import Link from 'next/link'

const Container = styled.div`
  max-width: 800px;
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

const Section = styled.div`
  margin-bottom: 2.5rem;
  
  h2 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: ${({ theme }) => theme.linkColor || '#667eea'};
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  p {
    line-height: 1.8;
    color: ${({ theme }) => theme.color || '#444'};
  }
`

const Features = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`

const FeatureCard = styled.div`
  background: ${({ theme }) => theme.cardBgColor || 'rgba(255, 255, 255, 0.9)'};
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 4px 20px ${({ theme }) => theme.shadowColor || 'rgba(0, 0, 0, 0.1)'};
  border: 1px solid ${({ theme }) => theme.borderColor || 'rgba(255, 255, 255, 0.1)'};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px ${({ theme }) => theme.shadowColor || 'rgba(0, 0, 0, 0.15)'};
  }
  
  h3 {
    font-size: 1.2rem;
    margin-bottom: 0.75rem;
    color: ${({ theme }) => theme.linkColor || '#667eea'};
  }
  
  p {
    font-size: 0.95rem;
    line-height: 1.6;
    color: ${({ theme }) => theme.color || '#666'};
    opacity: 0.9;
  }
`

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`

const StatItem = styled.div`
  text-align: center;
  padding: 1.5rem;
  background: ${({ theme }) => theme.tagBgColor || 'rgba(99, 102, 241, 0.1)'};
  border-radius: 1rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${({ theme }) => theme.navHoverBg || 'rgba(102, 126, 234, 0.15)'};
  }
  
  .number {
    font-size: 2.5rem;
    font-weight: 800;
    background: linear-gradient(135deg, ${({ theme }) => theme.linkColor || '#667eea'}, ${({ theme }) => theme.logoGradientColor || '#764ba2'});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 0.5rem;
  }
  
  .label {
    font-size: 0.9rem;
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

export default function About() {
  return (
    <div className="card fade-in-up">
      <Container>
        <PageHeader>
          <h1>关于我们</h1>
          <p>了解 V2EX 社区背后的故事</p>
        </PageHeader>
        
        <Section>
          <h2>✨ 我们的愿景</h2>
          <p>
            V2EX 是一个致力于连接创意工作者和开发者的社区平台。我们相信，
            通过分享知识、交流想法、协作创新，每一个人都能在这里找到属于自己的价值。
            我们的目标是打造一个开放、包容、充满活力的技术社区。
          </p>
        </Section>
        
        <Section>
          <h2>🎯 核心价值观</h2>
          <Features>
            <FeatureCard>
              <h3>开放共享</h3>
              <p>我们相信知识应该被自由分享，每个人都可以从社区中获益，也应该为社区做出贡献。</p>
            </FeatureCard>
            <FeatureCard>
              <h3>尊重包容</h3>
              <p>我们欢迎来自不同背景、不同经验的人，尊重每一个人的观点和想法。</p>
            </FeatureCard>
            <FeatureCard>
              <h3>持续创新</h3>
              <p>技术在不断进步，我们也在不断学习和成长，拥抱变化，追求卓越。</p>
            </FeatureCard>
          </Features>
        </Section>
        
        <Section>
          <h2>📊 社区数据</h2>
          <Stats>
            <StatItem>
              <div className="number">50K+</div>
              <div className="label">活跃用户</div>
            </StatItem>
            <StatItem>
              <div className="number">100K+</div>
              <div className="label">优质内容</div>
            </StatItem>
            <StatItem>
              <div className="number">500+</div>
              <div className="label">热门话题</div>
            </StatItem>
            <StatItem>
              <div className="number">10+</div>
              <div className="label">技术领域</div>
            </StatItem>
          </Stats>
        </Section>
        
        <BackButton>
          <Link href="/">
            <a>返回首页</a>
          </Link>
        </BackButton>
      </Container>
    </div>
  )
}
