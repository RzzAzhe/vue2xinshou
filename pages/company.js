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

const HeroSection = styled.div`
  padding: 24px;
  margin-bottom: 32px;
  background: ${({ theme }) => theme.tagBgColor};
  border-radius: 4px;
  
  h2 {
    font-size: 18px;
    margin-bottom: 12px;
    color: ${({ theme }) => theme.linkColor};
    margin-top: 0;
  }
  
  p {
    font-size: 14px;
    line-height: 1.8;
    color: ${({ theme }) => theme.color};
    margin: 0;
  }
`

const Section = styled.div`
  margin-bottom: 32px;
  
  h2 {
    font-size: 18px;
    margin-bottom: 16px;
    color: ${({ theme }) => theme.linkColor};
    padding-bottom: 8px;
    border-bottom: 1px solid ${({ theme }) => theme.borderColor};
  }
`

const Timeline = styled.div`
  padding-left: 24px;
  border-left: 2px solid ${({ theme }) => theme.borderColor};
`

const TimelineItem = styled.div`
  position: relative;
  padding-bottom: 24px;
  
  &:last-child {
    padding-bottom: 0;
  }
  
  &::before {
    content: '';
    position: absolute;
    left: -28px;
    top: 4px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ theme }) => theme.linkColor};
    border: 2px solid ${({ theme }) => theme.cardBgColor};
  }
  
  .year {
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.linkColor};
    margin-bottom: 4px;
  }
  
  .title {
    font-size: 15px;
    font-weight: 600;
    margin-bottom: 4px;
    color: ${({ theme }) => theme.color};
  }
  
  .description {
    font-size: 13px;
    line-height: 1.6;
    color: ${({ theme }) => theme.color};
    opacity: 0.8;
  }
`

const Team = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
`

const TeamMember = styled.div`
  padding: 16px;
  text-align: center;
  border: 1px solid ${({ theme }) => theme.borderColor};
  border-radius: 4px;
  
  .avatar {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: ${({ theme }) => theme.countBgColor};
    margin: 0 auto 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    color: white;
    font-weight: 600;
  }
  
  .name {
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 4px;
    color: ${({ theme }) => theme.color};
  }
  
  .role {
    font-size: 12px;
    color: ${({ theme }) => theme.linkColor};
    margin-bottom: 4px;
  }
  
  .bio {
    font-size: 12px;
    line-height: 1.5;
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
    <div className="card">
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
          <h2>发展历程</h2>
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
          <h2>核心团队</h2>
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
