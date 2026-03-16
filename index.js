const express = require('express');
const loadPDF = require("./pdfLoader");
const createEmbedding = require("./embeddings");
const storeVector = require("./vectorStore");
const multer = require("multer")
require('dotenv').config()

const app = express()

const upload = multer({ dest: "uploads/" });

app.post("/upload", upload.single("pdf"), async (req, res) => {
    console.log(req?.file?.path)

     if (!req.file) {
        return res.status(400).json({
            error: "No file uploaded"
        });
    }
    
    const filePath = req.file.path;
   console.log("Uploaded file:", filePath);
    // 1️⃣ Extract text from PDF
    const text = await loadPDF(filePath);

    // 2️⃣ Split text into chunks (ADD IT HERE)
    const chunks = text
      .match(/(.|[\r\n]){1,500}/g)
      ?.filter(chunk => chunk.trim().length > 0) || [];

    // 3️⃣ Create embeddings
    for (let i = 0; i < chunks.length; i++) {

        const embedding = await createEmbedding(chunks[i]);

        await storeVector(`doc-${i}`, embedding, chunks[i]);

    }

    res.json({ message: "PDF processed successfully" });

});

app.listen(process.env.PORT, ()=> {
    console.log(`server is running on ${process.env.PORT}`)
})