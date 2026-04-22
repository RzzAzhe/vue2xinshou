import styled from 'styled-components'
import Link from 'next/link'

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

const HeroSection = styled.div`
  background: linear-gradient(135deg, ${({ theme }) => theme.linkColor || 'rgba(102, 126, 234, 0.1)'}, ${({ theme }) => theme.logoGradientColor || 'rgba(118, 75, 162, 0.1)'});
  border-radius: 1.5rem;
  padding: 2.5rem;
  margin-bottom: 2.5rem;
  text-align: center;
  border: 1px solid ${({ theme }) => theme.borderColor || 'rgba(255, 255, 255, 0.1)'};
  
  h2 {
    font-size: 1.8rem;
    margin-bottom: 1rem;
    color: ${({ theme }) => theme.linkColor || '#667eea'};
  }
  
  p {
    font-size: 1.1rem;
    line-height: 1.8;
    color: ${({ theme }) => theme.color || '#444'};
    opacity: 0.9;
  }
`

const Section = styled.div`
  margin-bottom: 2.5rem;
  
  h2 {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
    color: ${({ theme }) => theme.linkColor || '#667eea'};
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding-bottom: 0.5rem;
    border-bottom: 2px solid ${({ theme }) => theme.tagBgColor || 'rgba(99, 102, 241, 0.3)'};
  }
`

const Timeline = styled.div`
  position: relative;
  padding-left: 2rem;
  
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: linear-gradient(180deg, ${({ theme }) => theme.linkColor || '#667eea'}, ${({ theme }) => theme.logoGradientColor || '#764ba2'});
    border-radius: 2px;
  }
`

const TimelineItem = styled.div`
  position: relative;
  padding-bottom: 2rem;
  
  &:last-child {
    padding-bottom: 0;
  }
  
  &::before {
    content: '';
    position: absolute;
    left: -2.5rem;
    top: 0.3rem;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${({ theme }) => theme.linkColor || '#667eea'};
    border: 3px solid ${({ theme }) => theme.cardBgColor || '#fff'};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.linkColor || '#667eea'};
  }
  
  .year {
    font-size: 0.9rem;
    font-weight: 600;
    color: ${({ theme }) => theme.linkColor || '#667eea'};
    margin-bottom: 0.3rem;
  }
  
  .title {
    font-size: 1.1rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: ${({ theme }) => theme.color || '#333'};
  }
  
  .description {
    font-size: 0.95rem;
    line-height: 1.6;
    color: ${({ theme }) => theme.color || '#666'};
    opacity: 0.85;
  }
`

const Team = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
`

const TeamMember = styled.div`
  background: ${({ theme }) => theme.cardBgColor || 'rgba(255, 255, 255, 0.9)'};
  border-radius: 1rem;
  padding: 1.5rem;
  text-align: center;
  box-shadow: 0 4px 20px ${({ theme }) => theme.shadowColor || 'rgba(0, 0, 0, 0.1)'};
  border: 1px solid ${({ theme }) => theme.borderColor || 'rgba(255, 255, 255, 0.1)'};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px ${({ theme }) => theme.shadowColor || 'rgba(0, 0, 0, 0.15)'};
  }
  
  .avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: linear-gradient(135deg, ${({ theme }) => theme.linkColor || '#667eea'}, ${({ theme }) => theme.logoGradientColor || '#764ba2'});
    margin: 0 auto 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    color: white;
    font-weight: 600;
  }
  
  .name {
    font-size: 1.1rem;
    font-weight: 600;
    margin-bottom: 0.3rem;
    color: ${({ theme }) => theme.color || '#333'};
  }
  
  .role {
    font-size: 0.9rem;
    color: ${({ theme }) => theme.linkColor || '#667eea'};
    margin-bottom: 0.5rem;
  }
  
  .bio {
    font-size: 0.85rem;
    line-height: 1.5;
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

export default function Company() {
  const milestones = [
    {
      year: '2010',
      title: '项目启动',
      description: 'V2EX 社区正式上线，致力于为开发者提供一个交流分享的平台。'
    },
    {
      year: '2015',
      title: '快速成长',
      description: '社区用户突破 10 万，成为国内最活跃的技术社区之一。'
    },
    {
      year: '2018',
      title: '功能完善',
      description: '推出多项新功能，包括实时聊天、专题讨论、职业招聘等板块。'
    },
    {
      year: '2020',
      title: '全球化发展',
      description: '开始服务全球用户，支持多语言，成为国际化的技术社区。'
    },
    {
      year: '2023',
      title: '持续创新',
      description: '引入 AI 辅助功能，优化用户体验，引领社区发展新方向。'
    }
  ]
  
  const teamMembers = [
    {
      initial: '张',
      name: '张明',
      role: '创始人 & CEO',
      bio: '10年+互联网经验，前BAT高级产品经理'
    },
    {
      initial: '李',
      name: '李华',
      role: '技术总监',
      bio: '全栈开发专家，开源项目活跃贡献者'
    },
    {
      initial: '王',
      name: '王芳',
      role: '产品经理',
      bio: '用户体验专家，专注社区产品设计'
    },
    {
      initial: '陈',
      name: '陈伟',
      role: '运营负责人',
      bio: '社区运营专家，善于营造活跃氛围'
    }
  ]
  
  return (
    <div className="card fade-in-up">
      <Container>
        <PageHeader>
          <h1>公司介绍</h1>
          <p>了解 V2EX 背后的团队与故事</p>
        </PageHeader>
        
        <HeroSection>
          <h2>我们的使命</h2>
          <p>
            我们致力于打造一个开放、包容、充满活力的技术社区，让每一位创意工作者和开发者都能在这里找到灵感、分享知识、结识志同道合的朋友。
            通过连接全球的技术人才，我们希望推动技术创新，促进知识共享，让每个人都能在技术的道路上不断成长。
          </p>
        </HeroSection>
        
        <Section>
          <h2>📅 发展历程</h2>
          <Timeline>
            {milestones.map((item, index) => (
              <TimelineItem key={index}>
                <div className="year">{item.year}</div>
                <div className="title">{item.title}</div>
                <div className="description">{item.description}</div>
              </TimelineItem>
            ))}
          </Timeline>
        </Section>
        
        <Section>
          <h2>👥 核心团队</h2>
          <Team>
            {teamMembers.map((member, index) => (
              <TeamMember key={index}>
                <div className="avatar">{member.initial}</div>
                <div className="name">{member.name}</div>
                <div className="role">{member.role}</div>
                <div className="bio">{member.bio}</div>
              </TeamMember>
            ))}
          </Team>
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
