import { Schema, model } from "mongoose"

const urlSchema = new Schema({
    originalUrl: { type: String, required: true },
    shortId: { type: String, required: true, unique: true },
    createdAt: { type: Date, default: Date.now }
})

const urlModel = model("url", urlSchema)
export default urlModel;
