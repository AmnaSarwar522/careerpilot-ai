import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

function getGenAIClient() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing.");
  }

  return new GoogleGenAI({
    apiKey,
  });
}

function safeJsonParse(text: string | undefined, fallback: any) {
  if (!text) return fallback;

  try {
    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleaned);

  } catch {

    return fallback;

  }
}

app.get("/api/health", (req, res) => {

  res.json({

    status: "ok",

    service: "CareerPilot AI API"

  });

});
app.post("/api/career/chat", async (req, res) => {

  try {

    const {

      message,

      history,

      personaId,

      userProfile

    } = req.body;

    const ai = getGenAIClient();

    const personas: Record<string, string> = {

      recruiter:
        "You are an expert recruiter.",

      tech_lead:
        "You are a senior software engineer.",

      resume_expert:
        "You are an ATS resume expert.",

      career_switcher:
        "You are a professional career coach."

    };

    const historyText = Array.isArray(history)

      ? history

          .map((h: any) => `${h.sender}: ${h.text}`)

          .join("\n")

      : "";

    const prompt = `

${personas[personaId || "recruiter"]}

Candidate Role:

${userProfile?.targetRole || "Software Engineer"}

Experience:

${userProfile?.experienceLevel || "Entry"}

Career Goal:

${userProfile?.careerGoals || "Career Growth"}

Conversation:

${historyText}

User:

${message}

`;

    const response = await ai.models.generateContent({

      model: "gemini-flash-latest",

      contents: prompt

    });

    res.json({

      responseText: response.text

    });

  }

  catch (error: any) {

    console.error(error);

    res.status(500).json({

      error: error.message

    });

  }

});
app.post(
  ["/api/career/resume-analyzer", "/api/career/resume/analyze"],

  async (req, res) => {

    try {

      const {

        resumeText,

        jobDescription

      } = req.body;

      if (!resumeText) {

        return res.status(400).json({

          error: "Resume text is required."

        });

      }

      const ai = getGenAIClient();

      const prompt = `

Analyze this resume.

Resume

${resumeText}

Job Description

${jobDescription || "Software Engineer"}

Return ONLY JSON.

{

"resumeScore":90,

"atsScore":88,

"matchScore":85,

"executiveSummary":"",

"keyStrengths":[],

"criticalGaps":[],

"missingKeywords":[],

"grammarSuggestions":[],

"improvementTips":[],

"professionalRecommendations":[],

"bulletImprovements":[],

"atsFormattingAdvice":[]

}

`;

      const response = await ai.models.generateContent({

        model: "gemini-flash-latest",

        contents: prompt,

        config: {

          responseMimeType: "application/json"

        }

      });

      const parsed = safeJsonParse(response.text,{});

      res.json({

        analysis: parsed,

        ...parsed

      });

    }

    catch(error:any){

      console.error(error);

      res.status(500).json({

        error:"Resume analysis failed.",

        details:error.message

      });

    }

});
// ======================================================
// Interview Question Generator
// ======================================================

app.post("/api/career/interview-prep/generate-questions", async (req, res) => {

  try {

    const { roleTitle, experienceLevel } = req.body;

    const ai = getGenAIClient();

    const prompt = `
Generate 6 interview questions for a ${roleTitle || "Software Engineer"}.

Experience:
${experienceLevel || "Entry"}

Return ONLY JSON.

{
  "questions":[
    {
      "id":"1",
      "category":"Technical",
      "question":"",
      "difficulty":"Medium",
      "context":"",
      "keyCriteria":[]
    }
  ],
  "tips":[
    {
      "title":"",
      "category":"General",
      "tip":""
    }
  ]
`;

    const response = await ai.models.generateContent({

    model: "gemini-flash-latest",

      contents: prompt,

      config: {

        responseMimeType: "application/json"

      }

    });

    const parsed = safeJsonParse(response.text, {});

    res.json({

      questions: parsed.questions || [],

      tips: parsed.tips || []

    });

  }

  catch (error: any) {

    console.error(error);

    res.status(500).json({

      error: error.message

    });

  }

});


// ======================================================
// Interview Answer Evaluator
// ======================================================

