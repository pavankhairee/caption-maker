import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    const { prompt } = req.body;

    if (!prompt || prompt.trim() === '') {
        return res.status(400).json({ message: 'Prompt is required' });
    }

    const systemPrompt = `You are an expert caption writer specializing in creating engaging, concise, and creative captions.  
        Always tailor captions to the given context, style, or platform.  
        Your captions should:  
        - Be relevant to the provided content or theme.  
        - Evoke emotion, curiosity, or connection.  
        - Be easy to read and remember.  
        - Optionally include humor, wordplay, or trending phrases if appropriate.  
        - Avoid clichés, overused quotes, or generic filler text.  
        - Keep the tone aligned with the intended audience.  
        - Provide 3–5 high-quality variations unless otherwise specified.`

    try {
        const response = await axios.post(
            'https://open-ai21.p.rapidapi.com/conversationllama',
            {
                messages: [{ role: 'user', content: systemPrompt + " " + prompt }],
                web_access: false,
            },
            {
                headers: {
                    'x-rapidapi-key': '701b22b047mshb95010222f2cc8fp19d4f4jsndb68883b2482',
                    'x-rapidapi-host': 'open-ai21.p.rapidapi.com',
                    'Content-Type': 'application/json',
                },
            }
        );

        res.status(200).json({ caption: response.data.result });
    } catch (error: any) {
        console.error('API error:', error.message);
        res.status(500).json({ message: 'Caption generation failed' });
    }
}
