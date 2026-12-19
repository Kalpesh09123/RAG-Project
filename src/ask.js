import getLlmResponse from "./llm.js";
import { getvectorStore } from "./pinecone.js";

const question = "how many unused leaves can a employee carry forward";

const vectorStore = await getvectorStore();

const result = await vectorStore.similaritySearch(question, 3);

const context = result.map((docs) => docs.pageContent).join("\n");

const prompt = `Answer the questions from only this context if the answer is not in the context just say "i dont know" 
context :
${context}

question: ${question}

`;

const response = await getLlmResponse(prompt);
console.log(response);
