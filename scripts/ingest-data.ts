
import { createClient } from '@supabase/supabase-js';
import fs from 'fs/promises';
import path from 'path';
import 'dotenv/config'; // Loads .env from local directory
import { OpenAI } from 'openai';
import pdf from 'pdf-parse';
import mammoth from 'mammoth';

// Load env vars (adjust path if needed to point to .env.local)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const openaiApiKey = process.env.OPENAI_API_KEY!;

if (!supabaseUrl || !supabaseKey || !openaiApiKey) {
    console.error('Missing environment variables. Check .env.local or .env');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);
const openai = new OpenAI({ apiKey: openaiApiKey });

async function getEmbedding(text: string) {
    const response = await openai.embeddings.create({
        model: 'text-embedding-3-small',
        input: text.replace(/\n/g, ' '),
    });
    return response.data[0].embedding;
}

async function extractText(filePath: string): Promise<string> {
    const ext = path.extname(filePath).toLowerCase();
    const buffer = await fs.readFile(filePath);

    if (ext === '.pdf') {
        const data = await pdf(buffer);
        return data.text;
    } else if (ext === '.docx') {
        const result = await mammoth.extractRawText({ buffer });
        return result.value;
    } else if (ext === '.md' || ext === '.txt') {
        return buffer.toString('utf-8');
    }
    return '';
}

// Simple text splitter
function splitText(text: string, chunkSize = 1000, overlap = 200) {
    const chunks: string[] = [];
    let index = 0;

    while (index < text.length) {
        const end = Math.min(index + chunkSize, text.length);
        chunks.push(text.slice(index, end));
        index += (chunkSize - overlap);
    }
    return chunks;
}

async function ingestDocuments() {
    const docsDir = path.join(__dirname, '..', 'documents');

    try {
        await fs.access(docsDir);
    } catch {
        console.log('Creates documents directory...');
        await fs.mkdir(docsDir);
        console.log('Please place files in "wonliedu/documents" and run again.');
        return;
    }

    const files = await fs.readdir(docsDir);
    console.log(`Found ${files.length} files in documents/`);

    for (const file of files) {
        if (file.startsWith('.')) continue; // skip hidden files

        console.log(`Processing ${file}...`);
        const filePath = path.join(docsDir, file);
        const text = await extractText(filePath);
        const chunks = splitText(text);

        console.log(`Split into ${chunks.length} chunks. Generating embeddings...`);

        for (let i = 0; i < chunks.length; i++) {
            // Rate limiting simplistic handling
            await new Promise(r => setTimeout(r, 100));

            const content = chunks[i];
            const embedding = await getEmbedding(content);

            const { error } = await supabase.from('documents').insert({
                content,
                metadata: { source: file, chunkIndex: i },
                embedding
            });

            if (error) {
                console.error('Error inserting chunk:', error);
            } else {
                process.stdout.write('.');
            }
        }
        console.log('\nDone with', file);
    }
}

ingestDocuments().catch(console.error);
