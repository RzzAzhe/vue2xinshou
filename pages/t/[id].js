import Head from 'next/head'
import Link from 'next/link'
import styled from 'styled-components'
import data from '../../data/detail.json'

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

const PostComponent = styled.article`
  .title {
    h1 {
      font-size: 18px;
      font-weight: 600;
      margin: 0 0 8px 0;
    }
    
    padding-bottom: 12px;
    border-bottom: 1px solid ${({ theme }) => theme.borderColor};
    margin-bottom: 16px;
  }

  .content {
    word-break: break-all;
    line-height: 1.6;
  }
`

const Comments = styled.div`
  margin-top: 16px;
  
  .reply_count {
    padding: 8px 0;
    font-size: 13px;
    color: ${({ theme }) => theme.color};
    opacity: 0.7;
    border-bottom: 1px solid ${({ theme }) => theme.borderColor};
    margin-bottom: 12px;
  }
  
  .comment {
    display: flex;
    align-items: flex-start;
    padding: 12px 0;
    
    .avatar {
      border-radius: 4px;
      width: 40px;
      height: 40px;
      object-fit: cover;
      flex-shrink: 0;
    }

    .middle {
      flex: 1;
      margin-left: 12px;
      min-width: 0;

      .ago {
        font-size: 12px;
        margin-left: 8px;
        color: ${({ theme }) => theme.color};
        opacity: 0.6;
      }

      .content {
        margin-top: 8px;
        word-break: break-all;
        line-height: 1.6;
        font-size: 14px;
      }
    }

    .no {
      align-self: flex-start;
      margin-left: 12px;
      color: ${({ theme }) => theme.color};
      opacity: 0.5;
      font-size: 12px;
    }
  }

  .noComments {
    padding: 24px;
    text-align: center;
    color: ${({ theme }) => theme.color};
    opacity: 0.6;
  }

  .comment + .comment {
    border-top: 1px solid ${({ theme }) => theme.borderColor};
  }
`

const Paginate = styled.div`
  text-align: center;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.borderColor};
  
  a {
    padding: 4px 10px;
    border: 1px solid ${({ theme }) => theme.borderColor};
    border-radius: 4px;
    margin: 0 4px;
    font-size: 13px;
    color: ${({ theme }) => theme.linkColor};
  }

  a:hover {
    text-decoration: none;
    border-color: ${({ theme }) => theme.linkColor};
  }

  .active {
    background: ${({ theme }) => theme.navHoverBg};
    border-color: ${({ theme }) => theme.linkColor};
  }
`

function createMarkup(content) {
  return { __html: content || '' }
}

export default function Post(props) {
  const { id, title, content, author, replies, reply_count, pages } = props
  return (
    <>
      <Head>
        <title> {title} - V2EX</title>
      </Head>
      <PostComponent className="card">
        <div className="title">
          <h1>{title}</h1>
          {author && (
            <Link href="/member/[id]" as={`/member/${author}`}>
              <a>{author}</a>
            </Link>
          )}
        </div>
        <div
          className="content"
          dangerouslySetInnerHTML={createMarkup(`${content || ''}`)}
        />
      </PostComponent>
      <Comments className="card">
        <div className="reply_count">{reply_count || '暂无回复'}</div>
        {(replies && replies.length > 0) ? (
          replies.map((r, index) => {
            return (
              <div className="comment" key={r.no || index}>
                <img className="avatar" alt={r.author || 'avatar'} src={getLocalAvatar(index)} />
                <div className="middle">
                  <span>
                    <Link href="/member/[id]" as={`/member/${r.author || ''}`}>
                      <a>{r.author}</a>
                    </Link>
                    {r.ago && <span className="ago">{r.ago}</span>}
                  </span>
                  <div
                    className="content"
                    dangerouslySetInnerHTML={createMarkup(`${r.content || ''}`)}
                  />
                </div>
                {r.no && (
                  <div className="no">
                    <span>{r.no}</span>
                  </div>
                )}
              </div>
            )
          })
        ) : (
          <div className="noComments">暂无评论</div>
        )}
        {pages && pages.length > 0 && (
          <Paginate>
            {pages.map((page) => {
              return (
                <Link
                  href="/t/[id]/[pageNum]"
                  as={`/t/${id}/${page.number}`}
                  key={page.number}
                >
                  <a className={page.isCurrent ? 'active' : ''}>
                    {page.number}
                  </a>
                </Link>
              )
            })}
          </Paginate>
        )}
      </Comments>
    </>
  )
}

export async function getServerSideProps(ctx) {
  const id = ctx.params.id
  const post = data[id] || {}
  return {
    props: { ...post, id: id },
  }
}
