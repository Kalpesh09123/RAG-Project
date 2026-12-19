import llm from "./src/llm.js";

let prompt = "what is gen ai";

let response = await llm(prompt);
console.log(response);