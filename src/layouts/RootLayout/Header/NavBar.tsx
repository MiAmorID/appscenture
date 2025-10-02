import styled from "@emotion/styled"
import Link from "next/link"
import { AiOutlineUser, AiOutlineProject, AiOutlineMail } from "react-icons/ai"

const NavBar: React.FC = () => {
  const links = [
  { id: 1, name: "About", to: "/about", icon: <AiOutlineUser size={18} /> },
  { id: 2, name: "Projects", to: "/projects", icon: <AiOutlineProject size={18} /> },
  { id: 3, name: "Contact", to: "/contact", icon: <AiOutlineMail size={18} /> }
  ]
  return (
    <StyledWrapper className="">
      <ul>
        {links.map((link) => (
          <li key={link.id} className={link.id === 1 ? "" : "desktop-only"}>
            <Link href={link.to} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              {link.icon}
              <span>{link.name}</span>
            </Link>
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
