import styled from 'styled-components'
import Link from 'next/link'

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

const Section = styled.div`
  margin-bottom: 32px;
  
  h2 {
    font-size: 18px;
    margin-bottom: 16px;
    color: ${({ theme }) => theme.linkColor};
  }
  
  p {
    line-height: 1.8;
    color: ${({ theme }) => theme.color};
    margin: 0;
  }
`

const Features = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-top: 16px;
`

const FeatureCard = styled.div`
  padding: 16px;
  border: 1px solid ${({ theme }) => theme.borderColor};
  border-radius: 4px;
  
  h3 {
    font-size: 15px;
    margin-bottom: 8px;
    color: ${({ theme }) => theme.linkColor};
    margin-top: 0;
  }
  
  p {
    font-size: 13px;
    line-height: 1.6;
    color: ${({ theme }) => theme.color};
    opacity: 0.8;
  }
`

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 16px;
  margin-top: 16px;
`

const StatItem = styled.div`
  text-align: center;
  padding: 16px;
  background: ${({ theme }) => theme.tagBgColor};
  border-radius: 4px;
  
  .number {
    font-size: 28px;
    font-weight: 700;
    color: ${({ theme }) => theme.linkColor};
    margin-bottom: 4px;
  }
  
  .label {
    font-size: 12px;
    color: ${({ theme }) => theme.color};
    opacity: 0.7;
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

export default function About() {
  return (
    <div className="card">
      <Container>
        <PageHeader>
          <h1>关于我们</h1>
          <p>了解 V2EX 社区背后的故事</p>
        </PageHeader>
        
        <Section>
          <h2>我们的愿景</h2>
          <p>
            V2EX 是一个致力于连接创意工作者和开发者的社区平台。我们相信，
            通过分享知识、交流想法、协作创新，每一个人都能在这里找到属于自己的价值。
            我们的目标是打造一个开放、包容、充满活力的技术社区。
          </p>
        </Section>
        
        <Section>
          <h2>核心价值观</h2>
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
          <h2>社区数据</h2>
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
