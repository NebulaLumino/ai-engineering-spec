import { createDeepSeek } from '@ai-sdk/deepseek';
import { generateText } from 'ai';

function getDeepSeekClient() {
  return createDeepSeek({ apiKey: process.env.DEEPSEEK_API_KEY ?? '' });
}

export async function POST(req: Request) {
  const { documentType, projectType, systemOverview, functionalRequirements, nonFunctionalRequirements, interfaces, complianceStandards } = await req.json();

  const prompt = `You are a senior systems/software engineer specializing in technical specification documentation. Generate a comprehensive engineering specification document.

**Document Type:** ${documentType}
**Project Type:** ${projectType}
**System Overview:** ${systemOverview}
**Functional Requirements:** ${functionalRequirements}
**Non-Functional Requirements:** ${nonFunctionalRequirements}
**Interface Specifications:** ${interfaces}
**Compliance & Standards:** ${complianceStandards}

**INSTRUCTIONS:**
Generate a complete engineering specification document. Adapt format based on document type:

For System Requirements Specification (SRS):
1. Introduction — Purpose, scope, definitions, references, overview
2. Overall Description — Product perspective, user characteristics, assumptions and dependencies
3. Specific Requirements — All functional requirements with use cases, data flow diagrams described textually, and interface requirements

For Software Design Document (SDD):
1. Introduction — Scope, definitions, references
2. Design Overview — Architecture, design principles, decomposition
3. System Architecture — High-level component diagram, module breakdown
4. Detailed Design — Data structures, algorithms, pseudo-code for critical paths
5. Interface Design — API specifications, error handling

For Interface Control Document (ICD):
1. Interface Overview
2. Interface Identification
3. Data Dictionaries
4. Message/Transaction Specifications
5. Protocol Specifications
6. Error Handling

For Test Plan:
1. Test Scope & Objectives
2. Test Strategy
3. Test Environment
4. Test Cases by requirement
5. Acceptance Criteria
6. Test Schedule

Common Sections Across All Types:
- **Functional Requirements** — Numbered requirements with "The system shall..." language
- **Non-Functional Requirements** — Performance, security, reliability, scalability, availability
- **Risk Analysis** — Technical risks and mitigations
- **Traceability Matrix** — Link requirements to design components/test cases
- **Acceptance Criteria** — Measurable success criteria

Format with proper section numbering (e.g., 1.2.3), tables for requirements traceability, and technical precision. Use "shall" for mandatory requirements, "should" for recommended.`;

  const client = getDeepSeekClient();
  const model = client('deepseek-chat');

  const { text } = await generateText({ model, prompt });

  return new Response(text, { status: 200, headers: { 'Content-Type': 'text/plain' } });
}