app.post("/api/career/interview-prep/evaluate-answer", async (req, res) => {

  try {

    const {

      question,

      userResponse

    } = req.body;

    const ai = getGenAIClient();

    const prompt = `
Evaluate interview answer.

Question:

${question}

Answer:

${userResponse}

Return ONLY JSON.

{

"overallScore":90,

"starScore":{

"situation":20,

"task":22,

"action":24,

"result":24

},

"keyStrengths":[],

"areasToImprove":[],

"revisedKillerResponse":"",

"deliveryTips":[]

}
`;

    const response = await ai.models.generateContent({

      model: "gemini-flash-latest",

      contents: prompt,

      config: {

        responseMimeType: "application/json"

      }

    });

    const parsed = safeJsonParse(response.text, {});

    res.json(parsed);

  }

  catch (error: any) {

    console.error(error);

    res.status(500).json({

      error: error.message

    });

  }

});
// ======================================================
// Career Roadmap Generator
// ======================================================

app.post("/api/career/roadmap", async (req, res) => {

  try {

    const {

      targetRole,

      experienceLevel,

      targetIndustry,

      currentSkills

    } = req.body;

    const ai = getGenAIClient();

    const prompt = `
Create a complete career roadmap.

Target Role:
${targetRole || "Software Engineer"}

Experience:
${experienceLevel || "Entry"}

Industry:
${targetIndustry || "Technology"}

Current Skills:
${Array.isArray(currentSkills)
  ? currentSkills.join(", ")
  : currentSkills || "HTML, CSS, JavaScript"}

Return ONLY JSON.

{
  "targetRole":"",
  "industry":"",
  "readinessScore":80,
  "estimatedMonthsToGoal":12,
  "keySkillsRequired":[],
  "phases":[
    {
      "phaseTitle":"",
      "timeframe":"",
      "focusArea":"",
      "milestones":[],
      "recommendedProjects":[],
      "keyResources":[]
    }
  ]
}
`;

    const response = await ai.models.generateContent({

     model: "gemini-flash-latest",

      contents: prompt,

      config: {

        responseMimeType: "application/json"

      }

    });

    const roadmap = safeJsonParse(response.text, {});

    res.json(roadmap);

  }

  catch (error: any) {

    console.error(error);

    res.status(500).json({

      error: error.message

    });

  }

});


// ======================================================
// Salary Insights
// ======================================================

app.post("/api/career/salary-insights", async (req, res) => {

  try {

    const {

      jobTitle,

      location,

      experienceLevel,

      currentOffer

    } = req.body;

    const ai = getGenAIClient();

    const prompt = `
Provide salary insights.

Job Title:
${jobTitle}

Location:
${location}

Experience:
${experienceLevel}

Current Offer:
${currentOffer || "None"}

Return ONLY JSON.

{
  "jobTitle":"",
  "location":"",
  "experienceLevel":"",
  "baseSalaryRange":{
      "p25":0,
      "p50":0,
      "p75":0,
      "p90":0
  },
  "totalCompEstimate":0,
  "marketDemand":"",
  "keyPerksToNegotiate":[],
  "negotiationEmailTemplate":"",
  "counterScript":""
}
`;

    const response = await ai.models.generateContent({

      model: "gemini-flash-latest",

      contents: prompt,

      config: {

        responseMimeType: "application/json"

      }

    });

    const salary = safeJsonParse(response.text, {});

    res.json(salary);

  }

  catch (error: any) {

    console.error(error);

    res.status(500).json({

      error: error.message

    });

  }

});
// ======================================================
// Cover Letter Generator
// ======================================================

app.post("/api/career/cover-letter", async (req, res) => {

  try {

    const {

      applicantName,

      jobTitle,

      companyName,

      experience,

      skills,

      resumeText,

      jobDescription,

      tone

    } = req.body;

    const ai = getGenAIClient();

    const prompt = `
Write a professional cover letter.

Applicant:
${applicantName || "Candidate"}

Job Title:
${jobTitle || "Software Engineer"}

Company:
${companyName || "Company"}

Experience:
${experience || "2 years"}

Skills:
${skills || "JavaScript, React"}

Resume:
${resumeText || ""}

Job Description:
${jobDescription || ""}

Tone:
${tone || "Professional"}

Return ONLY JSON.

{

"subjectLine":"",

"greeting":"",

"openingParagraph":"",

"bodyParagraphs":[],

"highlightBullets":[],

"closingParagraph":"",

"callToActionHook":"",

"matchScore":90

}
`;

    const response = await ai.models.generateContent({

      model: "gemini-flash-latest",

      contents: prompt,

      config: {

        responseMimeType: "application/json"

      }

    });

    const parsed = safeJsonParse(response.text,{});

    res.json(parsed);

  }

  catch(error:any){

      console.error(error);

      res.status(500).json({

          error:error.message

      });

  }

});


