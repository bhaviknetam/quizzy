import { GoogleGenerativeAI } from "@google/generative-ai";

interface QuizQuestion {
  question: string;
  options: {
    a: string;
    b: string;
    c: string;
    d: string;
  };
  answer: string;
}

/**
 * Extracts JSON from text that may contain markdown code blocks or other formatting
 * @param {string} text - The text to parse
 * @returns {string} Extracted JSON string
 */
const extractJSON = (text: string): string => {
  // Remove markdown code blocks if present
  let cleaned = text.trim();

  // Check for markdown code blocks
  if (cleaned.startsWith("```")) {
    const lines = cleaned.split("\n");
    // Remove first line (```json or ```)
    lines.shift();
    // Remove last line (```)
    if (lines[lines.length - 1].trim() === "```") {
      lines.pop();
    }
    cleaned = lines.join("\n");
  }

  // Find JSON array start and end
  const startIndex = cleaned.indexOf("[");
  const endIndex = cleaned.lastIndexOf("]");

  if (startIndex !== -1 && endIndex !== -1 && endIndex > startIndex) {
    return cleaned.substring(startIndex, endIndex + 1);
  }

  return cleaned;
};

/**
 * Validates the quiz array structure
 * @param {any} quizArray - The parsed quiz array to validate
 * @returns {boolean} True if valid, throws error if invalid
 */
const validateQuizArray = (quizArray: any): quizArray is QuizQuestion[] => {
  if (!Array.isArray(quizArray)) {
    throw new Error("Quiz data is not an array");
  }

  if (quizArray.length !== 5) {
    throw new Error(`Expected exactly 5 questions, but got ${quizArray.length}`);
  }

  // Validate each question has required fields
  for (let i = 0; i < quizArray.length; i++) {
    const q = quizArray[i];
    if (!q.question || typeof q.question !== "string") {
      throw new Error(`Question ${i + 1} is missing or has invalid 'question' field`);
    }
    if (!q.options || typeof q.options !== "object") {
      throw new Error(`Question ${i + 1} is missing or has invalid 'options' field`);
    }
    if (!q.options.a || !q.options.b || !q.options.c || !q.options.d) {
      throw new Error(`Question ${i + 1} is missing required options (a, b, c, d)`);
    }
    if (!q.answer || typeof q.answer !== "string") {
      throw new Error(`Question ${i + 1} is missing or has invalid 'answer' field`);
    }
    const answerLower = q.answer.toLowerCase();
    if (!["a", "b", "c", "d"].includes(answerLower)) {
      throw new Error(`Question ${i + 1} has invalid answer: ${q.answer}. Must be 'a', 'b', 'c', or 'd'`);
    }
  }

  return true;
};

/**
 * Generates a quiz using the Google Generative AI (Gemini) model.
 * Creates exactly 5 questions based on the specified topic and difficulty level.
 * Includes retry logic for malformed JSON responses.
 *
 * @param {string} difficulty - The difficulty level of the quiz (easy, medium, hard)
 * @param {string} topic - The topic for the quiz questions
 * @param {number} retryCount - Internal parameter for retry attempts (default: 0)
 * @returns {Promise<QuizQuestion[]>} Array of exactly 5 question objects
 * @throws {Error} If there's an error generating the quiz or if the API key is invalid
 */
