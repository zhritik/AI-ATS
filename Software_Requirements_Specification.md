# Software Requirements Specification (SRS)
## Project Title: AI Assistive Technology Specialist (AI-ATS)

---

### Version History
| Version | Date | Description | Author |
|----------|------|--------------|--------|
| 1.0 | 2025-01-23 | Initial Draft | Hritik Zurange |

---

## 1. Introduction

### 1.1 Purpose
The purpose of this document is to define the software requirements for the **AI Assistive Technology Specialist (AI-ATS)** web application.  
AI-ATS is an intelligent, web-based system designed to assist **teachers, parents, and assistive technology (AT) specialists** in identifying and recommending suitable **assistive technology tools and strategies** for students with diverse learning needs.

The SRS serves as a detailed guide for developers, designers, and stakeholders to ensure a shared understanding of the system's functionality, behavior, and constraints.

---

### 1.2 Scope
AI-ATS acts as a **virtual AT consultant** that analyzes user-provided descriptions of a student's learning challenges and produces:
- Targeted assistive technology recommendations (categorized as low-tech, mid-tech, or high-tech)
- Rationales for each recommendation
- Implementation and follow-up plans
- Optional structured SETT (Student–Environment–Tasks–Tools) analysis

The system leverages:
- **React** for the frontend user interface  
- **Node.js / Express** for backend and API handling  
- **OpenAI API** for AI reasoning and language generation  
- **JSON-based knowledge grounding** for real AT tool data

The primary goal is to provide **accurate, ethical, and easy-to-use AT recommendations** grounded in educational best practices.

---

### 1.3 Definitions, Acronyms, and Abbreviations
| Term | Definition |
|------|-------------|
| **AI** | Artificial Intelligence |
| **AT** | Assistive Technology |
| **SETT** | Student–Environment–Tasks–Tools framework used for AT consideration |
| **IEP** | Individualized Education Program |
| **Low-Tech / Mid-Tech / High-Tech** | Levels of assistive technology complexity |
| **JSON** | JavaScript Object Notation |
| **REST API** | Representational State Transfer Application Programming Interface |
| **UI** | User Interface |
| **WCAG** | Web Content Accessibility Guidelines |
| **PII** | Personally Identifiable Information |

---

