import dotenv from "dotenv"
dotenv.config()
import { Pinecone } from '@pinecone-database/pinecone';
import { PineconeEmbeddings, PineconeStore } from "@langchain/pinecone";

export const embeddings = new PineconeEmbeddings({
  model : "multilingual-e5-large",
})

const pc = new Pinecone({apiKey: process.env.PINECONE_API_KEY}); // reads PINECONE_API_KEY
export const pineconeIndex = pc.Index("genai");

export const namespace = "novabyte-policy";

export const getvectorStore = () => {
  return PineconeStore.fromExistingIndex(embeddings, {pineconeIndex, namespace});
}