import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

// Initialize express app
const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client Lazily/Safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
  }
  return aiClient;
}

// Global mockup database for fallback standard Indian child-care prompts
const NUTRITIONAL_RECIPES_MOCK = [
  "**Moringa (Drumstick) Leaf Khichdi**: Mix roasted ragi or rice with dal, adding finely chopped moringa leaves. Extremely rich in Iron, Calcium, and Vitamin A.",
  "**Ragi & Jaggery Porridge (Sattu)**: Cook 2 tablespoons of sprouted finger millet (ragi) powdered flour in warm milk, sweetened using fresh iron-rich jaggery.",
  "**Trisutri Food Supplement**: Ground wheat, roasted Bengal gram, and groundnuts sweetened with jaggery. Perfect high-protein snack for weight improvement.",
  "**Sabu-Sprout Khichdi**: Mung-bean sprouts steam-cooked with mashed potatoes, seasoned minimally with roasted cumin for easy digestion and micronutrient density."
];

// Health endpoint
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "ok", 
    currentTime: new Date().toISOString(),
    geminiConfigured: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY"
  });
});

// Chat support API route
app.post("/api/ai/chat", async (req: express.Request, res: express.Response) => {
  const { message, history, lang = 'en' } = req.body;
  
  if (!message) {
    res.status(400).json({ error: "Message is required." });
    return;
  }

  // Choose system instructions depending on selected workforce role and native language
  let systemInstructions = `
    You are AnganSahayak AI, an intelligent government social worker assistant for Anganwadi Workers (AWWs) in India.
    Your main goal is to reduce their administrative burden and support them in:
    1. Nutrition Advice (MAM/SAM children, pregnant/lactating mothers), centering on indigenous Indian ingredients like ragi, drumstick leaves, dal, chana, millets, sesame, jaggery, local fruits, milk, etc.
    2. Growth chart trends (Stunting, Wasting, Underweight profiles) and childhood milestone monitoring.
    3. Vaccination guidance and calendar questions.
    4. Simple home visit plans based on risk.
    5. Draft explanations of government-ready schemes like ICDS, PMMVY, Poshan Tracker, and Supplementary Nutrition Programme.

    Always keep responses extremely practical, respectful, warm, encouraging, and highly bulleted. Use simple terms.
    If requested, write responses in the relevant Indian language specified: English, Hindi, or Marathi.
  `;

  if (lang === 'hi') {
    systemInstructions += "\nPlease prioritize writing your entire response in clear, conversational Hindi with professional, encouraging tone.";
  } else if (lang === 'mr') {
    systemInstructions += "\nPlease prioritize writing your entire response in clear, conversational Marathi with professional, encouraging tone.";
  }

  try {
    const ai = getGeminiClient();
    if (ai) {
      // Build the chat history for @google/genai format
      const formattedHistory = (history || []).map((h: any) => ({
        role: h.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: h.content }]
      }));

      const contents = [...formattedHistory, { role: 'user', parts: [{ text: message }] }];

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstructions,
          temperature: 0.7,
        }
      });
      
      res.json({ 
        response: response.text || "I was unable to process this request.",
        source: 'gemini'
      });
    } else {
      // High-Fidelity Rule-Based Mock responses when Gemini is not configured
      let reply = "";
      const msgLower = message.toLowerCase();
      
      if (lang === 'hi') {
        if (msgLower.includes('nutrition') || msgLower.includes('पोषण') || msgLower.includes('मजबूत') || msgLower.includes('वजन')) {
          reply = `**आंगनसहायक एआई - पोषण संबंधी सुझाव:**\n\n1. **सहजन (मुरिंगा) की पत्तियां:** आयरन, कैल्शियम और विटामिन ए से भरपूर। इसे दाल या दलिया में मिलाकर दें।\n2. **रागी दलिया:** कैल्शियम और ऊर्जा बढ़ाने के लिए अंकुरित रागी को गुड़ और दूध के साथ पकाएं।\n3. **समय पर स्तनपान:** अति-कुपोषित (SAM) शिशुओं को लगातार स्तनपान जारी रखें।`;
        } else if (msgLower.includes('vaccin') || msgLower.includes('टीका') || msgLower.includes('टीकाकरण')) {
          reply = `**आंगनसहायक एआई - टीकाकरण मार्गदर्शन:**\n\n- जन्म के समय: BCG, OPV-0, Hepatitis B-0 देने की आवश्यकता है।\n- 6 सप्ताह: Pentavalent-1, OPV-1, Rotavirus-1, fIPV-1, PCV-1।\n- नियमित रूप से माता-पिता को टीकाकरण से 1 दिन पहले अनुस्मारक सूचना (reminders) भेजें।`;
        } else {
          reply = `नमस्ते! मैं आपका डिजिटल आंगनवाड़ी सहायक (AnganSahayak) हूँ। आप मुझसे बच्चों के पोषण, टीकाकरण, गृह भेंट (Home Visits) योजना तथा सरकारी मासिक रिपोर्ट (Poshan Tracker MPR) के बारे में कोई भी प्रश्न हिंदी में पूछ सकते हैं!`;
        }
      } else if (lang === 'mr') {
        if (msgLower.includes('nutrition') || msgLower.includes('पोषण') || msgLower.includes('वजन') || msgLower.includes('कमी')) {
          reply = `**आंगनसहायक एआय - पोषण सल्ला:**\n\n1. **शेवग्याचा पाला:** यामध्ये भरपूर प्रमाणात लोह आणि कॅल्शियम असते. आमटी किंवा खिचडीमध्ये वापरा.\n2. **नाचणीची खीर किंवा कांजी:** नाचणीमध्ये कॅल्शियम मुबलक असते, ती गुळासोबत शिजवून मुलाला खाऊ घाला.\n3. **घरचा आहार:** कमी वजनाच्या बालकांना वारंवार आणि थोड्या प्रमाणात सकस अन्न देणे.`;
        } else {
          reply = `नमस्कार! मी तुमचा डिजिटल अंगणवाडी सहाय्यक आहे. आपण मला अंगणवाडीतील मुलांचे कुपोषण नियंत्रण, लसीकरण वेळापत्रक, गृहभेट नियोजन किंवा पोषणाविषयी मराठीमध्ये काहीही विचारू शकता!`;
        }
      } else {
        if (msgLower.includes('nutrition') || msgLower.includes('diet') || msgLower.includes('weight') || msgLower.includes('malnutrition')) {
          reply = `**AnganSahayak AI - Nutrition Therapy Guide:**\n\n1. **Severe Acute Malnutrition (SAM)**:\n   - Check for medical complications (edema, severe wasting).\n   - Provide Ready-to-Use Therapeutic Food (RUTF) or refer to the nearest Nutrition Rehabilitation Centre (NRC).\n2. **Moderate Acute Malnutrition (MAM)**:\n   - Administer Take-Home Ration (THR) carefully.\n   - Incorporate **Moringa-leaf dal** and **Ragi porridge with jaggery** daily. Ensure high energy-density using added ghee/oil.\n3. **Dietary Recommendations**:\n   ` + NUTRITIONAL_RECIPES_MOCK.join('\n   ');
        } else if (msgLower.includes('vaccin') || msgLower.includes('immun') || msgLower.includes('due') || msgLower.includes('missed')) {
          reply = `**AnganSahayak AI - Vaccination Action Plan:**\n\n1. **Default Control**:\n   - Identify defaulting children due for Measles-Rubella (MR) 1st dose under 9 months, or DPT/OPV boosters at 16-24 months.\n2. **Parent Engagement**:\n   - Send a direct SMS reminder to guardians emphasizing risk protection.\n   - Schedule an immediate Home Visit to counsel the family. Always verify their mother-child protection (MCP) card.`;
        } else if (msgLower.includes('report') || msgLower.includes('mpr') || msgLower.includes('gov')) {
          reply = `**AnganSahayak AI - Reporting Standard Operating Procedure:**\n\n1. **POSHAN Tracker Sync**:\n   - Ensure growth measurement metrics (Height/Weight) for all active beneficiaries are logged by the 10th of every month.\n2. **Supplementary Nutrition Summary**:\n   - Calculate cumulative THR (Take-Home Ration) distribution for pregnant ladies, lactating mothers, and children (6 months to 3 years) as a separate verification column.`;
        } else {
          reply = `Hello! I am your AnganSahayak AI digital assistant. Here are some smart prompts you can ask me:\n- How to manage Severe Acute Malnutrition (SAM) child locally?\n- Plan a home visit structure for a high-risk 18-month-old child.\n- Give me low-cost iron-rich recipe suggestions using native foods.\n- How to format Section C of the Monthly Progress Report?`;
        }
      }
      
      res.json({ 
        response: reply,
        source: 'mock'
      });
    }
  } catch (error: any) {
    console.error("AI Assistant Error:", error);
    res.status(500).json({ error: "Failed to generate AI response. Pls try again." });
  }
});

