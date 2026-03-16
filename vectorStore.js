const { ChromaClient } = require("chromadb");

const client = new ChromaClient({
  path: "http://localhost:8000"
});

async function storeVector(id, embedding, text) {

  const collection = await client.getOrCreateCollection({
    name: "documents",
    embeddingFunction: null // IMPORTANT
  });

  await collection.add({
    ids: [id],
    embeddings: [embedding],
    documents: [text]
  });

}

module.exports = storeVector;