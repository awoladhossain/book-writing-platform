import { GoogleGenerativeAI } from "@google/generative-ai";
console.log("Google API Key (controller):", process.env.GOOGLE_API_KEY);

export const generateOutline = async (req, res) => {
  try {
    console.log("Google API Key (controller):", process.env.GOOGLE_API_KEY);

    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
    const { topic, style, numberChapters, description } = req.body;

    // Validate input
    if (!topic) {
      return res.status(400).json({
        success: false,
        message: "Topic is required",
      });
    }

    const chapterCount = Number(numberChapters) || 5;

    // --- Strong prompt ---
    const prompt = `
You are an expert book outline generator.

Generate a detailed and structured book outline with **exactly ${chapterCount} chapters**.

### Inputs:
- Topic: "${topic}"
${description ? `- Description: ${description}` : ""}
- Writing Style: "${style}"

### Rules:
1. You MUST generate exactly ${chapterCount} chapters — no more, no less.
2. Each chapter must include:
   - "title": a creative, engaging title
   - "description": 2–3 sentences summarizing the chapter
3. Chapters should follow a logical progression and build upon each other.
4. Maintain a consistent "${style}" writing style.
5. The output MUST be **a valid JSON array** of exactly ${chapterCount} objects.
6. Do NOT include any text, markdown, or notes outside the JSON.

### Output Example:
[
  {
    "title": "Chapter 1 Title",
    "description": "2–3 sentence summary."
  }
]
`;

    // --- Generate with Gemini ---
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    // --- Parse JSON safely ---
    const startIndex = text.indexOf("[");
    const endIndex = text.lastIndexOf("]");
    if (startIndex === -1 || endIndex === -1) {
      console.log("Could not find JSON array in AI response:", text);
      return res.status(500).json({
        success: false,
        message: "Failed to parse AI response, no JSON array found",
      });
    }

    let jsonString = text.substring(startIndex, endIndex + 1);
    let outline = JSON.parse(jsonString);

    // --- Auto-correct chapter count if needed ---
    if (outline.length !== chapterCount) {
      console.warn(
        `Expected ${chapterCount} chapters, but got ${outline.length}. Adjusting...`
      );
      if (outline.length > chapterCount) {
        outline = outline.slice(0, chapterCount); // truncate extras
      } else {
        // regenerate missing ones if too few
        const missingCount = chapterCount - outline.length;
        for (let i = 0; i < missingCount; i++) {
          outline.push({
            title: `Extra Chapter ${outline.length + 1}`,
            description: "Placeholder chapter generated automatically.",
          });
        }
      }
    }

    // --- Send final output ---
    res.status(200).json({ success: true, outline });
  } catch (error) {
    console.error("Error in generateOutline:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const generateChapterContent = async (req, res) => {
  try {
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
