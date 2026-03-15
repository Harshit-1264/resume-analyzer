import { GoogleGenerativeAI } from "@google/generative-ai";

async function analyzeResumeWithGemini(resumeText){
    try {
        const apiKey = process.env.GEMINI_API_KEY;

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({model: "gemini-1.5-flash"})

        const prompt = `
        Analyze the following resume and return ONLY valid JSON.
        
        Format: 
        {
        "score": number,
        "missingSkills": [],
        "suggestions": []
        }
        
        Resume:
        ${resumeText}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = await response.text(); //return as a string -> convert into JS object
        const analyze = JSON.parse(text);
        
        return analyze;
    } catch (error) {
        throw new Error("Failed to analyze resume");
    }
}

export default analyzeResumeWithGemini;