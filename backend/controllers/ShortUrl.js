import { nanoid } from "nanoid";
import urlModel from "../models/url.js";

export async function generateShortUrl(req, res) {
  try {
    const { originalUrl } = req.body;
    if (!originalUrl) {
      return res.status(400).send("Long URL is required")
    }

    const shortId = nanoid(10)
    const newData = new urlModel({ originalUrl, shortId })
    await newData.save()

    const baseUrl = process.env.NODE_ENV === "production" ? process.env.BASE_URL : `${req.protocol}://${req.get("host")}`

    res.status(200).send({
      shortUrl: `${baseUrl}/${shortId}`
    })
  } catch (err) {
    console.error(err)
    res.status(500).send("Error generating short URL")
  }
}


export async function redirectToUrl(req, res) {
    const {shortId} = req.params;
    try {
        if (!shortId) {
            return res.status(400).send("short URL is required")
        }

        const url = await urlModel.findOne({shortId: shortId})

        if (url) {
            return res.redirect(url.originalUrl)
        } else {
            return res.status(404).send({message: "No URL Found"})
        }
    } catch (err) {
        console.error(err)
    }
}