import { NextApiRequest, NextApiResponse } from "next"
import { getPosts } from "../../apis"

// POST /api/revalidate-webhook
// Body: { paths?: string[], path?: string, all?: boolean }
// Header or query: secret (or x-revalidate-secret header)
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST")
    return res.status(405).end("Method Not Allowed")
  }

  const secret = (req.query.secret as string) || req.headers["x-revalidate-secret"] || req.body?.secret

  if (secret !== process.env.TOKEN_FOR_REVALIDATE) {
    return res.status(401).json({ message: "Invalid token" })
  }

  try {
    const { paths, path, all } = req.body || {}

    if (Array.isArray(paths) && paths.length > 0) {
      await Promise.all(paths.map((p: string) => res.revalidate(p)))
      return res.json({ revalidated: true, paths })
    }

    if (typeof path === "string") {
      await res.revalidate(path)
      return res.json({ revalidated: true, path })
    }

    if (all) {
      const posts = await getPosts()
      const revalidateRequests = posts.map((row: any) => res.revalidate(`/${row.slug}`))
      await Promise.all(revalidateRequests)
      return res.json({ revalidated: true, all: true })
    }

    // default: if nothing specified, revalidate index and all posts
    await res.revalidate("/")
    const posts = await getPosts()
    await Promise.all(posts.map((row: any) => res.revalidate(`/${row.slug}`)))
    return res.json({ revalidated: true })
  } catch (err) {
    console.error("Revalidate webhook error", err)
    return res.status(500).json({ message: "Error revalidating" })
  }
}
