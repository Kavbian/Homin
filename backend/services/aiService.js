const Groq = require('groq-sdk');

const groq = new Groq(); 

const generateQuestionsForTopics = async (topics, questionsPerTopic = 5) => {
    const topicsContext = topics.map(t => `ID: ${t.id}, Topic: ${t.topic}`).join('\n');

    const chatCompletion = await groq.chat.completions.create({
        messages: [
            {
                role: 'system',
                content: `You are an engaging party game host. Generate exactly ${questionsPerTopic} open-ended, thought-provoking question for each topic provided. 
You MUST output your response in JSON format. The JSON must contain a single flat list under the key "questions". Do NOT group questions by topic ID or create custom nested keys.
The JSON must exactly match this schema:
{
  "questions": [
    { "topicId": <ID>, "question": "<Your Question>" }
  ]
}`
            },
            {
                role: 'user',
                content: `Here are the topics:\n${topicsContext}`
            }
        ],
        model: 'llama-3.1-8b-instant',
        response_format: { type: 'json_object' }
    });

    const content = chatCompletion.choices[0].message.content;

    console.log("--- RAW AI RESPONSE ---", content);

    try {
        const jsonResponse = JSON.parse(content);
        
        // 1. Standard Case: Correctly formatted flat list
        if (jsonResponse.questions && Array.isArray(jsonResponse.questions)) {
            return jsonResponse.questions;
        }

        // 2. Fallback Case: If AI grouped questions by topic ID as keys (e.g. { "1": [...], "2": [...] })
        const questions = [];
        for (const key of Object.keys(jsonResponse)) {
            const item = jsonResponse[key];
            if (Array.isArray(item)) {
                questions.push(...item);
            } else if (item && typeof item === 'object' && item.question) {
                questions.push(item);
            }
        }

        if (questions.length > 0) {
            return questions;
        }
    } catch (e) {
        console.error("Failed to parse JSON response from AI:", e);
    }
    
    return null;
};

module.exports = { generateQuestionsForTopics };
