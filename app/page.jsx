'use client'

import { useState } from 'react'

const practiceAreas = [
  'Bail, arrest, and custody',
  'Criminal procedure strategy',
  'Article 21 and due process',
  'Human rights and dignity concerns',
  'Victim rights and remedies',
  'Code of Civil Procedure'
]

const evidenceTypes = [
  'First information report',
  'Witness statement',
  'Bail hearing note',
  'Custody order',
  'Constitutional challenge',
]

function formatReportDate() {
  return new Date().toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function formatAdviceSections(advice, caseDetails) {
  return {
    generatedAt: formatReportDate(),
    caseDetails,
    advice,
  }
}

function formatReportContent(format, advice, caseDetails) {
  const generatedAt = formatReportDate()
  const payload = formatAdviceSections(advice, caseDetails)

  if (format === 'json') {
    return JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        matterDetails: payload.caseDetails,
        analysis: payload.advice,
        disclaimer: {
          type: 'AI-assisted legal research',
          purpose: 'Informational and research use only',
          notLegalAdvice: true,
          requiresVerification: 'All authorities must be verified against current legal databases',
        },
      },
      null,
      2,
    )
  }

  if (format === 'markdown') {
    return `# Legal Research Memorandum

**Generated:** ${generatedAt}  
**Matter Type:** ${payload.caseDetails.matterType}  
**Practice Area:** ${payload.caseDetails.practiceArea}  
**Evidence Type:** ${payload.caseDetails.evidenceType}

## Executive Summary

${payload.advice.overview}

## Case Facts

${payload.caseDetails.facts}

## Legal Question

${payload.caseDetails.question}

## Relevant Legal Framework

${payload.advice.relevantLaw.map((item, idx) => `${idx + 1}. ${item}`).join('\n\n')}

## Constitutional Protections and Safeguards

Under the Constitution of India:

${payload.advice.constitutionalPoints.map((item, idx) => `${idx + 1}. ${item}`).join('\n\n')}

## Human Rights and Dignity Considerations

${payload.advice.humanRightsNotes.map((item, idx) => `${idx + 1}. ${item}`).join('\n\n')}

## Recommended Next Steps

${payload.advice.nextSteps.map((item, idx) => `${idx + 1}. ${item}`).join('\n\n')}

## Clarifying Questions

${payload.advice.clarifyingQuestions.map((item, idx) => `${idx + 1}. ${item}`).join('\n\n')}

---

## Disclaimer

${payload.advice.caution}

**This document is:**
- AI-assisted legal research, not legal advice
- For informational purposes only
- Without any warranty of accuracy or completeness
- Subject to verification against authoritative sources

---

**Confidentiality Notice:** This memorandum contains legally privileged and confidential information.

*Generated: ${generatedAt}*
`
  }

  return `═══════════════════════════════════════════════════════════════════════════════
                        LEGAL RESEARCH MEMORANDUM
              (For Private Legal Advice and Research Purposes Only)
═══════════════════════════════════════════════════════════════════════════════

Generated: ${generatedAt}
Matter Type: ${payload.caseDetails.matterType}
Practice Area: ${payload.caseDetails.practiceArea}
Evidence Type: ${payload.caseDetails.evidenceType}

───────────────────────────────────────────────────────────────────────────────
EXECUTIVE SUMMARY
───────────────────────────────────────────────────────────────────────────────

${payload.advice.overview}

───────────────────────────────────────────────────────────────────────────────
CASE FACTS
───────────────────────────────────────────────────────────────────────────────

${payload.caseDetails.facts}

───────────────────────────────────────────────────────────────────────────────
LEGAL QUESTION
───────────────────────────────────────────────────────────────────────────────

${payload.caseDetails.question}

───────────────────────────────────────────────────────────────────────────────
RELEVANT LEGAL FRAMEWORK
───────────────────────────────────────────────────────────────────────────────

${payload.advice.relevantLaw.map((item, idx) => `${idx + 1}. ${item}`).join('\n\n')}

───────────────────────────────────────────────────────────────────────────────
CONSTITUTIONAL PROTECTIONS AND SAFEGUARDS
───────────────────────────────────────────────────────────────────────────────

Under the Constitution of India, the following provisions are particularly relevant:

${payload.advice.constitutionalPoints.map((item, idx) => `${idx + 1}. ${item}`).join('\n\n')}

───────────────────────────────────────────────────────────────────────────────
HUMAN RIGHTS AND DIGNITY CONSIDERATIONS
───────────────────────────────────────────────────────────────────────────────

Key human rights dimensions to consider:

${payload.advice.humanRightsNotes.map((item, idx) => `${idx + 1}. ${item}`).join('\n\n')}

───────────────────────────────────────────────────────────────────────────────
RECOMMENDED NEXT STEPS AND PROCEDURAL ACTIONS
───────────────────────────────────────────────────────────────────────────────

${payload.advice.nextSteps.map((item, idx) => `${idx + 1}. ${item}`).join('\n\n')}

───────────────────────────────────────────────────────────────────────────────
CLARIFYING QUESTIONS FOR FURTHER INVESTIGATION
───────────────────────────────────────────────────────────────────────────────

To strengthen the legal analysis, consider addressing:

${payload.advice.clarifyingQuestions.map((item, idx) => `${idx + 1}. ${item}`).join('\n\n')}

───────────────────────────────────────────────────────────────────────────────
DISCLAIMER AND CAUTION
───────────────────────────────────────────────────────────────────────────────

⚠️  IMPORTANT NOTICE

${payload.advice.caution}

This document is:
• A work product of AI-assisted legal research
• NOT a substitute for independent legal research or verified sources
• NOT a legal opinion or advice
• For informational and research purposes only
• Subject to errors, omissions, or misinterpretations
• Provided WITHOUT WARRANTY OF ANY KIND

Before relying on any information herein:
✓ Verify all cited authorities in current legal databases
✓ Cross-reference with the latest amendments and judgments
✓ Consult with qualified senior counsel in your jurisdiction
✓ Consider local practice rules and court-specific procedures
✓ Validate all procedural timelines and compliance requirements

═══════════════════════════════════════════════════════════════════════════════
CONFIDENTIALITY NOTICE

This memorandum contains legally privileged and confidential information intended
only for the use of the authorized recipient. Unauthorized access, use, or
disclosure is prohibited by law.

═══════════════════════════════════════════════════════════════════════════════
Document Generated: ${generatedAt}
═══════════════════════════════════════════════════════════════════════════════
`.trim()
}

function triggerDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType })
  const url = window.URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  window.URL.revokeObjectURL(url)
  document.body.removeChild(anchor)
}

const exampleCase = {
  practiceArea: 'Article 21 and due process',
  matterType: 'constitutional-review',
  facts:
    'A client alleges unlawful arrest, limited access to counsel, and prolonged detention without a prompt production before the magistrate. The team wants to know the strongest constitutional and human rights points, plus immediate procedural steps.',
  question:
    'What should we prioritize in the bail and writ strategy, and which rights arguments are strongest under the Constitution and related human rights principles?',
  evidenceType: 'Constitutional challenge',
}

const initialAdvice = {
  overview:
    'Share a short matter summary and a specific legal question. The assistant will return an issue-spotting brief focused on Indian criminal law, constitutional rights, and human rights considerations.',
  relevantLaw: [
    'Criminal law exposure, custody issues, and procedural safeguards will be mapped from the facts you provide.',
    'The response will also surface constitutional protections, especially where liberty, dignity, or fair procedure are implicated.',
  ],
  constitutionalPoints: [
    'Article 14 equal treatment and non-arbitrariness',
    'Article 21 life, liberty, dignity, and fair procedure',
    'Article 22 protections around arrest and detention',
  ],
  humanRightsNotes: [
    'Right to liberty and access to counsel',
    'Protection from arbitrary detention or coercive treatment',
    'Dignity, privacy, and proportionality in state action',
  ],
  nextSteps: [
    'Add a fact pattern and select the area of law.',
    'Ask for bail, writ, constitutional, or human-rights analysis.',
    'Use the response as a working brief, not a final opinion.',
  ],
  clarifyingQuestions: [
    'Which stage is the matter in: investigation, remand, trial, or appeal?',
    'Are there custody, medical, or access-to-counsel issues?',
  ],
  caution:
    'This is an AI research aid for lawyers. It does not replace verified legal research, court-specific practice, or an advocate’s final opinion.',
}