// ======================================================
// Skill Gap Analyzer
// ======================================================

app.post("/api/career/skill-gap", async (req,res)=>{

try{

const{

targetRole,

dreamCareer,

targetIndustry,

currentSkills,

experienceLevel

}=req.body;

const ai=getGenAIClient();

const prompt=`

Analyze skill gap.

Dream Career:

${dreamCareer || targetRole || "Software Engineer"}

Industry:

${targetIndustry || "Technology"}

Current Skills:

${Array.isArray(currentSkills)
? currentSkills.join(", ")
: currentSkills || "HTML CSS JavaScript"}

Experience:

${experienceLevel || "Entry"}

Return ONLY JSON.

{

"overallMatchScore":80,

"targetRole":"",

"dreamCareer":"",

"difficultyLevel":"Intermediate",

"estimatedLearningTime":"6 Months",

"currentSkills":[],

"matchedSkills":[],

"missingSkills":[],

"criticalMissingSkills":[],

"learningResources":[],

"careerRoadmap":[],

"marketTrendsToWatch":[],

"topLearningPathways":[]

}

`;

const response=await ai.models.generateContent({

model: "gemini-flash-latest",
contents:prompt,

config:{

responseMimeType:"application/json"

}

});

const parsed=safeJsonParse(response.text,{});

res.json(parsed);

}

catch(error:any){

console.error(error);

res.status(500).json({

error:error.message

});

}

});
// ======================================================
// Study Planner
// ======================================================

app.post(
  ["/api/career/study-planner", "/api/career/study-plan/generate"],
  async (req, res) => {

    try {

      const {

        targetRole,

        studyGoal,

        hoursPerDay,

        hoursPerWeek,

        timeframeWeeks,

        focusSkills

      } = req.body;

      const ai = getGenAIClient();

      const prompt = `
Create a study plan.

Role:
${targetRole || "Software Engineer"}

Goal:
${studyGoal || "Become Job Ready"}

Hours Per Day:
${hoursPerDay || 2}

Hours Per Week:
${hoursPerWeek || 10}

Weeks:
${timeframeWeeks || 4}

Skills:
${Array.isArray(focusSkills)
  ? focusSkills.join(", ")
  : focusSkills || "React, Node.js"}

Return ONLY JSON.

{

"title":"",

"targetRole":"",

"studyGoal":"",

"hoursPerDay":2,

"hoursPerWeek":10,

"totalHoursEstimated":40,

"weeklyModules":[],

"monthlyProgress":[],

"calendarEvents":[]

}

`;

      const response = await ai.models.generateContent({

        model: "gemini-flash-latest",

        contents: prompt,

        config: {

          responseMimeType: "application/json"

        }

      });

      const parsed = safeJsonParse(response.text,{});

      res.json(parsed);

    }

    catch(error:any){

      console.error(error);

      res.status(500).json({

        error:error.message

      });

    }

});



// ======================================================
// VITE SERVER
// ======================================================

async function startServer() {

  if (process.env.NODE_ENV !== "production") {

    const vite = await createViteServer({

      server: {

        middlewareMode: true

      },

      appType: "spa"

    });

    app.use(vite.middlewares);

  }

  else {

    const dist = path.join(process.cwd(),"dist");

    app.use(express.static(dist));

    app.get("*",(req,res)=>{

      res.sendFile(path.join(dist,"index.html"));

    });

  }

  app.listen(PORT,"0.0.0.0",()=>{

    console.log(

      `🚀 CareerPilot AI running on http://localhost:${PORT}`

    );

  });

}

startServer();   