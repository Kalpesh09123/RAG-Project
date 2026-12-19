import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { load } from "langchain/load";
import { PineconeStore } from "@langchain/pinecone";
import { embeddings,pineconeIndex,namespace } from "./pinecone.js";

const loader = new PDFLoader("src/data/NovaByte_Employee_Policy_Handbook_2026.pdf");
const docs = await loader.load();
console.log(docs)

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize:500,
    chunkOverlap:100    
});

const chunks = await splitter.splitDocuments(docs);
console.log("chunks created", chunks);

await PineconeStore.fromDocuments(chunks, embeddings,{
    pineconeIndex,namespace
})

console.log("done y3s")