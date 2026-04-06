export default {
  async fetch(request, env) {

    // ✅ CORS
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type"
        }
      });
    }

    const url = new URL(request.url);

    if (url.pathname === "/ask") {

      const question = url.searchParams.get("q");

      // 🧠 MEMORY (simple in-memory chat history)
      // Note: resets when server restarts (fine for demo)
      if (!globalThis.chatHistory) {
        globalThis.chatHistory = [];
      }

      // Add user message
      globalThis.chatHistory.push({
        role: "user",
        content: question
      });

      // Limit memory (last 6 messages)
      const recentMessages = globalThis.chatHistory.slice(-6);

      const aiResponse = await env.AI.run(
        "@cf/meta/llama-3-8b-instruct",
        {
          messages: recentMessages
        }
      );

      const answer = aiResponse.response;

      // Add AI response to memory
      globalThis.chatHistory.push({
        role: "assistant",
        content: answer
      });

      return new Response(JSON.stringify({ response: answer }), {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type"
        },
      });
    }

    return new Response("AI Worker Running 🚀", {
      headers: {
        "Access-Control-Allow-Origin": "*"
      }
    });
  },
};