function buildListSection(title, items) {
  return (
    <section className="answer-section">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default function Page() {
  const [practiceArea, setPracticeArea] = useState(practiceAreas[0])
  const [matterType, setMatterType] = useState('criminal-defense')
  const [evidenceType, setEvidenceType] = useState(evidenceTypes[0])
  const [facts, setFacts] = useState('')
  const [question, setQuestion] = useState('')
  const [advice, setAdvice] = useState(initialAdvice)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const handleAnalyze = async () => {
    if (!facts.trim() || !question.trim()) {
      setError('Add case facts and a focused legal question before analyzing.')
      return
    }

    setIsLoading(true)
    setError('')
    setCopied(false)

    try {
      const response = await fetch('/api/advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ practiceArea, matterType, evidenceType, facts, question }),
      })

      const payload = await response.json()

      if (!response.ok) {
        throw new Error(payload?.error || 'Unable to generate advice.')
      }

      setAdvice(payload)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unexpected error while generating advice.')
    } finally {
      setIsLoading(false)
    }
  }

  const loadExample = () => {
    setPracticeArea(exampleCase.practiceArea)
    setMatterType(exampleCase.matterType)
    setEvidenceType(exampleCase.evidenceType)
    setFacts(exampleCase.facts)
    setQuestion(exampleCase.question)
    setError('')
  }

  const handleCopy = async () => {
    const text = [
      `Overview: ${advice.overview}`,
      `Relevant law: ${advice.relevantLaw.join(' | ')}`,
      `Constitutional points: ${advice.constitutionalPoints.join(' | ')}`,
      `Human rights notes: ${advice.humanRightsNotes.join(' | ')}`,
      `Next steps: ${advice.nextSteps.join(' | ')}`,
      `Questions: ${advice.clarifyingQuestions.join(' | ')}`,
      `Caution: ${advice.caution}`,
    ].join('\n\n')

    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setError('Copying failed in this browser context.')
    }
  }

  const handleDownload = async (format) => {
    try {
      const caseDetails = { practiceArea, matterType, evidenceType, facts, question }
      const content = formatReportContent(format, advice, caseDetails)
      const formatExt = format === 'affidavit' ? 'txt' : format === 'markdown' ? 'md' : 'json'
      const mimeType = format === 'affidavit' ? 'text/plain;charset=utf-8' : format === 'markdown' ? 'text/markdown;charset=utf-8' : 'application/json;charset=utf-8'

      triggerDownload(content, `Legal_Brief_${Date.now()}.${formatExt}`, mimeType)
    } catch {
      setError('Download failed. Please try again.')
    }
  }

  return (
    <main className="shell">
      <div className="page">
        <section className="hero">
          <span className="eyebrow">Indian criminal law, constitutional rights, and human rights research</span>
          <div className="hero-grid">
            <div>
              <h1 className="hero-title">
                A legal brief desk for <span>criminal, constitutional, and human rights</span> analysis.
              </h1>
              <p className="hero-copy">
                Built for lawyers who need a fast first pass on arrest, custody, bail, fair procedure,
                dignity, privacy, and constitutional arguments under the Indian legal framework.
              </p>
              <div className="hero-actions">
                <button className="button" type="button" onClick={loadExample}>
                  Load example matter
                </button>
                <a className="button-secondary" href="#matter-form">
                  Start a new analysis
                </a>
              </div>
            </div>
            <aside className="hero-panel">
              <p className="panel-title">What the assistant does</p>
              <p className="panel-note">
                It turns the facts you enter into a structured issue-spotting brief with relevant legal
                angles, constitutional protections, human rights concerns, and next procedural steps.
              </p>
              <div className="stat-grid">
                <div className="stat-card">
                  <span className="stat-value">3</span>
                  <span className="stat-label">Core lenses: criminal, constitutional, human rights</span>
                </div>
                <div className="stat-card">
                  <span className="stat-value">24/7</span>
                  <span className="stat-label">Fast first-pass research support</span>
                </div>
                <div className="stat-card">
                  <span className="stat-value">AI</span>
                  <span className="stat-label">Drafted brief with an explicit caution layer</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="section-grid" id="matter-form">
          <div className="practice-card">
            <h2 className="section-heading">Focused intake for legal analysis</h2>
            <p className="section-copy">
              Keep the prompt narrow. The more precise the facts, the better the constitutional and procedural
              issue-spotting will be.
            </p>

            <div className="pill-list" aria-label="Practice areas">
              {practiceAreas.map((item) => (
                <span className="pill" key={item}>
                  {item}
                </span>
              ))}
            </div>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="practice-area">Practice area</label>
                <select id="practice-area" value={practiceArea} onChange={(event) => setPracticeArea(event.target.value)}>
                  {practiceAreas.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="matter-type">Matter type</label>
                <select id="matter-type" value={matterType} onChange={(event) => setMatterType(event.target.value)}>
                  <option value="criminal-defense">Criminal defense</option>
                  <option value="bail-and-remand">Bail and remand</option>
                  <option value="constitutional-review">Constitutional review</option>
                  <option value="human-rights-compliance">Human rights compliance</option>
                  <option value="victim-relief">Victim relief</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="facts">Case facts</label>
                <textarea
                  id="facts"
                  value={facts}
                  onChange={(event) => setFacts(event.target.value)}
                  placeholder="Summarize the incident, stage of proceedings, key orders, and any custody or rights concerns."
                />
              </div>

              <div className="field">
                <label htmlFor="question">Legal question</label>
                <textarea
                  id="question"
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  placeholder="Ask for the precise issue you want the assistant to analyze."
                />
              </div>

              <div className="field">
                <label htmlFor="evidence">Common evidence types to mention</label>
                <select id="evidence" value={evidenceType} onChange={(event) => setEvidenceType(event.target.value)}>
                  {evidenceTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button className="button" type="button" onClick={handleAnalyze} disabled={isLoading}>
                {isLoading ? 'Analyzing matter...' : 'Generate legal brief'}
              </button>
              <button className="button-ghost" type="button" onClick={loadExample}>
                Use example facts
              </button>
            </div>

            <div className="helper-row">
              <span>Designed for Indian criminal law, constitutional claims, and human rights analysis.</span>
              <span>Best results come from a short, fact-dense question.</span>
            </div>

            <div className="disclaimer">
              This tool is an AI-assisted research layer for lawyers. It is not a substitute for verified legal
              research, local practice rules, or a final opinion.
            </div>

            {error ? <div className="error">{error}</div> : null}
          </div>

          <aside className="answer-card">
            <div className="status">Live issue-spotting brief</div>

            <div className="answer-stack">
              <section className="answer-section">
                <h3>Overview</h3>
                <p>{advice.overview}</p>
              </section>

              {buildListSection('Relevant law', advice.relevantLaw)}
              {buildListSection('Constitutional points', advice.constitutionalPoints)}
              {buildListSection('Human rights considerations', advice.humanRightsNotes)}
              {buildListSection('Next steps', advice.nextSteps)}
              {buildListSection('Clarifying questions', advice.clarifyingQuestions)}

              <section className="answer-section">
                <h3>Caution</h3>
                <p>{advice.caution}</p>
              </section>

              <div className="download-actions">
                <button className="button-secondary" type="button" onClick={handleCopy}>
                  {copied ? 'Copied to clipboard' : 'Copy brief'}
                </button>
                <div className="download-group">
                  <span className="download-label">Download:</span>
                  <button
                    className="button-ghost"
                    type="button"
                    onClick={() => handleDownload('affidavit')}
                    title="Download as formatted legal brief (TXT)"
                  >
                    As Brief (TXT)
                  </button>
                  <button
                    className="button-ghost"
                    type="button"
                    onClick={() => handleDownload('markdown')}
                    title="Download as Markdown"
                  >
                    As Markdown
                  </button>
                  <button
                    className="button-ghost"
                    type="button"
                    onClick={() => handleDownload('json')}
                    title="Download as JSON"
                  >
                    As JSON
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <footer className="footer">
          <span>Built for legal research support in Indian matters.</span>
          <span>Focus: criminal law, constitutional safeguards, and human rights analysis.</span>
        </footer>
      </div>
    </main>
  )
}