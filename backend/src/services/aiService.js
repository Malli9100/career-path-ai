import { env } from '../config/env.js';

/**
 * Modular AI Service.
 * Uses AI_API_KEY from environment variables when available (Gemini or OpenAI-compatible).
 * Gracefully falls back to deterministic, structured educational assistance so the
 * platform remains 100% functional even without external AI API connectivity.
 */
async function callExternalAI(prompt) {
  if (!env.aiApiKey) {
    return null;
  }

  try {
    if (env.aiProvider === 'openai') {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${env.aiApiKey}`,
        },
        body: JSON.stringify({
          model: env.aiModel || 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content:
                'You are CareerPath AI, a concise, encouraging technical and competitive exam mentor for Indian B.Tech students and graduates.',
            },
            { role: 'user', content: prompt },
          ],
          temperature: 0.4,
        }),
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data?.choices?.[0]?.message?.content?.trim() || null;
    }

    // Default: Google Gemini REST API
    const model = env.aiModel || 'gemini-2.5-flash';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
      env.aiApiKey
    )}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
  } catch {
    return null;
  }
}

export async function generateWeakTopicExplanation({
  topicName,
  targetName,
  educationLevel,
  accuracyPercentage,
  material,
}) {
  const prompt = `A ${educationLevel} student preparing for ${targetName} scored ${accuracyPercentage}% in "${topicName}".
Provide a beginner-friendly, structured recovery explanation with:
1. Simple concept summary
2. Real-world analogy/example
3. 3 common mistakes to avoid
4. 2 quick interview/exam tips. Keep it concise under 250 words.`;

  const aiText = await callExternalAI(prompt);
  if (aiText) {
    return {
      source: 'ai',
      explanation: aiText,
    };
  }

  // Structured deterministic fallback using database learning material
  const summary = material?.summary
    ? material.summary
    : `${topicName} is a foundational pillar for ${targetName}. Mastering its core definitions and edge cases directly boosts both quiz accuracy and interview confidence.`;
  const example = material?.realWorldExamples?.[0]
    ? material.realWorldExamples[0]
    : `Think of ${topicName} like organizing a high-traffic workflow where choosing the right structure or rule eliminates bottlenecks.`;
  const takeaways = material?.keyTakeaways?.length
    ? material.keyTakeaways
    : [
        `Focus on core fundamentals of ${topicName} before memorizing shortcuts.`,
        `Trace at least 3 worked examples step-by-step.`,
        `Retake a Weak-Topic Recovery Quiz after reviewing this guide.`,
      ];

  return {
    source: 'curated_fallback',
    explanation: [
      `### Recovery Guide: ${topicName} (${targetName})`,
      `**Why focus here:** Your current score is ${accuracyPercentage}%. Building clarity here will lift your overall readiness.`,
      `**Concept Overview:** ${summary}`,
      `**Real-World Example:** ${example}`,
      `**Actionable Steps:**\n${takeaways.map((t) => `- ${t}`).join('\n')}`,
    ].join('\n\n'),
  };
}

