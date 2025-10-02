import MetaConfig from "src/components/MetaConfig"
import { CONFIG } from "../../site.config"

const ProjectsPage = () => {
  const meta = {
    title: "Projects - " + CONFIG.blog.title,
    description: "Explore our projects at " + CONFIG.blog.title,
    type: "website",
    url: CONFIG.link + "/projects",
  }
  return (
    <>
      <MetaConfig {...meta} />
      <main style={{ maxWidth: 800, margin: "2rem auto", padding: "1rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1rem" }}>Projects</h1>
        <p>Here you can showcase your projects. Update this page with your Notion or custom content.</p>
      </main>
    </>
  )
}

export default ProjectsPage
