import Link from 'next/link'
import styled from 'styled-components'
import posts from '../data/list.json'
import { useState } from 'react'

const Tabs = styled.div`
  padding: 0.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
  background: ${({ theme }) => theme.tagBgColor || 'rgba(99, 102, 241, 0.05)'};
  border-radius: 0.75rem;
  
  a {
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    font-weight: 500;
    font-size: 0.9rem;
    transition: all 0.2s ease;
    position: relative;
    overflow: hidden;
  }
  
  a:link,
  a:visited {
    text-decoration: none;
    color: ${({ theme }) => theme.linkColor || '#667eea'};
  }

  a:hover {
    background: ${({ theme }) => theme.navHoverBg || 'rgba(102, 126, 234, 0.15)'};
    transform: translateY(-1px);
    box-shadow: 0 2px 8px ${({ theme }) => theme.shadowColor || 'rgba(0, 0, 0, 0.1)'};
  }

  .active {
    background: ${({ theme }) => theme.tabActiveBgColor || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
    color: white !important;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    
    &:visited {
      color: white;
    }
    
    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 16px rgba(102, 126, 234, 0.4);
    }
  }
`

const Item = styled.div`
  margin: 0;
  padding: 1rem;
  border-radius: 0.75rem;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &:hover {
    background: ${({ theme }) => theme.tagBgColor || 'rgba(99, 102, 241, 0.05)'};
    transform: translateX(4px);
  }
  
  &::before {
    display: block;
    content: '';
    background: ${({ theme }) => theme.borderColor || 'rgba(255, 255, 255, 0.1)'};
    height: 1px;
    margin: 0 -1rem 1rem -1rem;
    background: linear-gradient(90deg, transparent, ${({ theme }) => theme.borderColor || 'rgba(255, 255, 255, 0.2)'}, transparent);
  }
  
  &:first-child::before {
    display: none;
  }
  
  .item {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  img {
    border-radius: 0.5rem;
    align-self: flex-start;
    width: 48px;
    height: 48px;
    object-fit: cover;
    transition: all 0.3s ease;
    box-shadow: 0 2px 8px ${({ theme }) => theme.shadowColor || 'rgba(0, 0, 0, 0.15)'};
    
    &:hover {
      transform: scale(1.1);
      box-shadow: 0 4px 12px ${({ theme }) => theme.shadowColor || 'rgba(0, 0, 0, 0.2)'};
    }
  }

  .info {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    
    .title {
      font-size: 1.05rem;
      font-weight: 600;
      line-height: 1.4;
      transition: all 0.2s ease;
      
      &:hover {
        color: ${({ theme }) => theme.linkHoverColor || '#5a67d8'};
      }
    }

    .meta {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      flex-wrap: wrap;
    }

    .tag {
      font-size: 0.8rem;
      background: ${({ theme }) => theme.tagBgColor || 'rgba(99, 102, 241, 0.15)'};
      padding: 0.3rem 0.75rem;
      border-radius: 0.4rem;
      font-weight: 500;
      transition: all 0.2s ease;
      
      &:hover {
        background: ${({ theme }) => theme.navHoverBg || 'rgba(102, 126, 234, 0.25)'};
      }
      
      a {
        color: ${({ theme }) => theme.linkColor || '#667eea'};
      }
    }

    .author {
      font-size: 0.85rem;
      color: ${({ theme }) => theme.color || '#444'};
      
      a {
        font-weight: 600;
        color: ${({ theme }) => theme.linkColor || '#667eea'};
        text-decoration: none;
        word-break: break-word;
        transition: all 0.2s ease;
        
        &:hover {
          color: ${({ theme }) => theme.linkHoverColor || '#5a67d8'};
        }
      }
    }
  }

  .comment_count {
    margin-left: auto;
    
    a {
      border-radius: 0.75rem;
      background: ${({ theme }) => theme.countBgColor || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
      padding: 0.35rem 0.85rem;
      color: white;
      font-weight: 600;
      font-size: 0.85rem;
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 2.5rem;
      transition: all 0.2s ease;
      box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
      }
    }

    a:visited {
      background: ${({ theme }) => theme.countBgColor || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
      color: white;
    }
  }
`

const TabsBar = ({ current }) => {
  const tabs = [
    { name: '技术', id: 'tech' },
    { name: '创意', id: 'creative' },
    { name: '好玩', id: 'play' },
    { name: 'Apple', id: 'apple' },
    { name: '酷工作', id: 'jobs' },
    { name: '交易', id: 'deals' },
    { name: '城市', id: 'city' },
    { name: '问与答', id: 'qna' },
    { name: '最热', id: 'hot' },
    { name: '全部', id: 'all' },
    { name: 'R2', id: 'r2' },
  ]

  return (
    <Tabs>
      {tabs.map((t, index) => (
        <Link key={t.id} href="/n/[id]" as={`/n/${t.id}`}>
          <a 
            className={current === t.id ? 'active' : ''}
            style={{ 
              animationDelay: `${index * 0.03}s`,
              animation: 'fadeInUp 0.5s ease-out both'
            }}
          >
            {t.name}
          </a>
        </Link>
      ))}
    </Tabs>
  )
}

export default function Home({ posts, current }) {
  return (
    <div className="card fade-in-up">
      <TabsBar current={current} />
      {posts.map((p, index) => (
        <Item 
          key={p.title_id}
          style={{ 
            animationDelay: `${index * 0.05}s`,
            animation: 'fadeInUp 0.5s ease-out both'
          }}
        >
          <div className="item">
            <img alt={p.author} src={p.avatar_url} />
            <div className="info">
              <Link href="/t/[id]" as={`/t/${p.id}`}>
                <a className="title">{p.title}</a>
              </Link>
              <div className="meta">
                <span className="tag">
                  <Link href="/go/[id]" as={p.node_id}>
                    <a>{p.node_name}</a>
                  </Link>
                </span>
                <span className="author">
                  <Link href="/member/[id]" as={`/member/${p.author}`}>
                    <a>{p.author}</a>
                  </Link>
                </span>
              </div>
            </div>
            <div className="comment_count">
              <Link href="/t/[id]" as={`/t/${p.title_id}`}>
                <a>{p.comment_count}</a>
              </Link>
            </div>
          </div>
        </Item>
      ))}
    </div>
  )
}

export async function getServerSideProps() {
  return { props: { posts: posts['all'] } }
}
