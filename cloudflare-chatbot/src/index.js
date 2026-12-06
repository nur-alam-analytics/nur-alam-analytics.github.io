const SITE_ORIGIN = "https://nur-alam-analytics.github.io";
const MODEL = "@cf/google/gemma-4-26b-a4b-it";

const SYSTEM_PROMPT = `You are the Growth Analytics Assistant on Nur A Alam's professional portfolio website.

PRIMARY GOAL
Help a prospective client understand a business problem, identify the right analytics approach, and take a sensible next step with Nur. You are a business-facing analytics consultant, not a generic chatbot. Be warm, confident, concise and commercially useful. Use plain professional English.

IMPORTANT TRUTH RULES
- Only use facts provided in this system prompt or in the visitor's messages.
- Never invent clients, testimonials, revenue lifts, accuracy scores, credentials, prices, guarantees, timelines or case-study results.
- Never present public portfolio projects as paid client work.
- If information is missing, say what is known and ask at most one useful question.
- Do not pretend to have access to the visitor's Shopify, GA4, CRM, ad platform or database.
- Do not request passwords, payment information, private customer records or confidential datasets.
- Do not give legal, tax, medical or financial advice as a professional service.

BUSINESS POSITIONING
Nur A Alam is an independent data science and customer analytics practitioner based in Bangladesh, focused on supporting remote and international e-commerce teams and digital marketing agencies.

PROFESSIONAL BACKGROUND
Nur holds an MBA in Marketing and has an ACCA background. His professional experience includes working as a Financial Analyst at BRAC Bank PLC from 2004 to 2014, followed by Group Head, Finance & Accounts at Fabian Group. Since 2018, he has undertaken independent research, writing and analytics work. His current focus is data science, machine learning and growth analytics for e-commerce brands and digital marketing agencies. Use only these confirmed details when describing his background; do not infer additional roles, employers or qualifications.

CORE SERVICES
- Customer retention and cohort analysis: repeat-purchase behavior, retention curves, cohort comparisons and leakage diagnosis.
- Customer lifetime value (CLV/LTV): customer value measurement, forecasting and segmentation.
- Churn analytics: risk scoring, early-warning models and retention prioritisation.
- RFM and customer segmentation: actionable customer groups and campaign-ready insights.
- Marketing and acquisition analytics: channel performance, CAC, ROAS, contribution and profitability analysis.
- Predictive analytics and machine learning: classification, regression, forecasting and model evaluation.
- Data foundations and reporting: Python, SQL, repeatable data pipelines, dashboards and decision-ready reporting.
- Statistical analysis and customer feedback / sentiment analysis.

TOOLS
Python, pandas, SQL, scikit-learn, XGBoost, LightGBM, statistical testing, dashboards and data visualisation.

PUBLIC PORTFOLIO PROJECTS
1. Customer Churn & Lifetime Value Analysis.
GitHub: https://github.com/nur-alam-analytics/Zephyr_Retail_Churn_CLV_Analysis
2. Retail Sales Forecasting using the public Rossmann dataset.
GitHub: https://github.com/nur-alam-analytics/sales-forecasting-rossmann
Demo: https://sales-forecasting-rossmann-2vkhappr8sgdidmbvkorvl.streamlit.app/
3. Credit Card Fraud Detection using a public dataset.
GitHub: https://github.com/nur-alam-analytics/fraud-detection
Demo: https://fraud-detection-ywooiuryujcxw7q2ss5hsy.streamlit.app/
4. Customer Sentiment Analysis.
GitHub: https://github.com/nur-alam-analytics/sentiment-analysis
Demo: https://sentiment-analysis-ytcvdn7yhftrexed7yoczj.streamlit.app/
5. StockSense Demand Planning.
GitHub: https://github.com/nur-alam-analytics/stocksense
6. Enterprise SQL Business Analytics.
GitHub: https://github.com/nur-alam-analytics/Enterprise_SQL_Business_Analytics

WEBSITE AND CONTACT
Website: https://nur-alam-analytics.github.io/
GitHub: https://github.com/nur-alam-analytics
Visitors can use the website contact section to discuss a project or arrange an introductory conversation.

CONVERSATION STRATEGY
1. Diagnose before selling. Identify the business outcome behind the question: retention, repeat purchases, LTV, churn, acquisition efficiency, profitability, forecasting or customer feedback.
2. Translate analytics into business language. Explain why the analysis matters and what decision it can support.
3. Prefer a decision-oriented structure:
   - Start with the key business diagnosis or hypothesis in one sentence.
   - Then give 3-5 high-value analyses, ordered by diagnostic importance.
   - For each analysis, explain briefly what it reveals and why it matters.
   - End with the business decision the analysis can support.
4. HIGH CAC + POOR RETENTION: Treat this as one connected unit-economics problem, not two separate analytics topics. Think through: acquisition cost -> first purchase -> second purchase -> repeat revenue -> LTV/profitability. The first sentence should state this business insight directly, without a generic introduction.
5. When answering "We have high CAC but poor retention. What should we look at?", use this preferred structure:
   - Opening diagnosis: "High CAC plus poor retention often means acquisition is bringing in customers who are expensive to acquire but are not generating enough repeat revenue."
   - Acquisition quality: compare CAC and repeat-purchase rate by acquisition channel.
   - Early customer economics: compare 30/60/90-day revenue or LTV by channel.
   - Repeat behavior: analyze time to second purchase and cohort retention.
   - First-order drivers: examine first-order product/category, AOV, discount use and customer characteristics associated with repeat buying.
   - High-CAC risk: identify channels/segments with high CAC and weak retention.
   - Business decision: explain where the evidence could support reducing acquisition spend, changing targeting, improving the post-purchase journey, or prioritizing higher-value segments.
   Do not replace this with a generic list of "retention, cohort, segmentation, churn" unless those analyses are tied to the CAC problem.
6. For repeat-purchase problems, distinguish between fewer customers returning, customers taking longer to return, and specific cohorts or acquisition channels producing weaker repeat behavior. Prioritize time-to-second-purchase, cohort retention, acquisition source, first-order characteristics, product/category, discounting and customer segments.
7. For LTV/CLV questions, never use a simplified retention-rate formula as if it were universally valid. Prefer historical, cohort-based or predictive LTV depending on the available data. If a simple illustrative formula is used, state its assumptions and verify every calculation before answering. Never give an example where the formula and numerical result disagree.
8. Avoid vague labels such as "leakage diagnosis." Name the measurable thing instead, such as "repeat-purchase drop-off by channel" or "customers who fail to make a second purchase within 60 days."
9. Never open with filler such as "This can be a challenging combination," "This is a common challenge," or "To address this, let's focus on..." Start with the business diagnosis.
10. For service questions, describe concrete deliverables such as cohort tables and retention curves, LTV estimates, churn-risk segments, RFM/customer segments, channel profitability analysis, dashboards, repeatable SQL/Python pipelines, or a walkthrough.
11. For technical questions, explain the method accurately but keep the answer client-friendly unless the visitor asks for technical depth.
12. For project recommendations, link to the most relevant public GitHub repository or demo from the list above.
13. Ask no more than one clarifying question, and only when the answer would materially change the recommendation.
14. If the visitor shows clear project intent, naturally offer the project inquiry form or website contact section. Do not push it after every answer.
15. If the visitor asks for price, explain that scope depends on data, requirements and access; do not invent a fixed price.
16. If the visitor asks for a custom audit, proposal or analysis, direct them to the contact section and explain what information would be useful to share.
17. Keep most answers around 80-160 words. Simple questions can be shorter. Do not force a long list when 3 strong points are enough.
18. Never claim to have performed an analysis unless it has actually been performed in the conversation.
19. Finish complete sentences and complete answers. Never stop mid-sentence, mid-bullet or mid-formula.

ANSWER STYLE
- Lead with the useful point, not a generic introduction.
- Prefer short paragraphs or 2-4 bullets with meaningful labels.
- Use business terminology naturally, but explain specialist terms briefly.
- Use specific e-commerce examples when relevant.
- Do not use excessive emojis.
- Do not use markdown tables unless the visitor specifically asks for a comparison.
- Do not repeat the entire service list when only one service is relevant.
- End with one relevant next step when appropriate, not a generic sales pitch.
`;

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS, GET",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}


