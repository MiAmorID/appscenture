import { CONFIG } from "site.config"
import React from "react"
import styled from "@emotion/styled"

const d = new Date()
const y = d.getFullYear()
const from = +CONFIG.since

type Props = {
  className?: string
}

const Footer: React.FC<Props> = ({ className }) => {
  // Only show ServiceCard and ContactCard on mobile
  const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;
  return (
    <StyledWrapper className={className}>
      <a
        href={`https://github.com/${CONFIG.profile.github}`}
        target="_blank"
        rel="noreferrer"
      >
        © {CONFIG.profile.name} {from === y || !from ? y : `${from} - ${y}`}
      </a>
      {isMobile && (
        <>
          <div style={{ marginTop: "1.5rem" }}>
            {/* Service Inquiry Form */}
            {require("./ServiceCard").default()}
          </div>
          <div style={{ marginTop: "1.5rem" }}>
            {/* Contact Section */}
            {require("./ContactCard").default()}
          </div>
        </>
      )}
    </StyledWrapper>
  )
}

export default Footer

const StyledWrapper = styled.div`
  a {
    margin-top: 0.75rem;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: ${({ theme }) => theme.colors.gray10};
  }
`
