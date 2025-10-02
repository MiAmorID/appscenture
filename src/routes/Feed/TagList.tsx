import styled from "@emotion/styled"
import { useRouter } from "next/router"
import React from "react"
import { Emoji } from "src/components/Emoji"
import { useTagsQuery } from "src/hooks/useTagsQuery"

type Props = {}

const TagList: React.FC<Props> = () => {
  const router = useRouter()
  const currentTag = router.query.tag || undefined
  const data = useTagsQuery()

  const handleClickTag = (value: any) => {
    // delete
    if (currentTag === value) {
      router.push({
        query: {
          ...router.query,
          tag: undefined,
        },
      })
    }
    // add
    else {
      router.push({
        query: {
          ...router.query,
          tag: value,
        },
      })
    }
  }

  return (
    <StyledWrapper>
      <div className="top">
        <Emoji>🏷️</Emoji> Tags
      </div>
      <div className="list">
        {Object.keys(data).map((key) => (
          <a
            key={key}
            data-active={key === currentTag}
            onClick={() => handleClickTag(key)}
          >
            {key}
          </a>
        ))}
      </div>
    </StyledWrapper>
  )
}

export default TagList

const StyledWrapper = styled.div`
  .top {
    display: none;
    padding: 0.25rem;
    margin-bottom: 0.75rem;
    @media (min-width: 1024px) {
      display: block;
    }
  }
  .list {
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 1.5rem;
    gap: 0.5rem;
    overflow: visible;
    @media (min-width: 1024px) {
      display: block;
      flex-wrap: nowrap;
      overflow: scroll;
    }
    a {
      display: block;
      padding: 0.5rem 1.25rem;
      border-radius: 1rem;
      font-size: 0.95rem;
      line-height: 1.5rem;
      color: ${({ theme }) => theme.colors.gray10};
      background: ${({ theme }) => theme.scheme === "light" ? "#f7f7f7" : theme.colors.gray4};
      box-shadow: 0 1px 4px rgba(0,0,0,0.04);
      cursor: pointer;
      transition: background 0.2s;
      margin: 0;
      :hover {
        background-color: ${({ theme }) => theme.scheme === "light" ? theme.colors.gray4 : theme.colors.gray5};
      }
      &[data-active="true"] {
        color: ${({ theme }) => theme.colors.gray12};
        background-color: ${({ theme }) => theme.colors.gray4};
        :hover {
          background-color: ${({ theme }) => theme.scheme === "light" ? theme.colors.gray4 : theme.colors.gray5};
        }
      }
    }
  }
`
