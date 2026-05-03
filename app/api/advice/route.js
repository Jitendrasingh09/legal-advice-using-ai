import { NextResponse } from 'next/server'

function buildFallbackAdvice({ practiceArea, matterType, evidenceType, facts, question }) {
  return {
    overview:
      `The matter is framed as ${practiceArea.toLowerCase()} with a ${matterType.replaceAll('-', ' ')} focus. ` +
      `Evidence focus: ${evidenceType || 'Not specified'}. Facts: ${facts || 'Not provided'}. Legal question: ${question || 'Not specified'}. ` +
      `Based on the facts provided, the immediate task is to isolate the liberty, fairness, and procedure issues before moving to any final merits view.`,
    relevantLaw: [
      `Case facts: ${facts}`,
      `Legal question: ${question}`,
      `Evidence focus: ${evidenceType}`,
      'Check the current criminal procedure path, custody timeline, and any statutory limitation or notice requirements before filing.',
    ],
    constitutionalPoints: [
      'Article 14 if the process appears arbitrary or unevenly applied',
      'Article 21 where liberty, dignity, or fair procedure are affected',
      'Article 22 if arrest, detention, or access to counsel is at issue',
    ],
    humanRightsNotes: [
      'Assess whether the facts point to arbitrary detention or coercive state action',
      'Check access to counsel, medical treatment, and dignity safeguards',
      'Consider proportionality and necessity before any restrictive action is defended',
    ],
    nextSteps: [
      'Collect dates, custody orders, remand history, and the first document that triggered state action.',
      'Separate factual disputes from pure legal issues so the brief stays court-ready.',
      'Verify the latest statute, amendment, and jurisdiction-specific practice note before relying on the draft.',
    ],
    clarifyingQuestions: [
      'What is the procedural stage and the forum?',
      'Are there arrest, remand, medical, or access-to-counsel records?',
    ],
    caution:
      'This brief is generated using fallback logic due to API limitations. It is informational only and should be validated against current authorities, local rules, verified legal research, and senior counsel input.',
    isGenerated: false,
  }
}

async function generateModelAdvice(payload) {
  const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY || process.env.GOOGLE_API_KEY

  if (!apiKey) {
    return null
  }

  const configuredModel = process.env.GEMINI_MODEL
  const modelCandidates = [
    configuredModel,
    'gemini-2.5-flash',
    'gemini-1.5-flash',
  ].filter(Boolean)

  const schemaPrompt = `You are a legal research assistant for Indian lawyers.
Return valid JSON only using this exact schema:
{
  "overview": string,
  "relevantLaw": string[],
  "constitutionalPoints": string[],
  "humanRightsNotes": string[],
  "nextSteps": string[],
  "clarifyingQuestions": string[],
  "caution": string
}

Requirements:
- Focus on Indian criminal law, constitutional law, and human rights analysis.
- Keep output neutral and practical.
- Do not claim to be a lawyer.
- Prefer issue-spotting and procedural guidance.
- If facts are incomplete, mention missing information in overview.`

  const userPrompt = `Matter type: ${payload.matterType}
Practice area: ${payload.practiceArea}
Evidence focus: ${payload.evidenceType}
Facts: ${payload.facts}
Question: ${payload.question}`

  let lastError = null
  let parsed = null

  for (const modelName of modelCandidates) {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          systemInstruction: {
            role: 'system',
            parts: [{ text: schemaPrompt }],
          },
          generationConfig: {
            temperature: 0.3,
            responseMimeType: 'application/json',
          },
        }),
      },
    )

    if (!response.ok) {
      let apiErrorDetails = ''
      try {
        const errorPayload = await response.json()
        apiErrorDetails = errorPayload?.error?.message || JSON.stringify(errorPayload)
      } catch {
        apiErrorDetails = await response.text()
      }

      lastError = `Gemini API error (${modelName}): ${response.status} ${response.statusText}${apiErrorDetails ? ` - ${apiErrorDetails}` : ''}`
      continue
    }

    const result = await response.json()
    const text = result?.candidates?.[0]?.content?.parts?.[0]?.text

    if (!text) {
      lastError = `Gemini API error (${modelName}): The model returned no text.`
      continue
    }

    try {
      parsed = JSON.parse(text)
      break
    } catch {
      lastError = `Gemini API error (${modelName}): Invalid JSON returned.`
    }
  }

  if (!parsed) {
    throw new Error(lastError || 'Gemini API error: all configured models failed.')
  }

  return {
    overview: parsed.overview,
    relevantLaw: Array.isArray(parsed.relevantLaw) ? parsed.relevantLaw : [],
    constitutionalPoints: Array.isArray(parsed.constitutionalPoints) ? parsed.constitutionalPoints : [],
    humanRightsNotes: Array.isArray(parsed.humanRightsNotes) ? parsed.humanRightsNotes : [],
    nextSteps: Array.isArray(parsed.nextSteps) ? parsed.nextSteps : [],
    clarifyingQuestions: Array.isArray(parsed.clarifyingQuestions) ? parsed.clarifyingQuestions : [],
    caution: parsed.caution,
  }
}

export async function POST(request) {
  let normalizedPayload = null
  
  try {
    const payload = await request.json()
    normalizedPayload = {
      practiceArea: String(payload.practiceArea || 'General legal analysis'),
      matterType: String(payload.matterType || 'criminal-defense'),
      evidenceType: String(payload.evidenceType || 'Not specified'),
      facts: String(payload.facts || '').trim(),
      question: String(payload.question || '').trim(),
    }

    if (!normalizedPayload.facts || !normalizedPayload.question) {
      return NextResponse.json({ error: 'Facts and question are required.' }, { status: 400 })
    }

    const modelAdvice = await generateModelAdvice(normalizedPayload)

    if (modelAdvice) {
      return NextResponse.json(modelAdvice)
    }

    return NextResponse.json(buildFallbackAdvice(normalizedPayload))
  } catch (error) {
    const fallbackPayload = normalizedPayload || {
      practiceArea: 'General legal analysis',
      matterType: 'criminal-defense',
      evidenceType: 'Not specified',
      facts: 'Unable to process - see error message',
      question: 'Unable to process',
    }
    
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unable to generate legal brief.',
        ...buildFallbackAdvice(fallbackPayload),
      },
      { status: 200 },
    )
  }
}