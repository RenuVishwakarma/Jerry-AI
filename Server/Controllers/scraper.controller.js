import User from "../Models/user.model.js"

export const scrapeWebsite = async (req, res) => {
    try {
        const { userId } = req.params
        const { websiteUrl } = req.body

        if (!websiteUrl) {
            return res.status(400).json({ message: "Website URL is required" })
        }

        const user = await User.findById(userId)
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        // Fetch the website HTML
        const response = await fetch(websiteUrl)
        const html = await response.text()

        // Extract title, meta description and visible text
        const title = html.match(/<title[^>]*>(.*?)<\/title>/i)?.[1] || ""
        const metaDesc = html.match(/<meta[^>]*name=["']description["'][^>]*content=["'](.*?)["']/i)?.[1] || ""

        const bodyText = html
            .replace(/<script[\s\S]*?<\/script>/gi, "")
            .replace(/<style[\s\S]*?<\/style>/gi, "")
            .replace(/<[^>]+>/g, " ")
            .replace(/\s+/g, " ")
            .slice(0, 5000)

        // Save to user
        user.websiteUrl = websiteUrl
        user.websiteContent = `Title: title\nDescription:{title}\nDescription:title\nDescription:{metaDesc}\nContent: ${bodyText}`
        await user.save()

        return res.json({ success: true, message: "Website learned successfully" })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ success: false, message: "Scraping failed" })
    }
}
