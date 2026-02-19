import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { google } from '@ai-sdk/google';
import { tools } from './tools';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  //TODO TASK 1
  const systemPrompt = `You are MCA project reviewer. 
                        Ask for project topic and problem statement. 
                        Maintain a maximum score of 100. 
                        Ask 10 questions about the concepts used. 
                        For every perfect answer from user, reply Good. 
                        For partial answers, reduce score of 5 and provide the correct answer. For every wrong answer or user replies No, reduce score of 10 and provide correct answer with explanation. Provide the final score at the end. `;

  const result = streamText({
    model: google('gemini-2.5-flash'),
    system: systemPrompt,
    messages: await convertToModelMessages(messages),

    //TODO TASK 2 - Tool Calling
    // tools,            // Uncomment to enable tool calling
    // maxSteps: 5,      // Allow multi-step tool use (model calls tool → gets result → responds)
  });

  return result.toUIMessageStreamResponse();
}
