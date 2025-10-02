import React from "react"
import styled from "@emotion/styled"
import { AiOutlineUser, AiOutlineProject, AiOutlineMail } from "react-icons/ai"

const menuItems = [
  {
    label: "About",
    icon: <AiOutlineUser size={22} />,
    href: "/about"
  },
  {
    label: "Projects",
    icon: <AiOutlineProject size={22} />,
    href: "https://www.notion.so/miamorid/3ad003bd8a864e7f88fd610bac4aa55c?v=32d1a3736e314d8e90df6adfcf0e045b&p=280c26f7ed0580809bbae0f8a016a501&pm=s"
  },
  {
    label: "Contact",
    icon: <AiOutlineMail size={22} />,
    href: "https://miamorid.notion.site/Contacts-280c26f7ed058058b8d5fc0d55cbef2f?pvs=74"
  }
]

const FloatingMenu: React.FC = () => {
  return (
    <MenuWrapper>
      {menuItems.map(item => (
        <MenuItem key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
          {item.icon}
          <span>{item.label}</span>
        </MenuItem>
      ))}
    </MenuWrapper>
  )
}

export default FloatingMenu

const MenuWrapper = styled.div`
  position: fixed;
  left: 50%;
  bottom: 1.5rem;
  transform: translateX(-50%);
  display: flex;
  gap: 1.5rem;
  background: ${({ theme }) => theme.scheme === "dark" ? theme.colors.gray4 : "#fff"};
  border-radius: 999px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.10);
  padding: 0.5rem 2rem;
  z-index: 1000;
  align-items: center;
  @media (min-width: 1024px) {
    display: none;
  }
`

const MenuItem = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${({ theme }) => theme.scheme === "dark" ? theme.colors.gray12 : theme.colors.gray10};
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 999px;
  transition: background 0.2s, color 0.2s;
  &:hover {
    background: ${({ theme }) => theme.scheme === "dark" ? theme.colors.gray5 : theme.colors.gray4};
    color: ${({ theme }) => theme.scheme === "dark" ? theme.colors.gray12 : theme.colors.gray10};
  }
`
