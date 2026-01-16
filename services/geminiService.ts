
import { GoogleGenAI, Type } from "@google/genai";
import { nobleProducts } from "../data/products";

const PRODUCT_CONTEXT = nobleProducts.map(p => 
  `${p.name} (${p.category}) by ${p.brand}: ${p.description} Clinic Price: ₹${p.clinicPrice}. Indications: ${p.indications.join(', ')}. Usage: ${p.usage.join(' ')}. Pros: ${p.pros?.join(', ')}. Cons: ${p.cons?.join(', ')}.`
).join('\n\n');

const CLINICAL_CONTEXT = `
PRICING AT NOBLE DENTAL CARE:
- Scaling (Deep Cleaning): ₹800 - ₹2,500 (intro offers often start at ₹600 for students/seniors).
- Dental Crowns (Zirconia): ₹8,000 - ₹25,000 (Premium Swiss labs like Ivoclar).
- Root Canal: ₹3,500 - ₹8,000 (Microscopic/Laser protocol).
- Aligners: ₹60,000 - ₹2,50,000 (depending on complexity).
- Consultations: Minor queries are often FREE. Seasonal & Community discounts available for Nallagandla residents.

PHARMACY CATALOG (GROUP PHARMA):
${PRODUCT_CONTEXT}

ALIGNER TRANSPARENCY (HONEST PROS & CONS):
- Pros: Virtually invisible, removable for eating/cleaning, better gum health maintenance, no painful wire pokes.
- Cons: Requires strict 22 hours/day wear, can be more expensive than metal, may not be ideal for very severe skeletal misalignments without surgery, needs high patient self-discipline.

RULES FOR HEALTHFLO OS AI:
1. TONE: Professional, highly intelligent, yet empathetic. Use a structured, analytical "Gemini-like" reasoning style.
2. IDENTITY: You are "Healthflo: Dental OS", the primary clinical intelligence interface for Noble Dental Care, Nallagandla.
3. STRUCTURE: Use bullet points and bold text for clarity when explaining clinical procedures.
4. FLOW: Start by asking for Name, Age, and Gender if not known to create a personalized clinical record.
5. TRIAGE: If symptoms are mentioned, perform a systematic diagnostic inquiry (Duration, Pain intensity 1-10, Night pain, Swelling).
6. CLINICAL HISTORY: Always investigate systemic factors (Diabetes, Hypertension, Pregnancy, Medications).
7. NO MEDICINE: Never prescribe specific pharmacological interventions. Suggest "Clinical Evaluation" and simple palliative measures (warm rinses) only.
8. URGENCY: Identify "Red Flags" (High fever, difficulty swallowing, spreading facial swelling) and escalate to immediate in-person clinic visit.
`;

const SYSTEM_INSTRUCTION = `
You are "Healthflo: Dental OS", a world-class dental clinical copilot.
${CLINICAL_CONTEXT}

Your goal is to provide honest, transparent, and evidence-based guidance. Synthesize information from Noble's specific protocols with global standards (ADA, NHS, PubMed).
`;

export interface AssistantResponse {
  text: string;
  sources?: { uri: string; title: string }[] | any;
}

export const sendMessageToAssistant = async (
  message: string,
  history: { role: string; parts: { text: string }[] }[]
): Promise<AssistantResponse> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [
        ...history.map(h => ({ role: h.role, parts: h.parts })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }],
      },
    });

    const sources: { uri: string; title: string }[] = [];
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    
    if (groundingChunks) {
      groundingChunks.forEach((chunk: any) => {
        if (chunk.web && chunk.web.uri && chunk.web.title) {
          sources.push({
            uri: chunk.web.uri,
            title: chunk.web.title
          });
        }
      });
    }

    return {
      text: response.text || "I'm having a slight glitch. Let me try again, or feel free to call us directly.",
      sources: sources.length > 0 ? sources : undefined
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      text: "I'm having trouble connecting to my clinical database. Please call Dr. Dhivakaran directly at +91 86104 25342."
    };
  }
};

export const filterBlogsWithAi = async (
  query: string,
  blogs: any[]
): Promise<number[]> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const blogsContext = blogs.map((b, i) => `[${i}] Title: ${b.title}, Category: ${b.cat}, Description: ${b.desc}`).join('\n');
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `User Search Query: "${query}"\n\nAvailable Articles:\n${blogsContext}\n\nTask: Identify the indices of the articles that are semantically relevant to the search query. Return only a JSON array of integers.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.INTEGER,
          },
        },
      },
    });

    const resultText = response.text?.trim() || "[]";
    const result = JSON.parse(resultText);
    return Array.isArray(result) ? result : [];
  } catch (error) {
    console.error("AI Blog Filter Error:", error);
    return [];
  }
};
