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
  // Get Asia/Jakarta date/time
  const [dateTime, setDateTime] = React.useState("");
  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const jakartaTime = now.toLocaleString("en-US", { timeZone: "Asia/Jakarta" });
      setDateTime(jakartaTime);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <StyledWrapper className={className}>
      <div style={{ width: "100%", textAlign: "center", position: "fixed", left: 0, bottom: 0, background: "#fff", zIndex: 999, padding: "1rem 0", boxShadow: "0 -2px 8px rgba(0,0,0,0.05)" }}>
        <span style={{ fontWeight: 600, fontSize: "1rem" }}>
          © Appscenture 2024 - 2025
          <span className="heart" style={{ display: "inline-block", marginLeft: 8, verticalAlign: "middle", animation: "beat 1s infinite" }}>❤️</span>
        </span>
        <div style={{ fontSize: "0.875rem", color: "#888", marginTop: 4 }}>{dateTime} (Asia/Jakarta)</div>
      </div>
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
      <style>{`
        @keyframes beat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.3); }
        }
      `}</style>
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
