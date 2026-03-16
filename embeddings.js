const OpenAI = require("openai");
require('dotenv').config()
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function createEmbedding(text) {

  const response = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text
  });
  console.log("embedding length:", response.data[0].embedding.length);
  return response.data[0].embedding;
}

module.exports = createEmbedding;