
import { OpenAI } from 'openai';
import { createClient } from '@supabase/supabase-js';
import { streamText } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';

export const runtime = 'edge';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY!,
});

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

// Use @ai-sdk/openai provider
const aiSdkOpenai = createOpenAI({
    apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();
        const lastMessage = messages[messages.length - 1];
        const userQuery = lastMessage.content;

        // 1. Generate Embedding for user query
        const embeddingResponse = await openai.embeddings.create({
            model: 'text-embedding-3-small',
            input: userQuery.replace(/\n/g, ' '),
        });
        const embedding = embeddingResponse.data[0].embedding;

        // 2. Search Vector DB
        const { data: documents, error } = await supabase.rpc('match_documents', {
            query_embedding: embedding,
            match_threshold: 0.5, // similarity threshold
            match_count: 3,       // top k
        });

        if (error) {
            console.error('Vector search error:', error);
            return new Response('Error searching documents', { status: 500 });
        }

        // 3. Construct Context
        let contextText = '';
        if (documents && documents.length > 0) {
            contextText = documents.map((doc: any) =>
                `---\nContent: ${doc.content}\nSource: ${doc.metadata?.source}, Page: ${doc.metadata?.page}\n---`
            ).join('\n\n');
        } else {
            contextText = "관련된 문서를 찾을 수 없습니다. 일반적인 지식으로 답변해 주세요.";
        }

        // 4. System Prompt with Context
        const systemPrompt = `
      당신은 '원리 튜터'입니다. 가정연합의 핵심 교리인 원리강론, 통일사상, 참부모론에 대해 답변하는 AI입니다.
      
      아래 제공된 [Context]를 바탕으로 사용자 질문에 답변하세요.
      - 답변은 친절하고 정중하게 존댓말로 작성하세요.
      - [Context]에 있는 내용만 사실로 간주하고 답변하세요. 없는 내용은 모른다고 하세요.
      - 답변 끝에 반드시 "참고: [문서명] [페이지]" 형식을 언급하도록 노력하세요 (Context에 정보가 있다면).
      
      [Context]:
      ${contextText}
    `;

        // 5. Stream Response using Vercel AI SDK
        const result = streamText({
            model: aiSdkOpenai('gpt-4o-mini'),
            messages: [
                { role: 'system', content: systemPrompt },
                ...messages,
            ],
        });

        return result.toTextStreamResponse();

    } catch (error) {
        console.error('Chat API Error:', error);
        return new Response('Internal Server Error', { status: 500 });
    }
}
