import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface ParsedInventoryAction {
  materialName: string;
  quantity: number;
  unit: string;
  supplierName?: string;
  location?: string;
  action: 'received' | 'removed' | 'updated';
}

export interface ParsedInvoiceAction {
  supplierName: string;
  amount: number;
  dueDate: string; // ISO format YYYY-MM-DD
  projectSite?: string;
}

export async function parseInventoryVoiceInput(text: string): Promise<ParsedInventoryAction | null> {
  if (!process.env.GEMINI_API_KEY) {
    console.error("GEMINI_API_KEY is not set");
    return null;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Parse the following inventory update message from a construction site engineer: "${text}"`,
      config: {
        systemInstruction: "You are an expert logistics coordinator. Extract inventory update details from natural language. If the action is not clear, default to 'received' if it sounds like a delivery, or 'updated' if it's a general count.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            materialName: {
              type: Type.STRING,
              description: "The name of the material (e.g., Cement, Steel, Bricks)",
            },
            quantity: {
              type: Type.NUMBER,
              description: "The numeric quantity mentioned",
            },
            unit: {
              type: Type.STRING,
              description: "The unit of measurement (e.g., bags, tons, units)",
            },
            supplierName: {
              type: Type.STRING,
              description: "The name of the supplier if mentioned",
            },
            location: {
              type: Type.STRING,
              description: "The unloading or storage location if mentioned",
            },
            action: {
              type: Type.STRING,
              enum: ['received', 'removed', 'updated'],
              description: "The type of inventory action",
            },
          },
          required: ["materialName", "quantity", "unit", "action"],
        },
      },
    });

    const result = JSON.parse(response.text);
    return result as ParsedInventoryAction;
  } catch (error) {
    console.error("Error parsing voice input with Gemini:", error);
    return null;
  }
}

export async function parseInvoiceVoiceInput(text: string): Promise<ParsedInvoiceAction | null> {
  if (!process.env.GEMINI_API_KEY) {
    console.error("GEMINI_API_KEY is not set");
    return null;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Parse the following invoice creation request: "${text}"`,
      config: {
        systemInstruction: "You are a financial assistant. Extract invoice details from natural language. Convert dates to ISO format (YYYY-MM-DD). If the year is not specified, assume 2024.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            supplierName: {
              type: Type.STRING,
              description: "The name of the supplier",
            },
            amount: {
              type: Type.NUMBER,
              description: "The numeric amount of the invoice",
            },
            dueDate: {
              type: Type.STRING,
              description: "The due date in YYYY-MM-DD format",
            },
            projectSite: {
              type: Type.STRING,
              description: "The project site name if mentioned",
            },
          },
          required: ["supplierName", "amount", "dueDate"],
        },
      },
    });

    const result = JSON.parse(response.text);
    return result as ParsedInvoiceAction;
  } catch (error) {
    console.error("Error parsing invoice voice input with Gemini:", error);
    return null;
  }
}

export interface GlobalVoiceAction {
  intent: 'NAVIGATE' | 'UPDATE_INVENTORY' | 'CREATE_INVOICE' | 'QUERY_FINANCE' | 'GENERAL_QUERY';
  data: any;
  message: string; // A friendly response message from the AI
}

export async function parseGlobalVoiceInput(text: string): Promise<GlobalVoiceAction | null> {
  if (!process.env.GEMINI_API_KEY) {
    console.error("GEMINI_API_KEY is not set");
    return null;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The user said: "${text}". Determine their intent and extract relevant data.`,
      config: {
        systemInstruction: `You are a central AI assistant for a construction management system called "BuildWise". 
        Your job is to route user voice commands to the correct system.
        
        Intents:
        1. NAVIGATE: User wants to go to a page (Dashboard, Inventory, Finance, Invoices, Suppliers).
        2. UPDATE_INVENTORY: User wants to add/remove/update stock (e.g., "Add 50 bags of cement").
        3. CREATE_INVOICE: User wants to generate an invoice (e.g., "Create an invoice for Apex Steel for 5000 dollars").
        4. QUERY_FINANCE: User asks about money, balances, or spending.
        5. GENERAL_QUERY: Anything else related to the construction project.

        Return a JSON object with:
        - intent: One of the uppercase strings above.
        - data: The specific data for that intent (e.g., { path: '/inventory' } for NAVIGATE, or the ParsedInventoryAction schema for UPDATE_INVENTORY).
        - message: A short, professional confirmation message (e.g., "Navigating to Inventory", "Added 50 bags of cement to stock").`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            intent: {
              type: Type.STRING,
              enum: ['NAVIGATE', 'UPDATE_INVENTORY', 'CREATE_INVOICE', 'QUERY_FINANCE', 'GENERAL_QUERY'],
            },
            data: {
              type: Type.OBJECT,
              description: "The payload for the specific intent",
            },
            message: {
              type: Type.STRING,
              description: "A friendly confirmation message",
            },
          },
          required: ["intent", "data", "message"],
        },
      },
    });

    const result = JSON.parse(response.text);
    return result as GlobalVoiceAction;
  } catch (error) {
    console.error("Error parsing global voice input:", error);
    return null;
  }
}
