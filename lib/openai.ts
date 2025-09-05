import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export interface ScriptGenerationParams {
  interactionType: string;
  location?: string;
  state?: string;
  specificSituation?: string;
}

export async function generateScript(params: ScriptGenerationParams): Promise<string> {
  try {
    const prompt = `Generate a helpful, legally sound script for someone in a ${params.interactionType} situation${params.state ? ` in ${params.state}` : ''}${params.specificSituation ? `. Specific situation: ${params.specificSituation}` : ''}.

The script should:
- Be respectful and non-confrontational
- Assert constitutional rights clearly
- Provide specific phrases to use
- Include what NOT to say
- Be practical for real-world use
- Be concise but comprehensive

Format as a clear, actionable guide.`;

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a legal rights expert helping people understand their constitutional rights during police interactions. Provide accurate, helpful, and legally sound advice.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 800,
      temperature: 0.7,
    });

    return completion.choices[0]?.message?.content || 'Unable to generate script at this time.';
  } catch (error) {
    console.error('Error generating script:', error);
    return 'Unable to generate script at this time. Please try again or use the pre-written guides.';
  }
}

export interface KnowledgeCardParams {
  title: string;
  content: string;
  keyFocus?: string;
}

export async function generateKnowledgeCard(params: KnowledgeCardParams): Promise<{
  title: string;
  summary: string;
  keyPoints: string[];
}> {
  try {
    const prompt = `Create a shareable "Knowledge Card" summary from this legal guide:

Title: ${params.title}
Content: ${params.content}
${params.keyFocus ? `Focus on: ${params.keyFocus}` : ''}

Generate:
1. A catchy, informative title (max 60 characters)
2. A concise summary (max 200 characters)
3. 3-5 key bullet points (each max 100 characters)

Make it shareable, memorable, and actionable.`;

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are creating shareable legal education content. Make it clear, accurate, and engaging for social media sharing.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 400,
      temperature: 0.8,
    });

    const response = completion.choices[0]?.message?.content || '';
    
    // Parse the response (this is a simplified parser)
    const lines = response.split('\n').filter(line => line.trim());
    const title = lines.find(line => line.includes('Title:'))?.replace('Title:', '').trim() || params.title;
    const summary = lines.find(line => line.includes('Summary:'))?.replace('Summary:', '').trim() || 'Legal rights summary';
    const keyPoints = lines
      .filter(line => line.trim().startsWith('•') || line.trim().startsWith('-'))
      .map(line => line.replace(/^[•-]\s*/, '').trim())
      .slice(0, 5);

    return {
      title,
      summary,
      keyPoints: keyPoints.length > 0 ? keyPoints : ['Know your rights', 'Stay calm and respectful', 'Document everything']
    };
  } catch (error) {
    console.error('Error generating knowledge card:', error);
    return {
      title: params.title,
      summary: 'Essential legal rights information',
      keyPoints: ['Know your rights', 'Stay calm and respectful', 'Document everything']
    };
  }
}
