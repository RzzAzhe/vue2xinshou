import Link from 'next/link'
import styled from 'styled-components'
import posts from '../data/list.json'

const localAvatars = [
  '/images/Screenshot1.png',
  '/images/Screenshot2.png',
  '/images/Screenshot3.png',
  '/images/Screenshot4.png',
  '/images/Screenshot5.png',
  '/images/Screenshot6.png',
]

function getLocalAvatar(index) {
  return localAvatars[index % localAvatars.length]
}

const Tabs = styled.div`
  padding: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
  border-bottom: 1px solid ${({ theme }) => theme.borderColor};
  
  a {
    padding: 6px 12px;
    border-radius: 4px;
    font-size: 13px;
    color: ${({ theme }) => theme.color};
  }

  a:hover {
    background: ${({ theme }) => theme.navHoverBg};
    color: ${({ theme }) => theme.linkColor};
    text-decoration: none;
  }

  .active {
    background: ${({ theme }) => theme.tabActiveBgColor};
    color: white !important;
  }
  
  .active:hover {
    color: white !important;
  }
`

const Item = styled.div`
  padding: 12px;
  
  & + & {
    border-top: 1px solid ${({ theme }) => theme.borderColor};
  }
  
  .item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }

  img {
    border-radius: 4px;
    width: 40px;
    height: 40px;
    object-fit: cover;
    flex-shrink: 0;
  }

  .info {
    flex: 1;
    min-width: 0;
    
    .title {
      font-size: 14px;
      line-height: 1.4;
      margin-bottom: 4px;
    }

    .meta {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
      font-size: 12px;
      color: ${({ theme }) => theme.color};
      opacity: 0.7;
    }

    .tag {
      background: ${({ theme }) => theme.tagBgColor};
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 12px;
    }
  }

  .comment_count {
    margin-left: auto;
    flex-shrink: 0;
    
    a {
      border-radius: 12px;
      background: ${({ theme }) => theme.countBgColor};
      padding: 2px 10px;
      color: white;
      font-size: 12px;
      font-weight: 500;
      min-width: 24px;
      text-align: center;
      display: inline-block;
    }
    
    a:hover {
      text-decoration: none;
      opacity: 0.9;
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
      {tabs.map((t) => (
        <Link key={t.id} href="/n/[id]" as={`/n/${t.id}`}>
          <a className={current === t.id ? 'active' : ''}>
            {t.name}
          </a>
        </Link>
      ))}
    </Tabs>
  )
}

export default function Home({ posts: postList, current }) {
  return (
    <div className="card">
      <TabsBar current={current} />
      {postList && postList.map((p, index) => (
        <Item key={p.title_id || p.id || index}>
          <div className="item">
            <img alt={p.author || 'avatar'} src={getLocalAvatar(index)} />
            <div className="info">
              <Link href="/t/[id]" as={`/t/${p.id}`}>
                <a className="title">{p.title}</a>
              </Link>
              <div className="meta">
                {p.node_name && (
                  <span className="tag">
                    <Link href="/go/[id]" as={p.node_id}>
                      <a>{p.node_name}</a>
                    </Link>
                  </span>
                )}
                {p.author && (
                  <span className="author">
                    <Link href="/member/[id]" as={`/member/${p.author}`}>
                      <a>{p.author}</a>
                    </Link>
                  </span>
                )}
              </div>
            </div>
            {p.comment_count !== undefined && (
              <div className="comment_count">
                <Link href="/t/[id]" as={`/t/${p.title_id || p.id}`}>
                  <a>{p.comment_count}</a>
                </Link>
              </div>
            )}
          </div>
        </Item>
      ))}
    </div>
  )
}

export async function getServerSideProps() {
  return { props: { posts: posts['all'] || [] } }
}
