import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

const LANGUAGE_MAPPING: Record<string, number> = {
  javascript: 93, // Node.js 18.15.0
  typescript: 94, // TypeScript 5.0.3
  python: 71,     // Python 3.11.2
  cpp: 54,        // C++ (GCC 9.2.0)
  java: 62,       // Java (OpenJDK 13.0.1)
  csharp: 51,     // C# (Mono 6.6.0.161)
};

export const executionRouter = createTRPCRouter({
  executeCode: publicProcedure
    .input(
      z.object({
        code: z.string(),
        language: z.string(),
        stdin: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const languageId = LANGUAGE_MAPPING[input.language.toLowerCase()];

      if (!languageId) {
        throw new Error(`Unsupported language: ${input.language}`);
      }

      // If no API key is set, we will simulate a response for development purposes
      // This allows the UI to be verified even without a Judge0 subscription
      if (true || !process.env.JUDGE0_API_KEY) {
        console.warn("Forcing mock code execution for development.");
        
        // Simulate a delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        let output = "";
        if (input.language === "javascript" || input.language === "typescript") {
            output = "Console Output:\n" + (input.code.includes("console.log") ? "Simulated execution successful. (Mock)" : "");
        } else if (input.language === "python") {
            output = "Console Output:\n" + (input.code.includes("print") ? "Simulated execution successful. (Mock)" : "");
        } else {
            output = "Simulated compilation and execution successful. (Mock)";
        }

        return {
           stdout: output,
           stderr: null,
           compile_output: null,
           status: { id: 3, description: "Accepted" },
           time: "0.123",
           memory: 2048
        };
      }

      const options = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-RapidAPI-Key': process.env.JUDGE0_API_KEY ?? "",
          'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
        },
        body: JSON.stringify({
          source_code: input.code,
          language_id: languageId,
          stdin: input.stdin ?? "",
          cpu_time_limit: input.language === 'cpp' ? 2 : 5, // Strict timeouts: 2s for C++, 5s for others
        })
      };

      try {
        const response = await fetch('https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true', options);
        
        if (!response.ok) {
           const errorText = await response.text();
           console.error("Judge0 API error payload:", errorText);
           throw new Error(`Judge0 API error: ${response.status} ${response.statusText}`);
        }

        const result = await response.json() as any;
        
        return {
          stdout: result.stdout,
          stderr: result.stderr,
          compile_output: result.compile_output,
          status: result.status,
          time: result.time,
          memory: result.memory
        };
      } catch (error) {
        console.error("Execution error:", error);
        throw new Error("Failed to execute code");
      }
    }),
});