### 1.4 References
- Joy Zabala (2005). *The SETT Framework: A Model for AT Decision-Making.*
- Individuals with Disabilities Education Act (IDEA) 2004.
- OpenAI API Documentation (https://platform.openai.com/docs)
- W3C Web Accessibility Guidelines (WCAG 2.1)

---

### 1.5 Overview
The remainder of this document provides:
- A detailed description of the system's functionality and features
- System interfaces and data flow
- Non-functional requirements (usability, performance, security)
- Assumptions and dependencies

---

## 2. Overall Description

### 2.1 Product Perspective
AI-ATS is a **standalone web application** with client-server architecture:
- **Frontend:** React application (HTML5, CSS3, JavaScript)
- **Backend:** Node.js with Express API routes
- **External Services:** OpenAI API for reasoning and natural language generation
- **Knowledge Base:** Local JSON dataset of verified assistive technology tools categorized by functional area

Data Flow:
1. User inputs student information and context.
2. Backend structures the input and enriches it with knowledge-base data.
3. OpenAI API processes and returns structured recommendations.
4. Frontend displays organized suggestions and an action plan.

---

### 2.2 Product Functions
Core system functionalities include:

| Function | Description |
|-----------|--------------|
| **Quick Mode Input** | Users describe a student's challenges in one or two sentences for fast recommendations. |
| **Expert Mode (SETT Framework)** | Structured form to input detailed Student, Environment, Tasks, and Tools data. |
| **AI Recommendation Generation** | Backend composes structured prompts, sends them to OpenAI, and parses the output into JSON. |
| **Tool Categorization** | Outputs organized by low-, mid-, and high-tech assistive technologies. |
| **Rationale & Plan Generation** | Each recommendation includes reasoning and step-by-step implementation guidance. |
| **Knowledge Base Integration** | AI references predefined, real-world AT tools to increase reliability and accuracy. |
| **Report Export** | Users can download a generated summary as a PDF for record keeping. |
| **Accessibility Support** | Simple UI design, readable text, keyboard navigation, and optional text-to-speech output. |

---

### 2.3 User Classes and Characteristics
| User Type | Description | Technical Skill |
|------------|--------------|----------------|
| **General Education Teacher** | Seeks quick AT ideas for classroom support | Basic |
| **Special Education Teacher** | Needs structured recommendations and plans for IEP discussions | Intermediate |
| **Assistive Technology Specialist** | Uses Expert Mode for professional-level analysis | Advanced |
| **Parent / Guardian** | Seeks understandable AT suggestions to advocate for their child | Basic |
| **Administrator** | Reviews exported reports for documentation | Basic |

---

### 2.4 Operating Environment
- **Frontend:** Browser-based (Chrome, Edge, Firefox, Safari)
- **Backend:** Node.js 20+ running on Vercel, Render, or AWS
- **API Integration:** OpenAI API (GPT-4 or GPT-4o-mini)
- **Database / Storage:** Local JSON files or lightweight NoSQL DB (optional)
- **OS Support:** Cross-platform (Windows, macOS, Linux)

---

### 2.5 Design and Implementation Constraints
- Must comply with **WCAG 2.1 accessibility standards**
- Must include **data privacy disclaimer** (no PII storage)
- Limited to **stateless session architecture**
- Must return AI responses within **10 seconds**
- Must handle **rate limiting** for OpenAI API requests

---

### 2.6 User Documentation
- Online help section explaining SETT concepts and AT terminology
- "How It Works" page describing AI reasoning
- Example use cases and sample reports

---

### 2.7 Assumptions and Dependencies
- Reliable internet connection for OpenAI API calls
- Valid OpenAI API key configured in environment variables
- Users input data ethically and without personally identifiable information
- Browser supports modern JavaScript features (ES6+)

---

## 3. System Features

### 3.1 Feature 1: Quick Mode (Basic Input)
**Description:**  
Users can enter a short free-text description of a student's needs.  
The AI generates a summary, categorized recommendations, and a short plan.

**Inputs:**
- Student's main challenges or goals

**Outputs:**
- Structured AI recommendations grouped by area and tech level

**Functional Requirements:**
- FR1.1: Accept single text input.
- FR1.2: Validate input for minimum character length.
- FR1.3: Display progress while generating.
- FR1.4: Show recommendations with rationale.

---

### 3.2 Feature 2: Expert Mode (SETT Framework)
**Description:**  
Allows users to input structured data under Student, Environment, Tasks, and Tools categories.

**Inputs:**
- Student characteristics
- Environmental context
- Tasks and academic activities
- Tools tried so far

**Outputs:**
- Detailed AT recommendations
- SETT-based rationale and follow-up plan

**Functional Requirements:**
- FR2.1: Support collapsible sections for each SETT category.
- FR2.2: Allow partial completion (not all fields required).
- FR2.3: Provide tooltips with definitions.
- FR2.4: Submit structured JSON payload to backend.

---

### 3.3 Feature 3: AI Recommendation Engine
**Description:**  
The backend processes structured prompts with context, calls OpenAI API, and parses results into a standardized JSON schema.

**Functional Requirements:**
- FR3.1: Implement REST endpoint `/api/suggest`.
- FR3.2: Append local knowledge-base data to AI prompt.
- FR3.3: Parse OpenAI output and validate JSON schema.
- FR3.4: Handle API errors and provide fallback responses.

---

### 3.4 Feature 4: Knowledge Base Integration
**Description:**  
System maintains a JSON file of real-world assistive tools organized by domain and tech level.

**Functional Requirements:**
- FR4.1: Define categories (Reading, Writing, Communication, Access, etc.)
- FR4.2: Include 3–5 verified tools per category.
- FR4.3: Merge with AI-generated reasoning during prompt construction.

---

### 3.5 Feature 5: Plan and Report Generation
**Description:**  
AI output includes a recommended plan of action with follow-up suggestions.

**Functional Requirements:**
- FR5.1: Format plan as numbered steps.
- FR5.2: Allow user to export results as PDF.
- FR5.3: Display professional disclaimer.

---

## 4. External Interface Requirements

### 4.1 User Interfaces
- Clean, accessible web UI using **React + Tailwind CSS**
- Two primary pages:
  1. Input Form (Quick/Expert)
  2. Recommendations & Plan Page
- Components: Input fields, category cards, loading spinner, export button

### 4.2 Hardware Interfaces
- No specialized hardware required

### 4.3 Software Interfaces
| Interface | Description |
|------------|--------------|
| **OpenAI API** | Used for generating AI recommendations |
| **PDF Export Library** | Used for report generation |
| **JSON Parser** | For validating AI output structure |

### 4.4 Communications Interfaces
- HTTPS-based REST API between frontend and backend
- CORS-enabled secure communication
- JSON payload structure for all data exchange

---

## 5. Non-Functional Requirements

| Category | Requirement |
|-----------|-------------|
| **Performance** | AI response time < 10 seconds per request |
| **Usability** | Accessible design (WCAG 2.1 AA compliance) |
| **Reliability** | 99% uptime under normal operation |
| **Security** | No user data stored; use HTTPS and environment variables |
| **Maintainability** | Modular React components, Express routing |
| **Scalability** | Can support multiple concurrent users through stateless design |
| **Portability** | Runs on all major browsers |
| **Ethical Compliance** | Displays AI use disclaimer; no medical or diagnostic claims |

---

## 6. Other Requirements
- The system must include an **"About AI-ATS"** page explaining how recommendations are generated.
- Must include **clear disclaimers**: "This tool provides informational guidance only."
- The interface should allow **dark mode** for accessibility.
- The design must use **plain language** and avoid jargon for non-specialist users.

---

## 7. Appendices

### Appendix A – Example Knowledge Base Structure
```json
{
  "reading": {
    "lowTech": ["Colored overlays", "Reading rulers"],
    "midTech": ["Read&Write Chrome", "Natural Reader"],
    "highTech": ["Kurzweil 3000", "Bookshare"]
  },
  "writing": {
    "lowTech": ["Graphic organizers", "Pencil grips"],
    "midTech": ["Co:Writer", "Google Voice Typing"],
    "highTech": ["Grammarly EDU", "Ginger"]
  }
}
```

### Appendix B – API Schema Definitions
```json
{
  "request": {
    "mode": "quick" | "expert",
    "input": {
      "description": "string",
      "sett": {
        "student": "string",
        "environment": "string", 
        "tasks": "string",
        "tools": "string"
      }
    }
  },
  "response": {
    "summary": "string",
    "recommendations": [
      {
        "category": "string",
        "techLevel": "low" | "mid" | "high",
        "tools": ["string"],
        "rationale": "string"
      }
    ],
    "implementationPlan": ["string"],
    "followUp": ["string"]
  }
}
```

---

## 8. Project Phases

### Phase 1: Foundation & Core Infrastructure (Weeks 1-2)
**Deliverables:**
- Project setup and configuration
- Basic React frontend structure
- Node.js/Express backend foundation
- Environment configuration
- Basic routing and API structure

**Key Components:**
- Frontend: React app with Tailwind CSS
- Backend: Express server with basic middleware
- Configuration: Environment variables, package.json
- Documentation: README, development setup guide

### Phase 2: Knowledge Base & Data Layer (Weeks 3-4)
**Deliverables:**
- Comprehensive AT knowledge base (JSON)
- Data validation schemas
- API endpoints for knowledge base access
- Data categorization and organization

**Key Components:**
- Knowledge base JSON files
- Data validation middleware
- API routes for data access
- Documentation: Knowledge base structure

### Phase 3: Quick Mode Implementation (Weeks 5-6)
**Deliverables:**
- Quick mode UI components
- OpenAI API integration
- Basic recommendation engine
- Response parsing and validation

**Key Components:**
- Quick mode form component
- OpenAI API service
- Recommendation parsing logic
- Basic error handling

### Phase 4: Expert Mode (SETT Framework) (Weeks 7-8)
**Deliverables:**
- SETT framework UI
- Structured data collection
- Enhanced AI prompts for expert mode
- Advanced recommendation logic

**Key Components:**
- SETT form components
- Data validation for structured input
- Enhanced AI prompt engineering
- Expert mode recommendation engine

### Phase 5: UI/UX Enhancement & Accessibility (Weeks 9-10)
**Deliverables:**
- Polished user interface
- WCAG 2.1 compliance
- Dark mode support
- Responsive design
- Loading states and error handling

**Key Components:**
- Enhanced UI components
- Accessibility features
- Dark mode implementation
- Mobile responsiveness
- User feedback systems

### Phase 6: Report Generation & Export (Weeks 11-12)
**Deliverables:**
- PDF report generation
- Export functionality
- Professional formatting
- Disclaimer and legal text

**Key Components:**
- PDF generation service
- Report templates
- Export UI components
- Legal disclaimers

### Phase 7: Testing & Quality Assurance (Weeks 13-14)
**Deliverables:**
- Unit tests for core functionality
- Integration tests for API endpoints
- User acceptance testing
- Performance optimization
- Security audit

**Key Components:**
- Test suites (Jest, React Testing Library)
- API testing (Supertest)
- Performance monitoring
- Security validation

### Phase 8: Deployment & Documentation (Weeks 15-16)
**Deliverables:**
- Production deployment
- User documentation
- Admin documentation
- Monitoring and logging
- Final testing in production environment

**Key Components:**
- Production deployment configuration
- User guides and help documentation
- System monitoring
- Performance metrics
- Backup and recovery procedures

---

## 9. Technical Architecture

### 9.1 System Architecture
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Frontend │    │  Express Backend │    │   OpenAI API    │
│                 │    │                 │    │                 │
│ - Quick Mode    │◄──►│ - API Routes    │◄──►│ - GPT-4/GPT-4o  │
│ - Expert Mode   │    │ - Knowledge Base│    │ - Text Generation│
│ - Results View  │    │ - AI Integration│    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### 9.2 Technology Stack
- **Frontend:** React 18, TypeScript, Tailwind CSS, React Router
- **Backend:** Node.js, Express.js, TypeScript
- **AI Integration:** OpenAI API (GPT-4/GPT-4o-mini)
- **Data Storage:** JSON files (local), optional MongoDB for scaling
- **PDF Generation:** jsPDF or Puppeteer
- **Testing:** Jest, React Testing Library, Supertest
- **Deployment:** Vercel (frontend), Railway/Render (backend)

### 9.3 Security Considerations
- No persistent user data storage
- API key management through environment variables
- HTTPS enforcement
- Input validation and sanitization
- Rate limiting for API calls
- CORS configuration

---

## 10. Risk Assessment

### 10.1 Technical Risks
| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| OpenAI API rate limits | High | Medium | Implement caching, fallback responses |
| API response time > 10s | Medium | Low | Optimize prompts, implement timeout |
| Browser compatibility | Medium | Low | Progressive enhancement, polyfills |

### 10.2 Business Risks
| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Inaccurate recommendations | High | Medium | Extensive testing, expert review |
| Legal liability concerns | High | Low | Clear disclaimers, legal review |
| User adoption challenges | Medium | Medium | User testing, iterative design |

---

## 11. Success Criteria

### 11.1 Functional Success
- ✅ Quick mode generates relevant recommendations in < 10 seconds
- ✅ Expert mode provides detailed SETT-based analysis
- ✅ Knowledge base contains 50+ verified AT tools
- ✅ PDF export generates professional reports
- ✅ WCAG 2.1 AA compliance achieved

### 11.2 Non-Functional Success
- ✅ 99% uptime during business hours
- ✅ Page load time < 3 seconds
- ✅ Mobile responsiveness across devices
- ✅ Zero security vulnerabilities in production
- ✅ User satisfaction score > 4.0/5.0

---

*End of Document*