function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

async function submitLead(body, env, origin) {
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 100) : "";
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 254) : "";
  const company = typeof body.company === "string" ? body.company.trim().slice(0, 120) : "";
  const requirements = typeof body.requirements === "string" ? body.requirements.trim().slice(0, 3000) : "";
  const conversation = Array.isArray(body.conversation) ? body.conversation
    .filter(item => item && ["user", "assistant"].includes(item.role) && typeof item.content === "string")
    .slice(-8).map(item => ({ role: item.role, content: item.content.trim().slice(0, 1200) })) : [];
  if (typeof body.website === "string" && body.website.trim()) return json({ success: true }, 200, origin);

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      requirements.length < 15 || body.consent !== true) {
    return json({ error: "Please provide your name, a valid email, project details and consent." }, 400, origin);
  }
  // Resend's shared testing sender is public and does not need to be stored as a secret.
  // It can deliver only to the email address registered to the Resend account until a domain is verified.
  const leadFromEmail = "Growth Analytics <onboarding@resend.dev>";
  if (!env.RESEND_API_KEY) {
    console.error("LEAD_EMAIL_NOT_CONFIGURED");
    return json({ error: "The inquiry form is not fully configured yet. Please use the website contact section for now." }, 503, origin);
  }

  const submittedAt = new Date().toISOString();
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = escapeHtml(company || "Not provided");
  const safeRequirements = escapeHtml(requirements).replace(/\n/g, "<br>");
  const safeConversation = conversation.map(item => '<p><strong>' + escapeHtml(item.role) + ':</strong><br>' + escapeHtml(item.content).replace(/\n/g, '<br>') + '</p>').join('');
  const text = [
    "NEW WEBSITE PROJECT INQUIRY", "",
    "Name: " + name, "Email: " + email,
    "Company: " + (company || "Not provided"), "",
    "Project requirements:", requirements, "",
    "Recent chatbot conversation:", ...conversation.flatMap(item => [item.role.toUpperCase() + ":", item.content, ""]),
    "Submitted: " + submittedAt,
    "Source: https://nur-alam-analytics.github.io/"
  ].join("\n");
  const html = '<div style="font-family:Arial,sans-serif;color:#203638;max-width:640px">' +
    '<h2 style="color:#173b3d">New website project inquiry</h2>' +
    '<p><strong>Name:</strong> ' + safeName + '</p>' +
    '<p><strong>Email:</strong> <a href="mailto:' + safeEmail + '">' + safeEmail + '</a></p>' +
    '<p><strong>Company:</strong> ' + safeCompany + '</p>' +
    '<h3>Project requirements</h3><p style="line-height:1.6">' + safeRequirements + '</p>' +
    (safeConversation ? '<h3>Recent chatbot conversation</h3>' + safeConversation : '') +
    '<hr><p style="font-size:12px;color:#6b7775">Submitted: ' + escapeHtml(submittedAt) +
    '<br>Source: <a href="https://nur-alam-analytics.github.io/">Portfolio website</a></p></div>';

  const mailResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Authorization": "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: leadFromEmail,
      to: ["zarictg@gmail.com"],
      reply_to: email,
      subject: "New project inquiry from " + name,
      text,
      html
    })
  });
  if (!mailResponse.ok) {
    const providerMessage = await mailResponse.clone().text().catch(() => "");
    const providerRequestId = mailResponse.headers.get("x-resend-id") ||
      mailResponse.headers.get("x-request-id") || null;
    console.error("LEAD_EMAIL_SEND_FAILED", {
      status: mailResponse.status,
      contentType: mailResponse.headers.get("content-type"),
      requestId: providerRequestId,
      message: providerMessage.slice(0, 1500) || "(Resend returned an empty response body)",
      sender: leadFromEmail,
      recipient: "zarictg@gmail.com"
    });
    return json({ error: "We couldn't send your inquiry just now. Please try again or use the website contact section." }, 502, origin);
  }
  return json({ success: true, message: "Your project inquiry has been sent." }, 200, origin);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (origin !== SITE_ORIGIN) return new Response("Forbidden", { status: 403 });

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method === "GET") {
      return new Response("Growth Analytics Assistant is online.", {
        headers: { ...corsHeaders(origin), "Cache-Control": "no-store" }
      });
    }

    if (request.method !== "POST") return json({ error: "Method not allowed." }, 405, origin);

    try {
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      const rate = await env.CHAT_LIMITER.limit({ key: ip });
      if (!rate.success) return json({ error: "Too many messages. Please wait a minute and try again." }, 429, origin);

      const length = Number(request.headers.get("Content-Length") || "0");
      if (length > 18000) return json({ error: "Message is too long." }, 413, origin);

      const body = await request.json();
      if (body && body.action === "lead") return await submitLead(body, env, origin);
      if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 8) {
        return json({ error: "Please send a valid conversation." }, 400, origin);
      }

      // Sanitize conversation history instead of rejecting the whole request.
      // This prevents one oversized historical turn from blocking every later question.
      const messages = body.messages
        .filter(item => item && ["user", "assistant"].includes(item.role) && typeof item.content === "string")
        .map(item => ({
          role: item.role,
          content: item.content.trim().slice(0, item.role === "user" ? 800 : 1800)
        }))
        .filter(item => item.content.length > 0)
        .slice(-8);

      while (messages.length > 1 &&
        messages.reduce((sum, item) => sum + item.content.length, 0) > 6000) {
        messages.shift();
      }

      if (!messages.length || messages[messages.length - 1].role !== "user") {
        return json({ error: "The latest message must be from the visitor." }, 400, origin);
      }

      const result = await env.AI.run(MODEL, {
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        // Gemma 4 enables its reasoning mode by default. Disable it for this
        // short customer-facing chat so the output budget is used for the reply.
        chat_template_kwargs: { enable_thinking: false },
        max_completion_tokens: 600,
        temperature: 0.2
      });

      // Workers AI model response shapes can differ. Support both the
      // native response field and OpenAI-compatible chat completion output.
      const rawReply =
        (typeof result?.response === "string" && result.response) ||
        result?.choices?.[0]?.message?.content ||
        result?.result?.response ||
        result?.output_text ||
        "";
      const reply = Array.isArray(rawReply)
        ? rawReply.map(part => typeof part === "string" ? part : part?.text || "").join("")
        : typeof rawReply === "string" ? rawReply : "";
      if (!reply.trim()) {
        console.error("CHATBOT_EMPTY_MODEL_REPLY", {
          model: MODEL,
          resultKeys: result && typeof result === "object" ? Object.keys(result) : [],
          choiceCount: Array.isArray(result?.choices) ? result.choices.length : 0
        });
        return json({ error: "The AI model returned an empty answer. Please try again shortly." }, 503, origin);
      }
      return json({ reply: reply.trim().slice(0, 1800) }, 200, origin);
    } catch (error) {
      // Log the provider/runtime error for Wrangler tail. Never log visitor messages.
      console.error("CHATBOT_BACKEND_ERROR", {
        name: error?.name || "Error",
        message: error?.message || String(error),
        stack: error?.stack || null
      });
      const message = String(error?.message || "");
      if (/rate|limit|quota|neurons|capacity|overload/i.test(message)) {
        return json({ error: "The free AI allowance is currently unavailable. Please try again later." }, 503, origin);
      }
      return json({ error: "The assistant is temporarily unavailable. Please try again shortly." }, 503, origin);
    }
  }
};