export async function evaluateInterviewAnswer({
  question,
  sampleAnswer,
  keyPoints = [],
  userAnswer,
  roleName,
}) {
  const trimmed = (userAnswer || '').trim();
  if (trimmed.length < 10) {
    return {
      source: 'rule_engine',
      score: 20,
      verdict: 'Too Brief',
      strengths: [],
      improvements: [
        'Your answer is too short for an interview setting. Aim for 3-5 clear sentences covering the definition, how it works, and a practical example.',
      ],
      feedback:
        'Provide a more complete explanation including core terminology and a real-world example.',
    };
  }

  const prompt = `Evaluate this mock interview answer for a ${roleName} candidate.
Question: ${question}
Reference Key Points: ${keyPoints.join('; ')}
Candidate Answer: ${trimmed}

Return valid JSON only with keys: score (0-100 integer), verdict (short phrase), strengths (array of strings), improvements (array of strings), feedback (2 sentences).`;

  const aiRaw = await callExternalAI(prompt);
  if (aiRaw) {
    try {
      const jsonMatch = aiRaw.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        if (typeof parsed.score === 'number') {
          return {
            source: 'ai',
            score: Math.max(0, Math.min(100, Math.round(parsed.score))),
            verdict: parsed.verdict || 'Evaluated',
            strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
            improvements: Array.isArray(parsed.improvements) ? parsed.improvements : [],
            feedback: parsed.feedback || 'Good effort! Review the sample answer for extra polish.',
          };
        }
      }
    } catch {
      // Fall through to deterministic evaluator
    }
  }

  // Deterministic keyword & structure evaluation fallback
  const lowerAnswer = trimmed.toLowerCase();
  const matchedPoints = [];
  const missedPoints = [];

  for (const kp of keyPoints) {
    const words = kp
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 3);
    const hits = words.filter((w) => lowerAnswer.includes(w));
    if (words.length > 0 && hits.length >= Math.max(1, Math.floor(words.length * 0.4))) {
      matchedPoints.push(kp);
    } else {
      missedPoints.push(kp);
    }
  }

  const coverageRatio =
    keyPoints.length > 0 ? matchedPoints.length / keyPoints.length : 0.6;
  const lengthBonus = Math.min(20, Math.floor(trimmed.split(/\s+/).length / 3));
  const score = Math.min(98, Math.max(35, Math.round(coverageRatio * 75 + lengthBonus)));

  const verdict =
    score >= 80 ? 'Strong Answer' : score >= 60 ? 'Good Foundation' : 'Needs More Depth';

  const strengths = matchedPoints.length
    ? matchedPoints.map((p) => `Covered key concept: ${p}`)
    : ['Clear attempt at structuring an explanation.'];

  const improvements = missedPoints.length
    ? missedPoints.map((p) => `Consider mentioning: ${p}`)
    : ['Include a concrete project or production example to make your answer stand out.'];

  return {
    source: 'rule_engine',
    score,
    verdict,
    strengths,
    improvements,
    feedback:
      score >= 75
        ? 'Well-articulated response covering the major technical points. Adding a brief real-world example will make it interview-ready.'
        : 'You have a starting direction, but a few core points from the expected answer are missing. Compare with the sample answer below and try again.',
    sampleAnswerPreview: sampleAnswer,
  };
}

export async function generateStudyPlanAdvice({ user, progress, weakTopics }) {
  const weakList = weakTopics.map((w) => `${w.topicName} (${w.accuracyPercentage}%)`).join(', ');
  const goalName = user.selectedCareerGoal?.targetName || 'Career Preparation';

  const prompt = `Create a concise 3-bullet personalized study recommendation for a ${user.educationLevel} student targeting ${goalName}. Average score: ${progress?.averageScore || 0}%. Weak topics: ${weakList || 'None identified yet'}.`;

  const aiText = await callExternalAI(prompt);
  if (aiText) {
    return { source: 'ai', advice: aiText };
  }

  if (weakTopics.length > 0) {
    return {
      source: 'curated_fallback',
      advice: [
        `1. Prioritize your weak topics (${weakList}) using the Learning Resources tab for 20 minutes today.`,
        `2. Take a targeted Weak-Topic Recovery Quiz right after reading to verify retention above 75%.`,
        `3. Practice 2 Mock Interview questions for ${goalName} to turn conceptual knowledge into clear spoken answers.`,
      ].join('\n'),
    };
  }

  return {
    source: 'curated_fallback',
    advice: [
      `1. Take a full 10-question ${goalName} quiz to benchmark your current topic strengths.`,
      `2. Review any YELLOW (50-74%) topics using real-world examples in Learning Resources.`,
      `3. Complete 1 Technical + 1 HR mock interview question daily to build consistency.`,
    ].join('\n'),
  };
}
