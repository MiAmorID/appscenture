import styled from "@emotion/styled"
import Link from "next/link"
import { AiOutlineProject, AiOutlineMail } from "react-icons/ai"

const NavBar: React.FC = () => {
  const links = [
    { id: 1, name: "About", to: "/about" },
    { id: 2, name: "Projects", to: "https://www.notion.so/miamorid/3ad003bd8a864e7f88fd610bac4aa55c?v=32d1a3736e314d8e90df6adfcf0e045b&p=280c26f7ed0580809bbae0f8a016a501&pm=s", icon: <AiOutlineProject size={18} /> },
    { id: 3, name: "Contact", to: "https://miamorid.notion.site/Contacts-280c26f7ed058058b8d5fc0d55cbef2f?pvs=74", icon: <AiOutlineMail size={18} /> }
  ]
  return (
    <StyledWrapper className="">
      <ul>
        {links.map((link) => (
          <li key={link.id} className={link.id === 1 ? "" : "desktop-only"}>
            {link.to.startsWith("http") ? (
              <a href={link.to} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 4 }}>
                {link.icon}
                <span>{link.name}</span>
              </a>
            ) : (
              <Link href={link.to}>{link.name}</Link>
            )}
          </li>
        ))}
      </ul>
    </StyledWrapper>
  )
}

export default NavBar

const StyledWrapper = styled.div`
  flex-shrink: 0;
  ul {
    display: flex;
    flex-direction: row;
    li {
      display: block;
      margin-left: 1rem;
      color: ${({ theme }) => theme.colors.gray11};
    }
    .desktop-only {
      @media (max-width: 1023px) {
        display: none;
      }
    }
  }
`
