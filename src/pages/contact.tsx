import MetaConfig from "src/components/MetaConfig"
import { CONFIG } from "../../site.config"

const ContactPage = () => {
  const meta = {
    title: "Contact - " + CONFIG.blog.title,
    description: "Contact " + CONFIG.blog.title + " for inquiries and support.",
    type: "website",
    url: CONFIG.link + "/contact",
  }
  return (
    <>
      <MetaConfig {...meta} />
      <main style={{ maxWidth: 800, margin: "2rem auto", padding: "1rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1rem" }}>Contact</h1>
        <p>Get in touch with us! Update this page with your Notion or custom contact details.</p>
      </main>
    </>
  )
}

export default ContactPage
