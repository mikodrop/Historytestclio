import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserData, Question, AIAnalysisResult } from "../types";
import { QUESTIONS, CAREER_PATHS } from "../constants";

export const analyzeCareerPath = async (
  userData: UserData,
  answers: Record<number, string>
): Promise<AIAnalysisResult> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Construct the prompt context
  let conversationText = `
    User Profile:
    Name: ${userData.name}
    Age: ${userData.age}
    Grade: ${userData.grade}

    Questions and Answers:
  `;

  QUESTIONS.forEach((q) => {
    const answer = answers[q.id];
    conversationText += `Q: ${q.text}\nA: ${answer}\n---\n`;
  });

  const availablePaths = CAREER_PATHS.join(", ");

  const systemInstruction = `
    You are an expert vocational guidance counselor specializing in History and Humanities careers.
    Your goal is to analyze the student's answers and match them to one of the following specific career paths:
    [${availablePaths}].

    Logic for selection:
    1. Археолог: Likes outdoors, physical work, ancient periods, discovery, tangible objects.
    2. Историк-архивист: Likes documents, texts, quiet work, libraries, order, detail-oriented.
    3. Антрополог: Likes people, cultures, society, evolution, observation, ethnography.
    4. Музеолог / Куратор выставок: Likes communicating, presenting, art, creativity, organizing events, educating the public.
    5. Цифровой историк (Digital Humanities): Likes technology, coding, databases, visualization, modern tools applied to history.

    Analyze both the multiple choice and the open-ended answers deeply to understand their personality and true desires.
    Be encouraging, inspiring, but realistic.
    Output MUST be in Russian.
  `;

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      recommendedPath: {
        type: Type.STRING,
        description: "The name of the recommended career path from the provided list.",
        enum: CAREER_PATHS
      },
      matchPercentage: {
        type: Type.NUMBER,
        description: "A number between 0 and 100 representing how well they fit.",
      },
      reasoning: {
        type: Type.STRING,
        description: "A detailed paragraph explaining why this path was chosen based on their answers.",
      },
      strengths: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "List of 3-5 specific strengths the user showed.",
      },
      weaknesses: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "List of 2-3 potential challenges or areas to improve.",
      },
      careerProspects: {
        type: Type.STRING,
        description: "Description of where they can work and future outlook.",
      },
      studyTips: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "3-4 actionable tips for preparation (books, skills, exams).",
      },
      universityMajors: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "List of university major names relevant in Russia.",
      },
      famousPeople: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "List of 3 famous people (real historical figures or modern pros) in this field.",
      },
      mediaRecommendations: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "List of 3 books, movies, or games that perfectly capture the vibe of this profession.",
      }
    },
    required: ["recommendedPath", "matchPercentage", "reasoning", "strengths", "weaknesses", "careerProspects", "studyTips", "universityMajors", "famousPeople", "mediaRecommendations"],
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: conversationText,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as AIAnalysisResult;
    } else {
        throw new Error("Empty response from AI");
    }
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};