const generateQuiz = async (
  difficulty: string,
  topic: string,
  retryCount: number = 0
): Promise<QuizQuestion[]> => {
  const MAX_RETRIES = 3;

  try {
    const apikey = import.meta.env.VITE_API_KEY;
    if (!apikey) {
      throw new Error("VITE_API_KEY is not set in environment variables");
    }

    const genAI = new GoogleGenerativeAI(apikey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Improved prompt for consistent JSON output
    let prompt: string;

    if (retryCount === 0) {
      // Initial prompt - explicit JSON format requirement
      prompt = `Generate a quiz with exactly 5 multiple-choice questions about "${topic}".

Requirements:
- Difficulty level: ${difficulty}
- Each question should be 15-20 words
- Each question must be unique and different
- Provide exactly 4 options (a, b, c, d) for each question
- Mark the correct answer with the option letter (a, b, c, or d)

Return ONLY a valid JSON array with this exact format (no markdown, no code blocks, no explanations, no text before or after):
[
  {
    "question": "Your question text here?",
    "options": {
      "a": "First option",
      "b": "Second option",
      "c": "Third option",
      "d": "Fourth option"
    },
    "answer": "a"
  },
  {
    "question": "Your second question text here?",
    "options": {
      "a": "First option",
      "b": "Second option",
      "c": "Third option",
      "d": "Fourth option"
    },
    "answer": "b"
  }
  // ... 3 more questions
]

CRITICAL: Return ONLY the JSON array, nothing else. No markdown, no code blocks, no explanations.`;
    } else if (retryCount === 1) {
      // Retry 1 - Even more explicit
      prompt = `Generate exactly 5 multiple-choice questions about "${topic}" with ${difficulty} difficulty.

IMPORTANT: You MUST return ONLY a valid JSON array. No markdown, no code blocks, no explanations.

Format:
[
  {"question": "...", "options": {"a": "...", "b": "...", "c": "...", "d": "..."}, "answer": "a"},
  {"question": "...", "options": {"a": "...", "b": "...", "c": "...", "d": "..."}, "answer": "b"},
  {"question": "...", "options": {"a": "...", "b": "...", "c": "...", "d": "..."}, "answer": "c"},
  {"question": "...", "options": {"a": "...", "b": "...", "c": "...", "d": "..."}, "answer": "d"},
  {"question": "...", "options": {"a": "...", "b": "...", "c": "...", "d": "..."}, "answer": "a"}
]

Return ONLY the JSON array above, nothing else.`;
    } else {
      // Retry 2 - Most explicit
      prompt = `JSON ONLY. No markdown. No explanations. No text.

Generate 5 questions about "${topic}" (${difficulty} difficulty).

Return this exact format as JSON array:
[{"question":"...","options":{"a":"...","b":"...","c":"...","d":"..."},"answer":"a"},{"question":"...","options":{"a":"...","b":"...","c":"...","d":"..."},"answer":"b"},{"question":"...","options":{"a":"...","b":"...","c":"...","d":"..."},"answer":"c"},{"question":"...","options":{"a":"...","b":"...","c":"...","d":"..."},"answer":"d"},{"question":"...","options":{"a":"...","b":"...","c":"...","d":"..."},"answer":"a"}]

JSON ONLY.`;
    }

    const result = await model.generateContent(prompt);
    const content = result.response.text();

    // Extract JSON from the response
    const jsonString = extractJSON(content);

    // Parse the JSON
    let quizArray: QuizQuestion[];
    try {
      quizArray = JSON.parse(jsonString);
    } catch (parseError: any) {
      console.error("JSON Parse Error:", parseError);
      console.error("Received content:", content);
      console.error("Extracted JSON:", jsonString);

      // Retry with a more explicit prompt if parsing fails
      if (retryCount < MAX_RETRIES) {
        console.log(`Retrying quiz generation (attempt ${retryCount + 2}/${MAX_RETRIES + 1})...`);
        await new Promise(resolve => setTimeout(resolve, 1000 * (retryCount + 1))); // Exponential backoff
        return generateQuiz(difficulty, topic, retryCount + 1);
      }

      throw new Error("Failed to parse quiz data. The AI response was not in valid JSON format.");
    }

    // Validate the structure
    try {
      validateQuizArray(quizArray);
    } catch (validationError: any) {
      console.error("Validation Error:", validationError);

      // If validation fails and we have wrong number of questions, retry
      if (retryCount < MAX_RETRIES && validationError.message.includes("Expected exactly 5")) {
        console.log(`Retrying quiz generation to get exactly 5 questions (attempt ${retryCount + 2}/${MAX_RETRIES + 1})...`);
        await new Promise(resolve => setTimeout(resolve, 1000 * (retryCount + 1))); // Exponential backoff
        return generateQuiz(difficulty, topic, retryCount + 1);
      }

      throw validationError;
    }

    return quizArray;

  } catch (error: any) {
    console.error("Error fetching Quiz data from gemini", error);

    // Check for quota/rate limit errors
    if (error?.message?.includes("429") || error?.status === 429) {
      const quotaError = new Error(
        "API quota exceeded. You've reached your usage limit for the Gemini API. Please check your plan and billing details at https://ai.google.dev/gemini-api/docs/rate-limits"
      );
      (quotaError as any).isQuotaError = true;
      throw quotaError;
    }

    // Check for API key errors
    if (error?.message?.includes("API_KEY") || error?.status === 401 || error?.status === 403) {
      const apiKeyError = new Error(
        "Invalid or missing API key. Please check your GEMINI_API_KEY environment variable."
      );
      (apiKeyError as any).isApiKeyError = true;
      throw apiKeyError;
    }

    // Retry on other errors if we haven't exceeded max retries
    if (retryCount < MAX_RETRIES && !error?.isQuotaError && !error?.isApiKeyError) {
      console.log(`Retrying quiz generation due to error (attempt ${retryCount + 2}/${MAX_RETRIES + 1})...`);
      await new Promise(resolve => setTimeout(resolve, 1000 * (retryCount + 1))); // Exponential backoff
      return generateQuiz(difficulty, topic, retryCount + 1);
    }

    throw error;
  }
};

/**
 * Generates custom feedback message based on quiz performance using AI
 * @param {string} topic - The quiz topic
 * @param {number} score - Number of correct answers
 * @param {number} totalQuestions - Total number of questions
 * @returns {Promise<string>} Custom feedback message
 */
const generateFeedback = async (
  topic: string,
  score: number,
  totalQuestions: number
): Promise<string> => {
  try {
    const apikey = import.meta.env.VITE_API_KEY;
    if (!apikey) {
      throw new Error("VITE_API_KEY is not set in environment variables");
    }

    const genAI = new GoogleGenerativeAI(apikey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const percentage = Math.round((score / totalQuestions) * 100);

    const prompt = `Generate a personalized, encouraging feedback message for a quiz result.

Quiz Topic: ${topic}
Score: ${score} out of ${totalQuestions} (${percentage}%)

Requirements:
- Keep it concise (2-3 sentences)
- Be encouraging and constructive
- Provide specific feedback based on the score
- If score is high, congratulate and suggest advanced topics
- If score is low, encourage and suggest areas to focus on
- Make it feel personal and motivating

Return ONLY the feedback message text, no quotes, no markdown, just the plain text message.`;

    const result = await model.generateContent(prompt);
    const feedback = result.response.text().trim();

    // Remove quotes if present
    return feedback.replace(/^["']|["']$/g, "");

  } catch (error: any) {
    console.error("Error generating feedback:", error);

    // Fallback to static message if AI fails
    const percentage = Math.round((score / totalQuestions) * 100);
    if (percentage >= 90) {
      return "Outstanding! You're an expert on this topic!";
    } else if (percentage >= 70) {
      return "Great job! You have strong knowledge in this area.";
    } else if (percentage >= 50) {
      return "Good effort! You know the basics, but could improve.";
    } else {
      return "Keep learning! This topic needs more of your attention.";
    }
  }
};

export default generateQuiz;
export { generateFeedback, type QuizQuestion };
