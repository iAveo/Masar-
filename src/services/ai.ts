import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface SkillNodeData {
  id: string;
  type: "Course" | "Certificate";
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  dependsOn: string | null;
}

export async function generateLearningPath(jobTitle: string): Promise<SkillNodeData[]> {
  const normalizedTitle = jobTitle.trim().toLowerCase();
  const cacheKey = `masar_cache_${normalizedTitle}`;
  const cachedData = localStorage.getItem(cacheKey);
  
  if (cachedData) {
    try {
      const parsed = JSON.parse(cachedData);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Return instantly from cache instead of querying AI
        return parsed;
      }
    } catch (e) {
      console.warn("Invalid cache data, generating new path...", e);
    }
  }

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: `أنت مستشار مهني تعليمي. قام المستخدم بطلب مسار تعلم للوظيفة التالية: "${jobTitle}".
قم بإنشاء مسار تعلم دراسي ومنطقي ومتسلسل من البداية وحتى الاحتراف. يجب أن يكون المسار عبارة عن مجموعة من الكورسات والشهادات المهنية المطلوبة، بحيث يدعم بعضها بعضاً.
يجب أن ترجع النتيجة كأكواد JSON Array وتتبع المخطط المطلوب بالضبط. استخدم نفس لغة الإدخال (العربية) في عناوين الدورات والشهادات.
تأكد من أن كل عنصر له id فريد (مثل: c1, cert1). 
إذا كان العنصر يعتمد على عنصر آخر، ضع معرف ذلك العنصر في dependsOn. لاول عنصر، استخدم null في dependsOn.
اربط العناصر بشكل متسلسل، حيث يعتمد المستوى المتوسط على المبتدئ، والمتقدم على المتوسط، والشهادات تعتمد على الكورسات التي تسبقها. تجنب إضافة عقد يتيمة بدون اعتماد (ما عدا البداية).`,
    config: {
      responseMimeType: "application/json",
      systemInstruction: "You are an expert career advisor and learning path architect.",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: {
              type: Type.STRING,
              description: "A unique identifier for this node (e.g., '1', '2', 'node_1').",
            },
            type: {
              type: Type.STRING,
              description: "Must be exactly 'Course' or 'Certificate'.",
              enum: ["Course", "Certificate"],
            },
            title: {
              type: Type.STRING,
              description: "The title of the course or certificate in Arabic.",
            },
            level: {
              type: Type.STRING,
              description: "The difficulty level.",
              enum: ["Beginner", "Intermediate", "Advanced"],
            },
            dependsOn: {
              type: Type.STRING,
              description: "The id of the prerequisite node. Use string value or omit completely for the starting point.",
            },
          },
          required: ["id", "type", "title", "level"],
        },
      },
    },
  });

  const rawJson = response.text || "[]";
  const data = JSON.parse(rawJson);
  
  const formattedData = data.map((item: any) => ({
    ...item,
    dependsOn: item.dependsOn || null,
  }));

  try {
    localStorage.setItem(cacheKey, JSON.stringify(formattedData));
  } catch (e) {
    console.warn("Could not save to localStorage", e);
  }

  return formattedData;
}
