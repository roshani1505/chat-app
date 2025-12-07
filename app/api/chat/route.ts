import { convertToModelMessages, streamText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";

export const maxDuration = 30;

// Create an OpenAI-compatible client for Ollama
const ollama = createOpenAI({
  apiKey: "ollama",
  baseURL: "http://localhost:11434/v1",
});

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    console.log("Received messages:", messages);
    
    const result = streamText({
      model: ollama("llama2"),
      messages: convertToModelMessages(messages),
    });
    
    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("API Error:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new Response(
      JSON.stringify({ error: errorMessage }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}