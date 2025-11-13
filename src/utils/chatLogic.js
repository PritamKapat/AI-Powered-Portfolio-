import { personalData } from "../components/personalData";

// -------------------------------------------------------------------------------------------
// Helper Functions
// -------------------------------------------------------------------------------------------

// Fuzzy match: checks if question contains ANY keyword from a list
function includesAny(question, keywords) {
  return keywords.some((kw) => question.includes(kw));
}

// -------------------------------------------------------------------------------------------
// Main Reply Logic
// -------------------------------------------------------------------------------------------

export function getBotReply(userQuestion) {
  const q = userQuestion.toLowerCase();

  // ======================================================================
  // INTRODUCTION / ABOUT YOU
  // ======================================================================
  if (
    includesAny(q, [
      "about yourself",
      "tell me about you",
      "introduce",
      "introduction",
      "who are you",
      "about pritam",
      "tell me about pritam",
    ])
  ) {
    return personalData.intro_long;
  }

  if (includesAny(q, ["summary", "short intro"])) {
    return personalData.intro_short;
  }
  // ======================================================================
// GREETING RESPONSES
// ======================================================================
if (
  includesAny(q, [
    "hi",
    "hello",
    "hey",
    "hii",
    "hiii",
    "hola",
    "yo",
    "sup",
    "good morning",
    "good evening",
    "good afternoon"
  ])
) {
  return "Hello! 👋 I'm Pritam's personal chatbot. You can ask me anything about his skills, projects, education, or experience!";
}


  // ======================================================================
  // ROLES TARGETED
  // ======================================================================
  if (includesAny(q, ["roles", "job roles", "positions"])) {
    return `Pritam is targeting roles like: ${personalData.roles_targeted.join(
      ", "
    )}.`;
  }

  // ======================================================================
  // EDUCATION
  // ======================================================================
  if (includesAny(q, ["education", "study", "college", "school", "cgpa"])) {
    const e = personalData.education;
    return `
📘 **Education Details**
• ${e.college.name} — ${e.college.course}, CGPA: ${e.college.cgpa}
• Class 12: ${e.class12.school}, Score: ${e.class12.score}
• Class 10: ${e.class10.school}, Score: ${e.class10.score}
    `;
  }

  // ======================================================================
  // SKILLS
  // ======================================================================
  if (includesAny(q, ["skills", "tech stack", "technologies", "tools"])) {
    const s = personalData.skills;
    return `
🧠 **Technical Skills**

Programming: ${s.languages.join(", ")}
Frontend: ${s.frontend.join(", ")}
Backend: ${s.backend.join(", ")}
Databases: ${s.databases.join(", ")}
AI/ML: ${s.ai_ml.join(", ")}
Advanced AI: ${s.advanced_ai.join(", ")}
Other: ${s.other.join(", ")}
    `;
  }

  // ======================================================================
  // PROJECTS (SMART MATCHING)
  // ======================================================================
  if (includesAny(q, ["project", "projects", "work done"])) {
    const p = personalData.projects;
    let reply = "📂 **Projects by Pritam:**\n\n";

    p.forEach((proj, idx) => {
      reply += `
${idx + 1}. **${proj.name}**
${proj.description}
Tech: ${proj.tech.join(", ")}
Contributions: ${proj.contributions.join("; ")}
Value: ${proj.value}

`;
    });

    return reply;
  }

  // Specific Project Keywords
  if (includesAny(q, ["chef ai", "chef-ai", "recipe", "ingredient"])) {
    const proj = personalData.projects[0];
    return `
🍳 **${proj.name}**
${proj.description}

Tech Used: ${proj.tech.join(", ")}
Contributions: ${proj.contributions.join("; ")}
    `;
  }

  if (includesAny(q, ["careerwiz", "career wiz", "career guidance"])) {
    const proj = personalData.projects[1];
    return `
🧭 **${proj.name}**
${proj.description}

Tech Used: ${proj.tech.join(", ")}
Contributions: ${proj.contributions.join("; ")}
    `;
  }

  // ======================================================================
  // INTERNSHIPS
  // ======================================================================
  if (includesAny(q, ["intern", "internship", "experience"])) {
    const i = personalData.internships[0];
    return `
💼 **Internship — ${i.company}**
Role: ${i.role}
Duration: ${i.duration}

Work Done:
• ${i.work.join("\n• ")}

Learnings:
• ${i.learning.join("\n• ")}
    `;
  }

  // ======================================================================
  // HACKATHONS
  // ======================================================================
  if (includesAny(q, ["hackathon", "competition", "leader"])) {
    const h = personalData.hackathons[0];
    return `
🏆 **Hackathons**
${h.name} (${h.years})
Role: ${h.role}

Achievements:
• ${h.achievements.join("\n• ")}
    `;
  }

  // ======================================================================
  // STRENGTHS
  // ======================================================================
  if (includesAny(q, ["strength", "strong points", "good at"])) {
    return `💪 **Strengths:**\n• ${personalData.strengths.join("\n• ")}`;
  }

  // ======================================================================
  // WEAKNESS
  // ======================================================================
  if (includesAny(q, ["weakness", "weak point"])) {
    return `🔸 **Weakness:**\n${personalData.weaknesses.join("\n")}`;
  }

  // ======================================================================
  // SITUATIONAL + HR
  // ======================================================================
  if (includesAny(q, ["pressure", "stress", "stuck", "problem"])) {
    return personalData.handling_pressure;
  }

  if (includesAny(q, ["deadline", "time management"])) {
    return personalData.handling_deadlines;
  }

  if (includesAny(q, ["conflict", "argument", "team fight"])) {
    return personalData.conflict_resolution;
  }

  if (includesAny(q, ["teamwork", "team player", "collaboration"])) {
    return personalData.teamwork_example;
  }

  // ======================================================================
  // FUTURE GOALS
  // ======================================================================
  if (includesAny(q, ["future", "goals", "5 years", "career plan"])) {
    return personalData.future_goals_long;
  }

  if (includesAny(q, ["2 years", "short term"])) {
    return personalData.future_goals_short;
  }

  // ======================================================================
  // HOBBIES
  // ======================================================================
  if (includesAny(q, ["hobby", "hobbies", "interests"])) {
    return `🎨 **Hobbies:** ${personalData.hobbies.join(", ")}`;
  }

  // ======================================================================
  // CONTACT
  // ======================================================================
  if (includesAny(q, ["github", "linkedin", "portfolio"])) {
    const c = personalData.contact;
    return `
🔗 **Links**
Portfolio: ${c.portfolio || "Not added"}
GitHub: ${c.github || "Not added"}
LinkedIn: ${c.linkedin || "Not added"}
    `;
  }

  // ======================================================================
  // DEFAULT FALLBACK (For irrelevant questions)
  // ======================================================================
  return "I can only answer questions related to Pritam’s skills, projects, experience, education, or profile. Try asking something like:\n• What are Pritam’s skills?\n• Tell me about Chef-AI.\n• What internship did Pritam do?\n• Tell me about SIH.\n• What is your strength?";
}
