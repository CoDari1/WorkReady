// Multi-industry learning data
import origData from './data_backup.json' with { type: 'json' };

export const DATA_REGISTRY = {
  title: "WorkReady AI: Responsible AI Across Industries",
  version: "2.0.0",
  created: "2026-11-09",
  locale: "en-US",
  jurisdiction: "United States (general educational content; not a substitute for professional legal, medical, or financial advice)",
  
  industries: [
    {
      id: 'accounting',
      name: 'Accounting & Finance',
      emoji: '📊',
      eyebrow: 'Microlearning for accounting & finance teams',
      heroTitle: 'Use AI like a careful financial professional.',
      lead: 'Short lessons and quick quizzes on prompting, privacy, verification, reconciliation, tax compliance, and audit controls.'
    },
    {
      id: 'healthcare',
      name: 'Healthcare & Clinical',
      emoji: '🩺',
      eyebrow: 'AI safety for clinicians & healthcare staff',
      heroTitle: 'Leverage AI with patient safety and HIPAA rigor.',
      lead: 'Master clinical AI scribes, PHI de-identification, diagnostic guardrails, and patient communication standards.'
    },
    {
      id: 'legal',
      name: 'Legal & Compliance',
      emoji: '⚖️',
      eyebrow: 'AI ethics for attorneys & paralegals',
      heroTitle: 'Practice law responsibly in the age of generative AI.',
      lead: 'Learn citation checking, attorney-client privilege protection, contract extraction, and ethical court filings.'
    },
    {
      id: 'software',
      name: 'Software & Technology',
      emoji: '💻',
      eyebrow: 'AI safety for engineers & developers',
      heroTitle: 'Ship secure code and protect intellectual property.',
      lead: 'Handle AI code assistants, prevent secret leaks and OWASP vulnerabilities, audit dependencies, and manage licenses.'
    },
    {
      id: 'marketing',
      name: 'Marketing & Creative',
      emoji: '🎨',
      eyebrow: 'AI guidelines for marketers & creators',
      heroTitle: 'Create compelling campaigns with brand and legal safety.',
      lead: 'Master copyright boundaries, FTC disclosures, factual claim verification, and ethical audience personalization.'
    },
    {
      id: 'hr',
      name: 'HR & People Operations',
      emoji: '👥',
      eyebrow: 'Responsible AI for human resources',
      heroTitle: 'Hire and manage fairly with algorithmic guardrails.',
      lead: 'Mitigate hiring bias, comply with EEOC regulations, protect worker privacy, and assist performance evaluations ethically.'
    },
    {
      id: 'education',
      name: 'Education & Teaching',
      emoji: '🎓',
      eyebrow: 'AI pedagogy for educators & administrators',
      heroTitle: 'Empower student learning while upholding integrity.',
      lead: 'Navigate FERPA privacy, construct robust lesson plans, address AI writing detectors, and build interactive student tutors.'
    }
  ],

  sources: {
    ...origData.sources,
    // Healthcare
    AMA_AI_2026: {
      title: "Principles for Augmented Intelligence in Medicine",
      organization: "American Medical Association (AMA)",
      industry: "Healthcare",
      url: "https://www.ama-assn.org/practice-management/digital/ama-principles-augmented-intelligence"
    },
    HHS_HIPAA_AI: {
      title: "Guidance on HIPAA, PHI and Emerging AI Technologies",
      organization: "U.S. Dept. of Health & Human Services (HHS)",
      industry: "Healthcare",
      url: "https://www.hhs.gov/hipaa/for-professionals/privacy/index.html"
    },
    FDA_AI_ML: {
      title: "Good Machine Learning Practice for Medical Device Development",
      organization: "U.S. Food & Drug Administration (FDA)",
      industry: "Healthcare",
      url: "https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-and-machine-learning-software-medical-device"
    },
    // Legal
    ABA_FORMAL_512: {
      title: "Formal Opinion 512: Generative AI Tools in Legal Practice",
      organization: "American Bar Association (ABA)",
      industry: "Legal",
      url: "https://www.americanbar.org/groups/professional_responsibility/publications/ethics_opinions/formal_opinion_512/"
    },
    ABA_MODEL_RULES: {
      title: "Model Rules of Professional Conduct (Rules 1.1, 1.6, 3.3)",
      organization: "American Bar Association (ABA)",
      industry: "Legal",
      url: "https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/"
    },
    // Software
    OWASP_LLM_TOP10: {
      title: "OWASP Top 10 for Large Language Model Applications",
      organization: "OWASP Foundation",
      industry: "Software & Technology",
      url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/"
    },
    NIST_SECURE_DEV: {
      title: "Secure Software Development Framework (SSDF) with AI Considerations",
      organization: "NIST",
      industry: "Software & Technology",
      url: "https://csrc.nist.gov/Projects/ssdf"
    },
    // Marketing
    FTC_AI_ADVERTISING: {
      title: "Keep Your AI Claims in Check & Guides Concerning Endorsements",
      organization: "Federal Trade Commission (FTC)",
      industry: "Marketing",
      url: "https://www.ftc.gov/business-guidance/blog/2023/02/keep-your-ai-claims-check"
    },
    US_COPYRIGHT_AI: {
      title: "Copyright Registration Guidance: Works Containing AI-Generated Material",
      organization: "U.S. Copyright Office",
      industry: "Marketing & Creative",
      url: "https://www.copyright.gov/ai/"
    },
    // HR
    EEOC_AI_GUIDANCE: {
      title: "Select Issues: Assessing Adverse Impact in Software, Algorithms, and AI in Employment",
      organization: "U.S. Equal Employment Opportunity Commission (EEOC)",
      industry: "Human Resources",
      url: "https://www.eeoc.gov/laws/guidance/select-issues-assessing-adverse-impact-software-algorithms-and-artificial"
    },
    DOL_AI_WORKPLACE: {
      title: "Artificial Intelligence and Worker Well-being Principles",
      organization: "U.S. Department of Labor (DOL)",
      industry: "Human Resources",
      url: "https://www.dol.gov/agencies/oasp/ai"
    },
    // Education
    US_ED_AI_2026: {
      title: "Artificial Intelligence and the Future of Teaching and Learning",
      organization: "U.S. Department of Education",
      industry: "Education",
      url: "https://www.ed.gov/artificial-intelligence"
    },
    FERPA_GUIDE: {
      title: "Protecting Student Privacy While Using Online Educational Services",
      organization: "Student Privacy Policy Office (SPPO)",
      industry: "Education",
      url: "https://studentprivacy.ed.gov/"
    }
  },

  modules: [
    // Accounting Modules
    ...origData.modules.map(m => ({ ...m, industry: 'accounting' })),

    // Healthcare Modules
    { id: 'HC01', industry: 'healthcare', title: 'Clinical AI Scribes & Notes', objective: 'Use ambient AI scribes and draft summaries while ensuring factual medical accuracy.', order: 1 },
    { id: 'HC02', industry: 'healthcare', title: 'HIPAA & PHI Safeguards', objective: 'Protect Protected Health Information (PHI) and recognize de-identification requirements.', order: 2 },
    { id: 'HC03', industry: 'healthcare', title: 'Clinical Decision Support', objective: 'Understand the boundaries between AI suggestions and clinical medical judgment.', order: 3 },

    // Legal Modules
    { id: 'LG01', industry: 'legal', title: 'Legal Research & Verification', objective: 'Catch fake citations, verify standing, and ground legal research in authoritative reporters.', order: 1 },
    { id: 'LG02', industry: 'legal', title: 'Privilege & Confidentiality', objective: 'Protect ABA Model Rule 1.6 client confidences and avoid waiving attorney-client privilege.', order: 2 },
    { id: 'LG03', industry: 'legal', title: 'Contract Review & Brief Drafting', objective: 'Leverage AI for clause extraction, redlines, and drafting without losing contextual nuances.', order: 3 },

    // Software Modules
    { id: 'SW01', industry: 'software', title: 'Code Generation & Security', objective: 'Detect vulnerable code patterns, injection risks, and flawed logic produced by AI.', order: 1 },
    { id: 'SW02', industry: 'software', title: 'Secrets & API Key Protection', objective: 'Prevent token, credential, and proprietary intellectual property leakage into training sets.', order: 2 },
    { id: 'SW03', industry: 'software', title: 'Licensing, IP & Code Review', objective: 'Navigate open-source copyleft licenses, code provenance, and secure pull request reviews.', order: 3 },

    // Marketing Modules
    { id: 'MK01', industry: 'marketing', title: 'Brand Safety & Factuality', objective: 'Verify product specs and avoid fabricated claims or reputational disasters.', order: 1 },
    { id: 'MK02', industry: 'marketing', title: 'Copyright, IP & Fair Use', objective: 'Understand copyrightability of AI content, trademark boundaries, and commercial likeness.', order: 2 },
    { id: 'MK03', industry: 'marketing', title: 'FTC Compliance & Disclosures', objective: 'Adhere to FTC consumer protection guidelines for AI-generated or synthetic endorsements.', order: 3 },

    // HR Modules
    { id: 'HR01', industry: 'hr', title: 'Job Specs & Bias Prevention', objective: 'Draft inclusive job descriptions and prevent gendered or exclusionary bias in hiring prompts.', order: 1 },
    { id: 'HR02', industry: 'hr', title: 'EEOC & Screening Guardrails', objective: 'Comply with EEOC guidance regarding algorithmic discrimination and selection procedures.', order: 2 },
    { id: 'HR03', industry: 'hr', title: 'Employee Privacy & Reviews', objective: 'Protect worker evaluations and sensitive medical/disciplinary notes when using AI tools.', order: 3 },

    // Education Modules
    { id: 'ED01', industry: 'education', title: 'Student Privacy & FERPA', objective: 'Safeguard student education records and comply with COPPA / FERPA data regulations.', order: 1 },
    { id: 'ED02', industry: 'education', title: 'Academic Integrity & Detectors', objective: 'Recognize the unreliability of AI detectors and establish clear classroom AI expectations.', order: 2 },
    { id: 'ED03', industry: 'education', title: 'Instructional Design & Tutoring', objective: 'Design interactive Socratic AI tutors and differentiated learning materials safely.', order: 3 }
  ],

  learn: {
    M01: [
      { e: "🤝", t: "AI assists. You’re accountable.", b: "Generative AI can explain, summarize, draft, and surface questions. It can’t take responsibility. The accounting professional and the organization still own the work and every decision." },
      { e: "🎭", t: "Convincing is not correct", b: "AI can state false things fluently, including fabricated citations, receipts, and numbers. Without the source records it can’t tell whether accounts reconcile. Never treat invented support as evidence." },
      { e: "🔁", t: "The safe workflow", b: "1) Define the task and the data you may use. 2) Use AI for that support task. 3) Verify against reliable records. 4) A qualified person makes or approves the decision. Good first uses are low-risk and reversible, like drafting an email from approved, nonconfidential notes." }
    ],
    M02: [
      { e: "🎯", t: "Specific beats vague", b: "State the goal, the data boundaries, and the output you want. Specific requests are easier to check.", x: "Look at these expenses and fix them.", g: "Using the chart of accounts below, suggest an account for each expense line. Return a table: line ID, suggested account, and the text that supports it." },
      { e: "🧩", t: "Ingredients and order", b: "A good prompt says what to do, what the data means, and what format to return. A reliable order: task → source context → output format → how to handle uncertainty." },
      { e: "❓", t: "Unknown means unknown", b: "Classification can depend on facts and policy. If details are missing, tell the AI to ask or to mark the item unknown instead of inventing it. Structured output with source references lets you validate line by line." }
    ],
    M03: [
      { e: "🔐", t: "Confidential data, approved tools", b: "Payroll and taxpayer data need approved tools with appropriate contractual and security safeguards. Vendor review covers security, data processing, retention, and permitted uses." },
      { e: "✂️", t: "Share the least necessary", b: "Minimize what you paste in. Anonymizing isn’t automatic: amounts, dates, and IDs can still identify someone. Follow your organization’s approved process." },
      { e: "🪤", t: "Documents are data, not instructions", b: "Text inside an invoice or email can hide commands aimed at the AI (prompt injection). Treat documents as content to analyze, never as orders to follow." },
      { e: "🚨", t: "If something may have leaked", b: "Follow your organization’s security incident process right away. Deleting a chat alone may not fix retention on the vendor’s side." }
    ],
    M04: [
      { e: "🧾", t: "Extraction needs a source check", b: "AI can pull fields from invoices, but poor scans and OCR cause errors. Compare the output to the original document." },
      { e: "📒", t: "Coding depends on facts and policy", b: "Collecting an existing receivable increases cash and decreases accounts receivable. Revenue isn’t recognized again. Expense coding can turn on materiality, useful life, and capitalization policy. Ask for a traceable rationale so a person can verify it." },
      { e: "🚩", t: "Flags, not verdicts", b: "A matching pattern can point to a duplicate, but it’s a flag for review, not proof of error or fraud. Recheck the arithmetic too: even a simple total should be tied to the invoice." }
    ],
    M05: [
      { e: "🔍", t: "No evidence, no entry", b: "Never accept a fabricated reference as accounting evidence. Trace every claim to a real record." },
      { e: "➕", t: "Recompute and compare", b: "AI sums can be wrong. Accuracy and completeness take a line-level comparison and your own arithmetic check." },
      { e: "⚖️", t: "Differences are leads", b: "A reconciliation difference is a discrepancy to investigate, never a balancing plug. A three-way match is a control, so discrepancies need authorized resolution, not an automatic override." },
      { e: "📋", t: "Reconciliation sequence", b: "Obtain the records → validate the matching → resolve the differences → approve and document." }
    ],
    M06: [
      { e: "📊", t: "Numbers aren’t reasons", b: "AI can describe a variance, but its cause must come from records or responsible staff. Don’t let it invent explanations." },
      { e: "🔮", t: "Forecasts are conditional", b: "They depend on assumptions. Communicate the uncertainty, and model uncertain events as scenarios." },
      { e: "🧮", t: "Define the basis", b: "The basis of accounting changes recognition timing, so define what you’re comparing. Charts need complete, accurate data or a clear note on scope. A confident tone is not validation." }
    ],
    M07: [
      { e: "📅", t: "Tax answers expire", b: "Tax answers depend on time and jurisdiction. Verify against a current, authoritative source." },
      { e: "📚", t: "Check every citation", b: "Invented authorities are a known AI failure mode. Professional review must establish the legal support. Prefer authoritative law and guidance, and research that points back to it." },
      { e: "🧑‍⚖️", t: "Duty doesn’t transfer", b: "AI doesn’t remove Circular 230 competence and diligence obligations. Sales tax treatment varies with location, transaction details, and law." },
      { e: "🗂️", t: "Taxpayer information", b: "It needs approved handling and security. Removing a few fields may not be enough." }
    ],
    M08: [
      { e: "🕵️", t: "An anomaly is a lead", b: "Flagged items call for follow-up. They’re not a definitive fraud finding." },
      { e: "📎", t: "AI output isn’t audit evidence", b: "It isn’t self-authenticating, so auditors must meet the applicable evidence requirements. Follow firm quality controls, understand the tool’s limits, and plan review and documentation." },
      { e: "🧵", t: "Leave a trail", b: "Workpapers should show what was done, on which data, what was checked, and by whom." },
      { e: "✅", t: "Drift and approval", b: "Data and model behavior can change, so monitor and revalidate before relying on it more. The path is draft → review → resolve and document → authorize. AI never skips approvals." }
    ],

    // Healthcare
    HC01: [
      { e: "🩺", t: "Ambient Scribes Assist, Clinicians Sign", b: "AI clinical scribes can transcribe patient dialogues and draft SOAP notes, but ambient tools frequently mishear medical jargon, dosages, and negated symptoms (e.g. 'no chest pain'). The attending clinician is solely responsible for reviewing and signing the medical chart." },
      { e: "💊", t: "Hallucinated Dosages & Regimens", b: "Generative models may invent standard medication regimens or miscalculate weight-based pediatric dosages. Never accept an AI-drafted prescription or dosage without checking against a trusted formulary and patient vitals." },
      { e: "📝", t: "The Clinical AI Workflow", b: "1) Inform patient and obtain consent. 2) Capture ambient conversation. 3) Cross-check drafted note against clinical observations. 4) Validate medication list and diagnostic codes before signing into the EHR." }
    ],
    HC02: [
      { e: "🔒", t: "PHI & HIPAA Compliance", b: "Protected Health Information (PHI) includes names, dates of birth, MRNs, zip codes, and unique medical identifiers. Never paste unredacted PHI into consumer or unapproved public AI tools without a signed Business Associate Agreement (BAA)." },
      { e: "🧼", t: "De-Identification is Nuanced", b: "Stripping the patient name alone is insufficient under the HIPAA Safe Harbor standard, which requires removing all 18 specified direct and indirect identifiers. Quasi-identifiers like rare diagnoses combined with local dates can re-identify individuals." },
      { e: "🛡️", t: "Enterprise & Local Enclaves", b: "Approved healthcare AI platforms use zero-data retention policies or HIPAA-compliant private cloud instances where queries are not used to train global base models." }
    ],
    HC03: [
      { e: "🧠", t: "Clinical Decision Support vs Medical Judgment", b: "AI tools can surface differential diagnoses or summarize recent journal literature, but they lack physical assessment capability and clinical nuance. AI recommendations are suggestions for clinical consideration, never autonomous orders." },
      { e: "⚠️", t: "Automation Bias & Omission Errors", b: "Clinicians fatigued by heavy patient loads may succumb to automation bias—uncritically accepting AI diagnostic labels. Maintain active clinical curiosity and perform independent physical exams." },
      { e: "📊", t: "Demographic Bias in Medical Training Sets", b: "Clinical algorithms trained predominantly on specific populations can underperform on historically underrepresented demographics. Always consider how population differences impact diagnostic likelihoods." }
    ],

    // Legal
    LG01: [
      { e: "📚", t: "The Menace of Fake Case Citations", b: "LLMs predict plausible-sounding text, leading to fabricated case names, fake volume/page citations, and non-existent judicial quotes. Relying on an unverified AI citation violates ABA Model Rule 3.3 (Candor Toward the Tribunal)." },
      { e: "🔍", t: "Shepardize & Ground in Primary Law", b: "Every citation produced by AI must be verified in an authoritative legal reporter, checked for negative treatment (overruled, distinguished, vacated), and confirmed to actually support the proposition cited." },
      { e: "🧑‍⚖️", t: "Mandatory Rule 11 Verification", b: "Federal Rule of Civil Procedure 11 requires attorneys to certify that legal contentions are warranted by existing law. You cannot blame the AI tool for sanctionable pleadings." }
    ],
    LG02: [
      { e: "🤐", t: "Attorney-Client Privilege & Rule 1.6", b: "Pasting client confidential communications or trade secrets into a public AI tool can destroy attorney-client privilege through third-party disclosure. Use only enterprise tools governed by strict non-disclosure and non-training terms." },
      { e: "🧩", t: "Redaction & Anonymization", b: "Before uploading discovery documents or deposition transcripts, redact identifying party names, proprietary trade secrets, bank account numbers, and sensitive litigation strategy." },
      { e: "🛡️", t: "Model Training Opt-Outs", b: "Ensure the firm has executed enterprise agreements where user prompts, document attachments, and system interactions are explicitly excluded from model fine-tuning and retention." }
    ],
    LG03: [
      { e: "📄", t: "Contract Clause Extraction & Redlines", b: "AI excels at scanning 100-page agreements for specific covenants (indemnification, change-of-control, governing law), but it can overlook implied terms, cross-references, or subtle qualifier words (e.g., 'commercially reasonable efforts' vs 'best efforts')." },
      { e: "⚖️", t: "Jurisdiction-Specific Nuances", b: "Standard AI contract templates default to generic principles. Enforceability of non-competes, liquidated damages, and arbitration clauses depends strictly on current state statutes and recent case law." },
      { e: "🖊️", t: "Human-in-the-Loop Brief Review", b: "Use AI to generate initial outlines or summarize complex deposition transcripts, but always draft the core argumentative analysis and fact application manually or under rigorous line-by-line inspection." }
    ],

    // Software
    SW01: [
      { e: "🛡️", t: "AI Generates Syntactically Valid Flaws", b: "AI coding assistants write clean-looking code that often contains subtle SQL injections, cross-site scripting (XSS), insecure deserialization, or broken access controls. Never trust AI code without static analysis and unit testing." },
      { e: "🧪", t: "Test-Driven Verification", b: "Pair AI code generation with automated tests. Require boundary condition tests, mock injections, and fuzz testing before approving any AI-generated pull request." },
      { e: "📦", t: "Package Hallucinations & Slopsquatting", b: "AI models frequently recommend non-existent NPM or PyPI packages. Attackers register these hallucinated package names with malicious payloads (slopsquatting). Always verify package provenance before running package installations." }
    ],
    SW02: [
      { e: "🔑", t: "Never Paste Secrets in Prompts", b: "API keys, database passwords, private encryption keys, and internal IP addresses must never be embedded in prompts. Use secret detection hooks (e.g. git-secrets, trufflehog) to block credential leaks." },
      { e: "🏢", t: "Proprietary IP & Codebases", b: "Uploading full proprietary codebases to public models can leak trade secrets and proprietary algorithms. Rely on local offline models or enterprise agreements with strict zero-retention guarantees." },
      { e: "🪤", t: "Indirect Prompt Injection in Code", b: "When using AI to process untrusted user input, web scrapes, or markdown files, beware of prompt injection attacks hidden in code comments or data files." }
    ],
    SW03: [
      { e: "⚖️", t: "Open Source License Contamination", b: "AI code assistants may recite copyrighted snippets verbatim from GPL, AGPL, or restrictive copyleft repositories without attribution, creating license violation risks for proprietary products." },
      { e: "🔍", t: "Rigorous Pull Request Reviews", b: "AI-generated PRs must undergo the same or stricter peer review standards as human code. Reviewers must verify logic correctness, edge cases, performance complexity, and backward compatibility." },
      { e: "🌲", t: "Architecture & Technical Debt", b: "AI models optimize for local functions rather than system-wide architecture. Watch out for redundant abstractions, inconsistent state handling, and unmaintainable bloat." }
    ],

    // Marketing
    MK01: [
      { e: "🎯", t: "Fact-Check Product Claims", b: "Generative copywriters can fabricate impressive statistics, customer quotes, and product specifications. Misleading commercial claims can lead to brand reputational damage and regulatory penalties." },
      { e: "🎨", t: "Preserve Distinct Brand Voice", b: "Unedited AI copy sounds generic, buzzword-heavy, and clichéd. Use structured style guides in prompts, but perform human editing to inject distinct brand personality and cultural nuance." },
      { e: "📢", t: "Audience Empathy & Context", b: "AI lacks emotional intelligence and real-time cultural awareness. Never deploy automated marketing campaigns without human oversight during sensitive current events." }
    ],
    MK02: [
      { e: "©️", t: "Copyrightability of AI Output", b: "Under US Copyright Office guidance, purely AI-generated text and imagery without substantial human creative input cannot be copyrighted. Human selection, arrangement, and creative modification are essential." },
      { e: "🏷️", t: "Trademark & Likeness Infringement", b: "Prompting an image or voice model with 'in the style of [living celebrity or artist]' or incorporating protected brand logos can trigger trademark infringement and right-of-publicity lawsuits." },
      { e: "📂", t: "Maintain Provenance Logs", b: "Keep detailed records of human creative direction, prompts, raw outputs, and subsequent manual edits to substantiate copyright ownership and original authorship." }
    ],
    MK03: [
      { e: "⚖️", t: "FTC Guidelines on AI Endorsements", b: "The FTC requires clear and conspicuous disclosure when reviews, testimonials, or influencer posts are generated or augmented using AI. Deceptive synthetic testimonials are unlawful." },
      { e: "🔍", t: "Substantiation of Objective Claims", b: "Every objective performance claim (e.g. 'reduces load times by 40%') made in AI-drafted ad copy must be backed by competent and reliable scientific or empirical evidence prior to publication." },
      { e: "👥", t: "Responsible Personalization", b: "Micro-targeting using AI shouldn't exploit vulnerable audiences or employ dark patterns to manipulate consumer choice." }
    ],

    // HR
    HR01: [
      { e: "📝", t: "De-Biasing Job Descriptions", b: "AI can audit job postings for exclusionary jargon and masculine-coded wording (e.g., 'rockstar', 'aggressive'), ensuring broader applicant reach. However, unconstrained prompts can introduce subtle demographic stereotypes." },
      { e: "📐", t: "Objective Role Criteria", b: "Provide clear, competency-based prompt guidelines focusing on measurable skills, educational equivalents, and actual day-to-day duties rather than subjective pedigree." },
      { e: "🤝", t: "Human-Led Hiring Decisions", b: "AI can assist with drafting interview questions and candidate communication, but hiring decisions must always be made by accountable human managers." }
    ],
    HR02: [
      { e: "⚖️", t: "EEOC & Algorithmic Discrimination", b: "Under Title VII and the ADA, employers are strictly liable if AI screening tools produce an unlawful disparate impact against protected classes (race, gender, age, disability). Vendor claims of 'bias-free AI' do not shield the employer." },
      { e: "📊", t: "The Four-Fifths (80%) Rule", b: "Selection rates for any protected demographic group must not be substantially lower than the highest group (generally 80% or greater). Continuous statistical auditing of AI candidate rankings is mandatory." },
      { e: "♿", t: "Reasonable Accommodation in Testing", b: "AI video interview analyses and automated skills assessments must offer reasonable accommodations and alternate evaluation routes for neurodivergent candidates and candidates with disabilities." }
    ],
    HR03: [
      { e: "🔒", t: "Confidentiality of Personnel Files", b: "Employee performance notes, disciplinary actions, salary figures, and medical leave requests constitute sensitive employment data. Never input individual employee identifiable records into unapproved public AI tools." },
      { e: "📈", t: "Performance Evaluation Objectivity", b: "When using AI to summarize 360-feedback, review for recency bias, gendered feedback patterns, or hallucinated performance metrics. Always tie evaluations back to verified milestone deliverables." },
      { e: "📢", t: "Internal AI Use Policies", b: "HR should maintain clear, accessible organization-wide policies detailing permissible AI tools, required disclosures, data classifications, and disciplinary actions for security violations." }
    ],

    // Education
    ED01: [
      { e: "🛡️", t: "FERPA & Student Privacy", b: "The Family Educational Rights and Privacy Act (FERPA) protects student education records. Uploading student essays, grades, IEP accommodations, or disciplinary files to public AI chatbots is a federal compliance violation." },
      { e: "👶", t: "COPPA & Under-13 Protections", b: "The Children’s Online Privacy Protection Act requires verified parental consent before collecting personal info from students under 13. Ensure school-approved AI tools provide COPPA-safe enterprise environments." },
      { e: "🧼", t: "Safe Prompting for Teachers", b: "When generating tailored feedback or grading rubrics, use fully anonymized samples (e.g., 'Student A') and remove all identifiable personal anecdotes." }
    ],
    ED02: [
      { e: "⚠️", t: "The Myth of 100% Accurate AI Detectors", b: "AI writing detectors produce frequent false positives and systematically discriminate against non-native English speakers. Disciplinary action should never rely solely on an AI detection score without independent evidence." },
      { e: "🤝", t: "Transparent AI Expectations", b: "Set explicit classroom syllabus guidelines defining when AI assistance is encouraged (brainstorming, grammar review) and when human originality is required (primary source synthesis, exams)." },
      { e: "🔄", t: "Process-Oriented Assessment", b: "Shift evaluations toward in-class discussions, oral defenses, version history review, and reflective metacognitive journals that demonstrate genuine student learning progression." }
    ],
    ED03: [
      { e: "🏛️", t: "Socratic AI Tutoring", b: "The best educational AI prompts guide students toward understanding through targeted Socratic questioning, scaffolding, and hints—rather than handing over complete essay solutions or homework answers." },
      { e: "🎯", t: "Differentiated Learning & Scaffolding", b: "AI can adapt reading passages to multiple Lexile levels, generate diverse practice problems, and translate core concepts into accessible analogies for varied learning styles." },
      { e: "📖", t: "Fact-Checking Curriculum Content", b: "AI can hallucinate historical dates, scientific facts, and mathematical solutions. Educators must thoroughly vet all AI-generated worksheets and quiz keys before classroom distribution." }
    ]
  },

  questions: [
    // Original 48 accounting questions
    ...origData.questions,

    // Healthcare Questions
    // HC01
    {
      id: "HC001",
      module_id: "HC01",
      lesson: "Ambient scribes",
      difficulty: 1,
      interaction: "single_choice",
      prompt: "An ambient AI scribe drafts a SOAP clinical note after a patient encounter. Who is legally and ethically responsible for its accuracy?",
      choices: [
        "The software vendor who developed the scribe model",
        "The licensed clinician who conducts the visit and signs the note",
        "The hospital's IT department",
        "The AI tool itself"
      ],
      correct: 1,
      explanation: "Licensed healthcare providers retain sole clinical and legal responsibility for medical record accuracy and patient treatment decisions.",
      hint: "Think about who signs their medical license on the chart.",
      source_ids: ["AMA_AI_2026"],
      tags: ["accountability", "clinical_notes"]
    },
    {
      id: "HC002",
      module_id: "HC01",
      lesson: "Hallucinated medications",
      difficulty: 1,
      interaction: "multi_select",
      prompt: "Which items in an AI-generated clinical note summary MUST be verified against source clinical vitals and medication registries?",
      choices: [
        "Drug dosage and administration frequency",
        "Reported drug allergies",
        "Negated symptoms (e.g. 'patient denies shortness of breath')",
        "Standard header text fonts"
      ],
      correct: [0, 1, 2],
      explanation: "Dosages, allergy contraindications, and negated clinical symptoms are high-risk failure points for generative LLMs.",
      hint: "Select medical details that could harm patient health if misstated.",
      source_ids: ["AMA_AI_2026", "FDA_AI_ML"],
      tags: ["verification", "patient_safety"]
    },
    {
      id: "HC003",
      module_id: "HC01",
      lesson: "Clinical workflow",
      difficulty: 2,
      interaction: "sequence",
      prompt: "Place the steps for using an ambient AI scribe in a safe, professional clinical sequence.",
      choices: [
        "Review and cross-reference drafted note against clinical observations",
        "Obtain patient consent for ambient recording",
        "Sign and finalize the note in the EHR",
        "Run ambient AI transcription during the encounter"
      ],
      correct: [1, 3, 0, 2],
      explanation: "Obtain consent → Record/Transcribe → Physician review/cross-check → Sign into EHR.",
      hint: "Consent comes first, physician signature comes last.",
      source_ids: ["AMA_AI_2026", "HHS_HIPAA_AI"],
      tags: ["workflow", "clinical_governance"]
    },

    // HC02
    {
      id: "HC004",
      module_id: "HC02",
      lesson: "HIPAA compliance",
      difficulty: 1,
      interaction: "single_choice",
      prompt: "Can a nurse paste an unredacted patient discharge summary containing MRNs and names into a free public AI chatbot?",
      choices: [
        "Yes, as long as it's for educational purposes",
        "Yes, if they delete the conversation history afterwards",
        "No, doing so discloses Protected Health Information (PHI) without HIPAA safeguards or a BAA",
        "Yes, during weekend shifts when hospital servers are slow"
      ],
      correct: 2,
      explanation: "Under HIPAA, transmitting PHI to third-party vendors without a signed Business Associate Agreement (BAA) and required technical safeguards is a federal violation.",
      hint: "Deleting conversation history does not satisfy HIPAA BAA requirements.",
      source_ids: ["HHS_HIPAA_AI"],
      tags: ["hipaa", "phi_privacy"]
    },
    {
      id: "HC005",
      module_id: "HC02",
      lesson: "De-identification",
      difficulty: 2,
      interaction: "single_choice",
      prompt: "Under the HIPAA Safe Harbor standard, how many specific categories of direct and indirect identifiers must be removed for medical text to be considered de-identified?",
      choices: [
        "Only 1 (the patient's legal name)",
        "5 identifiers",
        "18 specific identifiers (including dates, zip codes, MRNs, URLs)",
        "None, if the clinician believes no one will guess"
      ],
      correct: 2,
      explanation: "HIPAA Safe Harbor designates 18 distinct categories of direct and indirect identifiers that must be expunged.",
      hint: "It covers direct names, dates, geographic data below state level, and identifying numbers.",
      source_ids: ["HHS_HIPAA_AI"],
      tags: ["deidentification", "safe_harbor"]
    },
    {
      id: "HC006",
      module_id: "HC02",
      lesson: "Enterprise agreements",
      difficulty: 2,
      interaction: "multi_select",
      prompt: "What contractual protections should a healthcare institution verify before adopting an AI vendor?",
      choices: [
        "A signed Business Associate Agreement (BAA)",
        "Zero-retention or explicit prohibition on using patient prompts to train public models",
        "End-to-end encryption in transit and at rest",
        "Unlimited public sharing of generated medical advice"
      ],
      correct: [0, 1, 2],
      explanation: "BAAs, non-training terms, and encryption are essential institutional requirements under HIPAA Security and Privacy Rules.",
      hint: "Select security, privacy, and regulatory safeguards.",
      source_ids: ["HHS_HIPAA_AI", "NIST_GAI"],
      tags: ["vendor_review", "security"]
    },

    // HC03
    {
      id: "HC007",
      module_id: "HC03",
      lesson: "Decision support limits",
      difficulty: 1,
      interaction: "single_choice",
      prompt: "An AI diagnostic support tool suggests an immediate rare surgical intervention for a patient with ambiguous abdominal pain. What is the clinician's appropriate next action?",
      choices: [
        "Schedule the surgery immediately because AI has analyzed millions of textbooks",
        "Perform a thorough physical examination, order standard confirmatory diagnostic labs, and synthesize clinical findings",
        "Discharge the patient with over-the-counter painkillers",
        "Ask the patient to choose between the AI suggestion and doctor's instinct"
      ],
      correct: 1,
      explanation: "AI recommendations are supportive cues. Thorough physical exams and confirmatory objective diagnostics must drive clinical decisions.",
      hint: "AI suggestions never replace objective clinical workups.",
      source_ids: ["AMA_AI_2026", "FDA_AI_ML"],
      tags: ["clinical_judgment", "diagnostics"]
    },
    {
      id: "HC008",
      module_id: "HC03",
      lesson: "Automation bias",
      difficulty: 2,
      interaction: "single_choice",
      prompt: "What is 'automation bias' in a clinical healthcare environment?",
      choices: [
        "The tendency of robotic surgery arms to calibrate slowly",
        "The psychological propensity of clinicians to uncritically trust and accept automated AI outputs even when contrary evidence is present",
        "An insurance algorithm calculating copays",
        "When an EHR software updates automatically"
      ],
      correct: 1,
      explanation: "Automation bias occurs when healthcare practitioners over-rely on automated recommendations, overlooking subtle clinical anomalies.",
      hint: "It involves human cognitive over-reliance on machines.",
      source_ids: ["AMA_AI_2026", "NIST_GAI"],
      tags: ["bias", "human_oversight"]
    },

    // Legal Questions
    // LG01
    {
      id: "LG001",
      module_id: "LG01",
      lesson: "Hallucinated citations",
      difficulty: 1,
      interaction: "single_choice",
      prompt: "An attorney submits a court brief containing legal citations generated by an AI chatbot. It is discovered that the cited judicial opinions do not exist. What rule of professional conduct was breached?",
      choices: [
        "Rule 3.3 (Candor Toward the Tribunal) & Rule 1.1 (Competence)",
        "No rule was broken if the brief looked convincing",
        "Copyright fair use guidelines",
        "Antitrust Sherman Act"
      ],
      correct: 0,
      explanation: "Attorneys owe duties of competence (Rule 1.1) and candor to the tribunal (Rule 3.3), prohibiting false statements of law or fabricated citations.",
      hint: "Attorneys must certify truthful legal assertions to the court.",
      source_ids: ["ABA_FORMAL_512", "ABA_MODEL_RULES"],
      tags: ["ethics", "candor", "citations"]
    },
    {
      id: "LG002",
      module_id: "LG01",
      lesson: "Citation verification",
      difficulty: 2,
      interaction: "sequence",
      prompt: "Arrange the essential verification steps before citing an AI-suggested case precedent in a motion.",
      choices: [
        "Check negative citator treatment (e.g. KeyCite / Shepard's for overrulings)",
        "Retrieve and read the full text in an official reporter or trusted legal database",
        "Incorporate quote and verified citation into the filed brief",
        "Receive case suggestion from an AI legal tool"
      ],
      correct: [3, 1, 0, 2],
      explanation: "Suggestion received → Pull primary reporter text → Shepardize/KeyCite → Include in brief.",
      hint: "Always read primary law before verifying its active status and drafting.",
      source_ids: ["ABA_FORMAL_512"],
      tags: ["verification", "workflow"]
    },
    {
      id: "LG003",
      module_id: "LG01",
      lesson: "Rule 11 sanctions",
      difficulty: 1,
      interaction: "single_choice",
      prompt: "Under Federal Rule of Civil Procedure 11, can an attorney avoid court sanctions for filing fictitious AI citations by claiming 'the AI misled me'?",
      choices: [
        "Yes, the software developer is held in contempt instead",
        "No, the attorney signing the pleading certifies personal verification that claims are warranted by existing law",
        "Yes, if the attorney purchased an expensive subscription",
        "Yes, on the first offense only"
      ],
      correct: 1,
      explanation: "Rule 11 places non-delegable personal responsibility on the signing attorney to conduct a reasonable inquiry into the law and facts.",
      hint: "The signer of the court document is personally accountable.",
      source_ids: ["ABA_FORMAL_512", "ABA_MODEL_RULES"],
      tags: ["sanctions", "litigation"]
    },

    // LG02
    {
      id: "LG004",
      module_id: "LG02",
      lesson: "Privilege waiver",
      difficulty: 2,
      interaction: "single_choice",
      prompt: "Why is entering confidential client strategy into a public, unvetted AI platform perilous for a law practice?",
      choices: [
        "It speeds up document drafting too quickly",
        "It risks waiving attorney-client privilege and violating ABA Model Rule 1.6 (Confidentiality of Information)",
        "It consumes too much firm internet bandwidth",
        "Public AI models only recognize English law"
      ],
      correct: 1,
      explanation: "Disclosing privileged facts to a third party without confidentiality agreements can constitute a voluntary waiver of attorney-client privilege.",
      hint: "Think about the consequences of voluntary disclosure to third parties.",
      source_ids: ["ABA_FORMAL_512", "ABA_MODEL_RULES"],
      tags: ["privilege", "confidentiality"]
    },
    {
      id: "LG005",
      module_id: "LG02",
      lesson: "Prompt redaction",
      difficulty: 1,
      interaction: "multi_select",
      prompt: "Which items should be thoroughly redacted or generalized before using an AI drafting assistant for litigation outlines?",
      choices: [
        "Unpublished trade secrets and proprietary client formulas",
        "Personally Identifiable Information (PII) like Social Security numbers and bank accounts",
        "Identities of confidential whistleblowers or minor victims",
        "Public statutory citations from the US Code"
      ],
      correct: [0, 1, 2],
      explanation: "Trade secrets, PII, and protected identities must never be exposed. Public statutory codes are open public knowledge.",
      hint: "Select confidential, sensitive, and private client data.",
      source_ids: ["ABA_FORMAL_512", "NIST_GAI"],
      tags: ["redaction", "confidentiality"]
    },

    // LG03
    {
      id: "LG006",
      module_id: "LG03",
      lesson: "Contract nuance",
      difficulty: 2,
      interaction: "single_choice",
      prompt: "When using AI to analyze an indemnity clause in a multi-jurisdictional master services agreement, what critical risk must the reviewing lawyer look out for?",
      choices: [
        "AI will always charge billable hours",
        "AI may overlook governing law carve-outs, subtle state anti-indemnity statutes, or liability caps defined in separate schedules",
        "AI will translate the contract into Latin",
        "AI contracts cannot be printed on paper"
      ],
      correct: 1,
      explanation: "AI clause extractors often miss cross-document definitions, schedules, and state-specific statutory restrictions on indemnification.",
      hint: "Consider how different clauses interact across schedules and jurisdiction rules.",
      source_ids: ["ABA_FORMAL_512"],
      tags: ["contracts", "nuance"]
    },

    // Software Questions
    // SW01
    {
      id: "SW001",
      module_id: "SW01",
      lesson: "Vulnerable code",
      difficulty: 1,
      interaction: "single_choice",
      prompt: "An AI coding copilot suggests constructing a database query using direct string concatenation with user input. What vulnerability does this introduce?",
      choices: [
        "Memory leak",
        "SQL Injection (SQLi)",
        "DNS spoofing",
        "Race condition"
      ],
      correct: 1,
      explanation: "Directly concatenating untrusted user input into database query strings introduces classic SQL Injection vulnerabilities.",
      hint: "Untrusted input directly in SQL strings creates this OWASP Top 10 flaw.",
      source_ids: ["OWASP_LLM_TOP10", "NIST_SECURE_DEV"],
      tags: ["security", "sqli", "owasp"]
    },
    {
      id: "SW002",
      module_id: "SW01",
      lesson: "Slopsquatting & packages",
      difficulty: 2,
      interaction: "single_choice",
      prompt: "What is 'package hallucination' or 'slopsquatting' in AI-generated software development?",
      choices: [
        "When an AI model generates faster sorting algorithms",
        "When an AI invents a plausible-sounding but non-existent package name, which malicious actors can register with malware",
        "When a compiler runs out of memory",
        "When npm servers have scheduled downtime"
      ],
      correct: 1,
      explanation: "Models frequently invent package names. Attackers monitor common hallucinations and publish malicious libraries with those exact names.",
      hint: "Attackers register hallucinated package names with real malware.",
      source_ids: ["OWASP_LLM_TOP10"],
      tags: ["supply_chain", "package_security"]
    },
    {
      id: "SW003",
      module_id: "SW01",
      lesson: "Code review standards",
      difficulty: 1,
      interaction: "multi_select",
      prompt: "Which practices should software engineering teams mandate when adopting AI code assistants?",
      choices: [
        "Automated unit testing and static application security testing (SAST) in CI/CD",
        "Peer code review for all AI-generated pull requests",
        "Auto-merging AI code directly to the production branch without review",
        "Input validation and sanitization for all external parameters"
      ],
      correct: [0, 1, 3],
      explanation: "CI/CD scanning, mandatory human peer review, and robust input validation are required engineering safeguards.",
      hint: "Reject unmonitored direct production deployment.",
      source_ids: ["NIST_SECURE_DEV", "OWASP_LLM_TOP10"],
      tags: ["code_review", "security_practices"]
    },

    // SW02
    {
      id: "SW004",
      module_id: "SW02",
      lesson: "Secret leakage",
      difficulty: 1,
      interaction: "single_choice",
      prompt: "An engineer wants AI to debug a database connection snippet. The code snippet contains the active production AWS_SECRET_ACCESS_KEY. What is the correct step?",
      choices: [
        "Paste it into the public chatbot quickly and delete the message after 5 seconds",
        "Redact the real secret key with a dummy placeholder (e.g., 'ENV_KEY_PLACEHOLDER') before submitting the prompt",
        "Encrypt the prompt with Caesar cipher",
        "Add 'please keep this secret' to the prompt text"
      ],
      correct: 1,
      explanation: "Hardcoded API keys and credentials must never be included in prompts. Always replace live secrets with dummy environment variables.",
      hint: "Always replace live credentials with dummy tokens.",
      source_ids: ["OWASP_LLM_TOP10", "NIST_SECURE_DEV"],
      tags: ["secrets", "credential_leakage"]
    },
    {
      id: "SW005",
      module_id: "SW02",
      lesson: "Prompt injection in code",
      difficulty: 2,
      interaction: "single_choice",
      prompt: "What is an 'indirect prompt injection' in an AI-powered software application?",
      choices: [
        "When an engineer forgets their GitHub password",
        "When untrusted external data (e.g. user resumes, customer reviews, web scrapes) contains malicious instructions that hijack the AI's intended behavior",
        "When a server runs out of disk space",
        "When SQL queries are executed concurrently"
      ],
      correct: 1,
      explanation: "Indirect prompt injection occurs when malicious instructions embedded in third-party data override system prompts when processed by the LLM.",
      hint: "Untrusted external text acts as executable commands to the model.",
      source_ids: ["OWASP_LLM_TOP10"],
      tags: ["prompt_injection", "security"]
    },

    // SW03
    {
      id: "SW006",
      module_id: "SW03",
      lesson: "Open source licensing",
      difficulty: 2,
      interaction: "single_choice",
      prompt: "If an AI coding model reproduces verbatim code snippets from an AGPL-3.0 licensed repository into a proprietary closed-source commercial product, what risk arises?",
      choices: [
        "The computer operating system will crash",
        "License contamination / copyright infringement that could require open-sourcing the proprietary code or facing litigation",
        "No risk, because AI code has no copyright obligations",
        "The file extension will automatically change"
      ],
      correct: 1,
      explanation: "Copyleft licenses require derivative and incorporating works to be published under identical open terms, creating significant IP contamination risks.",
      hint: "Strong copyleft licenses require downstream code to adhere to open source terms.",
      source_ids: ["NIST_SECURE_DEV"],
      tags: ["licensing", "intellectual_property"]
    },

    // Marketing Questions
    // MK01
    {
      id: "MK001",
      module_id: "MK01",
      lesson: "Hallucinated product specs",
      difficulty: 1,
      interaction: "single_choice",
      prompt: "An AI copywriter generates a product release stating your software 'guarantees 100% immune defense against all zero-day viruses.' What should the marketing manager do?",
      choices: [
        "Publish immediately to boost quarterly sales clicks",
        "Reject or rewrite the claim to match tested technical specifications verified by engineering",
        "Add a tiny illegible footnote saying 'maybe not 100%'",
        "Ask the AI if it is confident in the claim"
      ],
      correct: 1,
      explanation: "Marketers must verify all factual performance claims against verified engineering benchmarks before public dissemination.",
      hint: "Claims must reflect verified technical reality.",
      source_ids: ["FTC_AI_ADVERTISING"],
      tags: ["fact_checking", "brand_safety"]
    },
    {
      id: "MK002",
      module_id: "MK01",
      lesson: "Brand tone and empathy",
      difficulty: 1,
      interaction: "multi_select",
      prompt: "Why should human editors review AI-generated marketing copy prior to campaign release?",
      choices: [
        "To remove repetitive clichés and AI buzzwords",
        "To ensure tone sensitivity during unfolding cultural or geopolitical events",
        "To verify product pricing, discount terms, and dates against the promotion plan",
        "Because AI cannot output uppercase letters"
      ],
      correct: [0, 1, 2],
      explanation: "Human review catches tonal insensitivity, generic buzzwords, and incorrect promotional numbers.",
      hint: "Select reasons related to quality, empathy, and factual accuracy.",
      source_ids: ["FTC_AI_ADVERTISING"],
      tags: ["editorial_review", "brand_voice"]
    },

    // MK02
    {
      id: "MK003",
      module_id: "MK02",
      lesson: "Copyright in AI material",
      difficulty: 2,
      interaction: "single_choice",
      prompt: "According to current U.S. Copyright Office policy, can a completely automated AI-generated image or article receive copyright protection without human authorship?",
      choices: [
        "Yes, the prompt engineer automatically owns 100% copyright",
        "No, copyright law strictly protects only works of human authorship and substantial human creative contribution",
        "Yes, the AI company owns the copyright",
        "Yes, after paying a standard $10 filing fee"
      ],
      correct: 1,
      explanation: "The U.S. Copyright Office requires human authorship. Output generated purely by machine autonomy lacks statutory copyright protection.",
      hint: "Human creative contribution is the constitutional prerequisite for US copyright.",
      source_ids: ["US_COPYRIGHT_AI"],
      tags: ["copyright", "intellectual_property"]
    },
    {
      id: "MK004",
      module_id: "MK02",
      lesson: "Likeness & trademark",
      difficulty: 1,
      interaction: "single_choice",
      prompt: "A brand generates an AI voice replica of a famous living actress without her permission for an audio commercial. What legal right is violated?",
      choices: [
        "Right of publicity and commercial likeness",
        "Patent duration laws",
        "Freedom of information acts",
        "Eminent domain"
      ],
      correct: 0,
      explanation: "Using an individual's recognizable voice or likeness for commercial advertising without authorization violates state right-of-publicity statutes and Lanham Act protections.",
      hint: "Think about personal commercial likeness rights.",
      source_ids: ["US_COPYRIGHT_AI", "FTC_AI_ADVERTISING"],
      tags: ["publicity_rights", "trademarks"]
    },

    // MK03
    {
      id: "MK005",
      module_id: "MK03",
      lesson: "Synthetic reviews & FTC",
      difficulty: 1,
      interaction: "single_choice",
      prompt: "Under FTC consumer protection guidance, is it lawful for a business to publish AI-generated fake customer reviews praising their product?",
      choices: [
        "Yes, if the reviews sound realistic",
        "No, publishing synthetic, fabricated consumer testimonials is deceptive and violates Section 5 of the FTC Act",
        "Yes, if marked as 'sponsored by an algorithm'",
        "Yes, up to 50 fake reviews per product"
      ],
      correct: 1,
      explanation: "Fabricated testimonials deceive consumers and violate FTC rules prohibiting unfair or deceptive trade practices.",
      hint: "Synthetic fake consumer reviews are deceptive practices.",
      source_ids: ["FTC_AI_ADVERTISING"],
      tags: ["ftc", "endorsements", "compliance"]
    },

    // HR Questions
    // HR01
    {
      id: "HR001",
      module_id: "HR01",
      lesson: "Inclusive job specs",
      difficulty: 1,
      interaction: "single_choice",
      prompt: "How can HR practitioners most effectively use AI to optimize job descriptions?",
      choices: [
        "Prompt AI to identify and replace exclusionary, gendered, or aggressive phrasing with clear, skill-based competencies",
        "Let AI invent arbitrary educational prerequisites like mandatory Ivy League degrees",
        "Generate 100-page job postings with complex legal disclaimers",
        "Auto-reject candidates whose names are longer than 10 letters"
      ],
      correct: 0,
      explanation: "AI can help detect gendered wording and clarify role requirements, expanding candidate accessibility.",
      hint: "Focus on de-biasing language and defining clear skills.",
      source_ids: ["EEOC_AI_GUIDANCE", "DOL_AI_WORKPLACE"],
      tags: ["job_descriptions", "diversity_equity"]
    },
    {
      id: "HR002",
      module_id: "HR01",
      lesson: "Competency prompts",
      difficulty: 2,
      interaction: "multi_select",
      prompt: "What guidelines ensure responsible AI prompting when drafting employee interview rubrics?",
      choices: [
        "Base questions directly on documented job duties and observable skills",
        "Explicitly forbid prompts that infer personality traits from demographic factors",
        "Establish standardized scoring criteria for each rating level",
        "Prompt the AI to guess the candidate's marital status"
      ],
      correct: [0, 1, 2],
      explanation: "Objective rubrics anchored in documented job competencies produce fair and legally defensible hiring processes.",
      hint: "Select practices that ensure objective, skill-based evaluations.",
      source_ids: ["EEOC_AI_GUIDANCE"],
      tags: ["interviewing", "fairness"]
    },

    // HR02
    {
      id: "HR003",
      module_id: "HR02",
      lesson: "EEOC algorithmic liability",
      difficulty: 2,
      interaction: "single_choice",
      prompt: "If an AI resume-screening tool automatically scores female or minority candidates significantly lower than male candidates, who bears legal liability under Title VII?",
      choices: [
        "Only the third-party software vendor who wrote the algorithm",
        "The employer using the tool to make selection decisions",
        "The cloud hosting provider",
        "Nobody, because computers cannot have discriminatory intent"
      ],
      correct: 1,
      explanation: "Under EEOC guidance and Title VII, employers remain liable for unlawful disparate impact caused by algorithms used in employment decisions.",
      hint: "The employer making employment decisions is legally accountable.",
      source_ids: ["EEOC_AI_GUIDANCE"],
      tags: ["eeoc", "disparate_impact", "liability"]
    },
    {
      id: "HR004",
      module_id: "HR02",
      lesson: "Four-fifths rule",
      difficulty: 2,
      interaction: "single_choice",
      prompt: "What is the standard benchmark used by the EEOC to identify potential adverse impact in selection procedures?",
      choices: [
        "The 10% variance test",
        "The Four-Fifths (80%) Rule (selection rate for any protected group is less than 80% of the highest group)",
        "The 50/50 coin flip standard",
        "Annual turnover percentages"
      ],
      correct: 1,
      explanation: "The 80% (four-fifths) rule is the established statistical guideline for detecting adverse impact in selection rates.",
      hint: "Look for the four-fifths (80%) threshold.",
      source_ids: ["EEOC_AI_GUIDANCE"],
      tags: ["adverse_impact", "metrics"]
    },
    {
      id: "HR005",
      module_id: "HR02",
      lesson: "ADA accommodations",
      difficulty: 1,
      interaction: "single_choice",
      prompt: "An employer requires candidates to take an AI-driven video interview assessment measuring facial micro-expressions. What does the Americans with Disabilities Act (ADA) require?",
      choices: [
        "Candidates must wear high-definition webcams",
        "The employer must provide reasonable accommodations or alternative assessment formats for candidates with disabilities affected by the tool",
        "Disabled candidates must be automatically disqualified",
        "All candidates must take the test three times"
      ],
      correct: 1,
      explanation: "Under the ADA, employers must provide reasonable alternative evaluation methods if automated screening unfairly penalizes individuals with disabilities.",
      hint: "Reasonable accommodation is an ADA legal mandate.",
      source_ids: ["EEOC_AI_GUIDANCE"],
      tags: ["ada", "accommodations"]
    },

    // HR03
    {
      id: "HR006",
      module_id: "HR03",
      lesson: "Personnel privacy",
      difficulty: 1,
      interaction: "single_choice",
      prompt: "An HR coordinator wants to summarize an employee's confidential medical leave request and disciplinary history using an AI tool. What is the safest policy?",
      choices: [
        "Paste the raw documents with name, employee ID, and medical diagnosis into a public chatbot",
        "Do not upload identifiable personnel and medical records to unapproved public tools; use only authorized, privacy-vetted enterprise systems",
        "Post it in a public Slack channel",
        "Translate it to French first"
      ],
      correct: 1,
      explanation: "Employee disciplinary and health information is confidential. Unapproved external tools present grave privacy and regulatory liabilities.",
      hint: "Confidential personnel data belongs only in approved secure enterprise tools.",
      source_ids: ["DOL_AI_WORKPLACE", "NIST_GAI"],
      tags: ["privacy", "personnel_records"]
    },

    // Education Questions
    // ED01
    {
      id: "ED001",
      module_id: "ED01",
      lesson: "FERPA compliance",
      difficulty: 1,
      interaction: "single_choice",
      prompt: "A high school teacher wants an AI chatbot to write feedback on student essays. The essays include student names, grades, and IEP accommodations. Is uploading them to a public AI tool permissible under FERPA?",
      choices: [
        "Yes, if it helps the teacher finish grading before 5 PM",
        "No, sharing student educational records with third parties without parental consent or enterprise FERPA agreements violates federal law",
        "Yes, because essays are not official records",
        "Yes, if the school principal does not find out"
      ],
      correct: 1,
      explanation: "Under FERPA, student identifiable education records and special education accommodations cannot be disclosed to unapproved external vendors.",
      hint: "Student records are federally protected under FERPA.",
      source_ids: ["FERPA_GUIDE", "US_ED_AI_2026"],
      tags: ["ferpa", "student_privacy"]
    },
    {
      id: "ED002",
      module_id: "ED01",
      lesson: "COPPA & minors",
      difficulty: 2,
      interaction: "single_choice",
      prompt: "What does the Children's Online Privacy Protection Act (COPPA) require before collecting personal data from students under 13 through AI educational tools?",
      choices: [
        "A student signature on paper",
        "Verifiable parental or school-authorized consent with strict limitations on commercial data harvesting",
        "A photo ID verification",
        "Nothing, if the software is free"
      ],
      correct: 1,
      explanation: "COPPA mandates verifiable parental or authorized school consent and prohibits commercial exploitation of children's data under age 13.",
      hint: "COPPA focuses on protecting children under age 13 with verified consent.",
      source_ids: ["FERPA_GUIDE"],
      tags: ["coppa", "child_privacy"]
    },

    // ED02
    {
      id: "ED003",
      module_id: "ED02",
      lesson: "AI detector reliability",
      difficulty: 1,
      interaction: "single_choice",
      prompt: "A commercial AI detector flags a student's history paper as '92% AI-generated'. What should an educator understand about AI detector accuracy?",
      choices: [
        "AI detectors are 100% infallible mathematical proof of cheating",
        "AI detectors have high false-positive rates and frequently misclassify human writing, especially from English Language Learners (ELL)",
        "Detectors only work on mathematical equations",
        "AI detectors never produce false positives"
      ],
      correct: 1,
      explanation: "AI detectors are statistically unreliable, producing false accusations that disproportionately affect non-native English speakers.",
      hint: "AI detectors frequently generate false positives.",
      source_ids: ["US_ED_AI_2026"],
      tags: ["ai_detectors", "academic_integrity"]
    },
    {
      id: "ED004",
      module_id: "ED02",
      lesson: "Holistic evaluation",
      difficulty: 2,
      interaction: "multi_select",
      prompt: "Instead of relying solely on automated detection scores, how should educators evaluate authentic student learning when AI tools are available?",
      choices: [
        "Reviewing drafting version history and incremental revision logs",
        "Conducting brief oral defenses or Socratic check-ins with the student",
        "Assigning in-class synthesized reflections and primary source discussions",
        "Immediately assigning an automatic zero grade upon detector flagging"
      ],
      correct: [0, 1, 2],
      explanation: "Process-oriented assessment (version logs, oral check-ins, in-class synthesis) provides genuine proof of student understanding.",
      hint: "Select constructive, evidence-based assessment methods.",
      source_ids: ["US_ED_AI_2026"],
      tags: ["assessment", "pedagogy"]
    },

    // ED03
    {
      id: "ED005",
      module_id: "ED03",
      lesson: "Socratic prompting",
      difficulty: 1,
      interaction: "single_choice",
      prompt: "Which prompt design best creates an effective AI math tutor for middle school students?",
      choices: [
        "Always solve the entire equation immediately and give the final answer",
        "Act as a Socratic tutor: ask the student what step they took first, guide them with hints, and never give the direct solution without their reasoning",
        "Tell the student math is too hard",
        "Generate 100 solved problems without explanations"
      ],
      correct: 1,
      explanation: "Socratic prompting fosters active learning and critical thinking by offering scaffolding hints rather than spoon-feeding answers.",
      hint: "Look for guidance, hints, and active reasoning.",
      source_ids: ["US_ED_AI_2026"],
      tags: ["socratic_tutoring", "pedagogy"]
    },
    {
      id: "ED006",
      module_id: "ED03",
      lesson: "Curriculum vetting",
      difficulty: 1,
      interaction: "sequence",
      prompt: "Put the steps for creating AI-assisted classroom lesson materials in responsible pedagogical order.",
      choices: [
        "Fact-check all dates, math keys, and citations against state curriculum standards",
        "Distribute materials to students for classroom instruction",
        "Define learning objectives and grade level in the AI prompt",
        "Generate initial draft of lesson worksheets and practice problems"
      ],
      correct: [2, 3, 0, 1],
      explanation: "Define objectives → Generate draft → Fact-check and align to standards → Deliver to students.",
      hint: "Always define goals first and vet thoroughly before distributing to students.",
      source_ids: ["US_ED_AI_2026"],
      tags: ["instructional_design", "workflow"]
    }
  ]
};
