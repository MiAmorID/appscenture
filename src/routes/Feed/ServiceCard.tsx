import { CONFIG } from "site.config"
import React from "react"
import { AiFillCodeSandboxCircle } from "react-icons/ai"
import styled from "@emotion/styled"
import { Emoji } from "src/components/Emoji"

const ServiceCard: React.FC = () => {
  // WhatsApp inquiry form
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [inquiry, setInquiry] = React.useState("");
  const phone = "081285171313";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Name: ${name}%0AEmail: ${email}%0AInquiry: ${inquiry}`;
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
  };

  return (
    <>
      <StyledTitle>
        <span style={{
          fontSize: "1.5rem",
          fontWeight: 700,
          letterSpacing: "0.02em",
          textTransform: "uppercase",
          color: "#222",
          marginBottom: "0.5rem",
          display: "block"
        }}>services</span>
        <Emoji>🌟</Emoji> Service Inquiry
      </StyledTitle>
      <StyledWrapper>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.5rem", maxWidth: 400 }}>
          <input
            type="text"
            placeholder="Name: (Full Name)"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            style={{ padding: "0.5rem" }}
          />
          <input
            type="email"
            placeholder="Email: (Email Address)"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{ padding: "0.5rem" }}
          />
          <input
            type="text"
            placeholder="Inquiry: (IT Services, Cloud, ERP)"
            value={inquiry}
            onChange={e => setInquiry(e.target.value)}
            required
            style={{ padding: "0.5rem" }}
          />
          <button
            type="submit"
            style={{
              padding: "0.75rem 2rem",
              background: "#25D366",
              color: "white",
              border: "none",
              borderRadius: "999px",
              fontWeight: 600,
              fontSize: "1rem",
              textAlign: "center",
              display: "block",
              margin: "0.5rem auto 0 auto",
              boxShadow: "0 2px 8px rgba(37,211,102,0.15)",
              cursor: "pointer"
            }}
          >
            Submit
          </button>
        </form>
      </StyledWrapper>
    </>
  )
}

export default ServiceCard

const StyledTitle = styled.div`
  padding: 0.25rem;
  margin-bottom: 0.75rem;
`

const StyledWrapper = styled.div`
  display: flex;
  padding: 0.25rem;
  margin-bottom: 2.25rem;
  flex-direction: column;
  border-radius: 1rem;
  background-color: ${({ theme }) =>
    theme.scheme === "light" ? "white" : theme.colors.gray4};
  > a {
    display: flex;
    padding: 0.75rem;
    gap: 0.75rem;
    align-items: center;
    border-radius: 1rem;
    color: ${({ theme }) => theme.colors.gray11};
    cursor: pointer;

    :hover {
      color: ${({ theme }) => theme.colors.gray12};
      background-color: ${({ theme }) => theme.colors.gray5};
    }
    .icon {
      font-size: 1.5rem;
      line-height: 2rem;
    }
    .name {
      font-size: 0.875rem;
      line-height: 1.25rem;
    }
  }
`
