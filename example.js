// Example usage of OpenRouter SDK
// Based on: https://openrouter.ai/docs/quickstart

import "dotenv/config";
import { OpenRouter } from "@openrouter/sdk";

// Initialize the OpenRouter client
const openrouter = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY, // Make sure to set this in your .env file
});

// Example: Create a chat completion
async function runExample() {
  try {
    const result = await openrouter.chat.send({
      chatGenerationParams: {
        model: "openai/gpt-3.5-turbo",
        messages: [
          { role: "user", content: "What is the meaning of life?" }
        ]
      }
    });

    // La réponse peut être dans result.choices[0].message.content selon la version
    console.log(result.choices?.[0]?.message?.content || JSON.stringify(result, null, 2));
  } catch (error) {
    console.error("Error:", error);
  }
}

// Run the example
runExample();