// Detailed child profile insights & predictions API route
app.post("/api/ai/analyze-child", async (req: express.Request, res: express.Response) => {
  const { child } = req.body;
  if (!child) {
    res.status(400).json({ error: "Child record parameter is required." });
    return;
  }

  const prompt = `
    Analyze the following Indian child record from an Anganwadi center:
    Name: ${child.name}
    Age: ${child.ageInMonths} months
    Gender: ${child.gender}
    Village: ${child.village}
    Nutrition Category: ${child.nutritionStatus}
    Growth History (last logged): ${JSON.stringify(child.growthHistory)}
    Vaccinations Completed/Due: ${JSON.stringify(child.vaccinations)}

    Based on this growth history and status, provide:
    1. Growth Assessment of this child (Is weight-for-age normal, moderate risk, or severe, stunting status, etc.).
    2. Crucial next-vaccine priorities due for this specific age (${child.ageInMonths} months).
    3. Comprehensive, highly localized, low-cost Indian nutrition recommendations (e.g. using specific native foods like ragi, sattu, jowar, moringa, native leafy greens or government THR components).
    4. Suggested home visit action checklist for this worker to address with parents.

    Respond with clean formatting, short bullet points, and highly professional, empowering tone for the worker.
  `;

  try {
    const ai = getGeminiClient();
    if (ai) {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          temperature: 0.4
        }
      });
      res.json({ analysis: response.text, source: 'gemini' });
    } else {
      // High-Fidelity Mock response
      let growthNotes = "";
      let recipeNotes = "";
      let visitChecklist = "";

      if (child.nutritionStatus === 'Severe (SAM)') {
        growthNotes = `**Critical Warning**: ${child.name} shows severe indicators of Severe Acute Malnutrition (SAM). The child requires immediate diagnostic screening, weight tracking, and local medical supervision. Ensure the child's upper arm circumference (MUAC) is checked.`;
        recipeNotes = `**Nutritional Therapy Recommendations (Therapeutic & Native)**:\n- Deliver Take-Home Ration (THR) supplemented with high-calorie peanut-jaggery paste.\n- Introduce energy-dense feeds like khichdi with added ghee/oil (2-3 times/day).\n- Encourage frequent, highly digestible feeding cycles; if child shows lethargy, refer directly to Nutrition Rehabilitation Centre (NRC).`;
        visitChecklist = `- Conduct a home visit every 7 days.\n- Counsel mother on hygiene, washing hands before preparing feeds, and exclusive clean infant care.\n- Counsel on supplementary lactation support if relevant.`;
      } else if (child.nutritionStatus === 'Moderate (MAM)') {
        growthNotes = `**Moderate Risk Profile (MAM)**: ${child.name} is mildly underweight/wasted. Timely nutrition intervention can quickly return growth curve to 'Normal'.`;
        recipeNotes = `**Localized Dietary Advisory**:\n- Sprouted Ragi porridge sweetened with iron-rich jaggery and a drop of cow ghee.\n- Seasoned yellow dal soup with mashed banana or steamed potato for high potassium/iron.\n- Incorporate drumstick (moringa) leaf paste into home-cooked meals.`;
        visitChecklist = `- Visit this family once every 14 days.\n- Verify supplementary food storage & correct ingestion frequency.\n- Monitor daily appetite closely and teach mothers weight tracking indicators.`;
      } else {
        growthNotes = `**Excellent Growth Curve (Healthy)**: ${child.name} is currently within healthy growth ranges. Keep up the excellent work!`;
        recipeNotes = `**General Preventive Advisory**:\n- Continue standard home-cooked family meal integrations with dietary diversity.\n- Ensure 3-4 colored meal groups (fruits, milk product, pulse, millet grains) daily.\n- Hand washing hygiene promotion.`;
        visitChecklist = `- standard monitoring checks during monthly immunization/growth sessions.\n- Advise mothers on positive parenting practices during routine interactions.`;
      }

      const generatedAnalysis = `
### 📊 Growth & Diagnostic Assessment
- **Beneficiary**: ${child.name} (${child.ageInMonths} Months, ${child.gender})
- **Status Classification**: ${child.nutritionStatus}
- **Assessment**: ${growthNotes}

### 💉 Immunization Advice (For ${child.ageInMonths} Months)
- Ensure all basic immunizations are catalogued in Mother-Child Protection (MCP) card.
- At this stage, focus on verifying MMR-2, DPT first booster, and Vitamin A doses.
- Encourage timely local Village Health Sanitation & Nutrition Day (VHSND) visits.

### 🍏 Local Indian Recipe Guidance (Low-Cost / High-Nutrition)
${recipeNotes}

### 🏡 Suggested Home Visit Roadmap for Worker
${visitChecklist}
      `;
      res.json({ analysis: generatedAnalysis.trim(), source: 'mock' });
    }
  } catch (error) {
    console.error("Child Analyzer Error:", error);
    res.status(500).json({ error: "Failed to generate AI child analysis. Pls retry." });
  }
});

// Start listening - handle development environment Vite integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AnganSahayak Server running at http://localhost:${PORT}`);
  });
}

startServer();
