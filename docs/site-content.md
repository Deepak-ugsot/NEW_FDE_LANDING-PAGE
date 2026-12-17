# FDE course page: content reference

This is the content of the current live page at https://sot.upgrad.com/courses/fde/, copied on 2026-12-14. Use it as the source of truth for copy while the page is rebuilt component by component.

---

## Design tokens (from the live site)

| Token | Value | Use |
|---|---|---|
| `accent` / `flame` | `#e6161f` | Primary red (CTAs, footer bg) |
| `accent-deep` | `#b81118` | Red hover/pressed |
| `accent-light` | `#f23a42` | Red highlight |
| `on-accent` | `#fff` | Text on red |
| `ink` / `black` | `#000` | Page background |
| `ink-deep` | `#121212` | Hero card background |
| `ink-raised` | `#2a2a2a` | Raised surfaces |
| `ink-line` | `#3a3a3a` | Borders and dividers |
| `paper` | `#f3efef` | Light surfaces |
| `mist` | `#d9d9d9` | Light grey |
| `muted` | `#c8c6c6` | Muted text |
| `sage` | `#a3a3a3` | Secondary text |
| `dim` | `#999` | Dim text |

- **Body font:** Inter
- **Display/heading font:** Urbanist
- **Mono:** system monospace (used for the terminal block)
- The overall theme is dark: a black page, `#121212` rounded cards (32px radius) and red accents.

## Assets on the live site

- The logo is `/courses/fde/assets/usotlogo.png`.
- The mentor photo is `/courses/fde/assets/Vishwa_mohan.png`.
- Past-experience logos are in `/courses/fde/assets/logos/`: oracle.svg, walmart.svg, paypal.svg, linkedin-mono.svg, physics-wallah.svg and upgrad-sot.webp.
- There are six project images: resume, pickflick, ai_Auditor, MindMapAI, EmployeeAttendance and Healthcare.
- There is a sample certificate image, `dummy_certificate`.
- Five "unlock" feature images are numbered 1 to 5 (`.webp`).

## External links

- **YouTube course:** https://www.youtube.com/@upGrad_edu
- **YouTube (footer):** https://www.youtube.com/@upGradSchoolofTechnology
- **Mentor LinkedIn:** https://www.linkedin.com/in/vishwa-mohan/
- **Company LinkedIn:** https://www.linkedin.com/company/upgrad-school-of-technology/posts/
- **Privacy policy:** https://sot.upgrad.com/privacy-policy

---

## Page sections, in order

### 0. Header / Navbar
- **Logo:** "AI Forward Deployed Engineer Program by Vishwa Mohan". It links to `#top`.
- **Nav links:** Why FDE (`#why-fde`), Curriculum (`#curriculum`), Projects (`#projects`), Mentor (`#mentor`), FAQ (`#faq`).
- **CTA:** Apply now (`#apply`)
- **Mobile:** the menu opens and closes with "Open menu" and "Close menu" buttons.
- **Banner strip (marquee):** FDE Program · The loop: Discover · Build · Deploy · Own · Mentor: Vishwa Mohan · The goal: AI that survives production

### 1. Hero (`#top`)
- **Eyebrow:** AI Forward Deployed Engineer Program
- **H1:** AI that moves from demo to deployment.
- **Byline:** by upGrad School of Technology with Vishwa Mohan
- **Lead:** Learn how to take AI from an interesting prototype to a system that works inside a real business.
- **Sub:** Learn to identify the right problem, work with stakeholders, design the solution, build across the stack, deploy into real environments, and take ownership of the outcome.
- **CTAs:** "Explore the program" (links to `#apply`) and "Download brochure" (a button).
- **Price badge:** ₹99 (Incl. of GST) · Full platform access for 3 months · "Unlock it" (links to `#platform`).
- **Visual: client-engagement card ("week 06")**
  1. Discover: Stated problem vs. the real one (done)
  2. Build: RAG + agents on the client's data (done)
  3. Deploy: Inside their VPC, behind their SSO (live)
  4. Own: Evals, cost and adoption (next)
- **Visual: terminal**
  ```
  $ fde deploy --env client-vpc
  ✓ golden-set evals passed
  ✓ PII guardrails enabled
  ✓ SSO (OIDC) connected
  → canary: 10% of support team
  $
  ```

### 2. Logo marquee
- **Title:** Companies building FDE teams today
- **Companies:** OpenAI, Anthropic, Palantir, Stripe, Google Cloud, Salesforce, McKinsey, BCG. The list loops.

### 3. Why FDE (`#why-fde`)
- **Eyebrow:** Why Forward Deployed Engineering?
- **H2:** Building the demo / is only the beginning.
- **Body:**
  - AI can look impressive in a prototype.
  - The real challenge begins when you have to connect it to existing systems, work with imperfect data, handle real users, meet business requirements, and make it reliable enough to use every day.
  - That's where the Forward Deployed Engineer comes in.
- **Sub-heading:** From possibility to production.
- **Intro:** Businesses don't just need people who can experiment with AI. They need engineers who can:
  1. **Understand the problem:** Work directly with stakeholders to identify where AI can create meaningful value.
  2. **Build the solution:** Turn an idea into a working system across models, software, data, and infrastructure.
  3. **Deploy it for real:** Navigate the constraints of an actual business environment and make the system usable.
  4. **Own what happens next:** Measure results, iterate, improve reliability, and keep the system working.
- **Closing:** The future of AI isn't just about better models. / It's about better deployment.

### 4. Free course (`#free-course`)
- **Eyebrow:** Free on YouTube
- **H2:** Free to watch. Yours to build.
- **Body:** The whole course content is FREE on YouTube.
- **CTA:** Watch free on YouTube
- **Note:** Hands-on practice, extra resources at just ₹99 (Incl. of GST) for 3 months.
- **CTA 2:** Unlock practice · ₹99 (Incl. of GST) / 3 MONTHS
- The section has a two-step indicator (01, 02).

### 5. What ₹99 unlocks (`#why-paid`)
- **Eyebrow:** What ₹99 (Incl. of GST) unlocks
- **H2:** Watch it FREE. Unlock the full experience for ₹99 (Incl. of GST).
- **Sub:** The lessons stay free on YouTube. At ₹99 (Incl. of GST), you get everything that turns watching into doing.
- **Feature cards** (each has a mock visual):
  1. **Structured notes:** Module-by-module notes that follow the videos, so you revise in minutes instead of rewatching hours.
     - The visual is "MODULE 04 · NOTES: RAG pipelines, end to end", with three points: Chunk by meaning, not by length · Re-rank before you generate · Cite a source in every answer.
  2. **Practice projects:** Hands-on projects for every module, so you build the systems yourself instead of only watching them being built.
     - The visual is `support_agent.py` with "12 / 12 tests passed":
       ```python
       def answer(query):
           docs = retrieve(query, k=8)
           ranked = rerank(query, docs)
           return llm.generate(ranked)
       ```
  3. **Learning platform:** One place for the whole course: lessons, notes, projects and your progress.
     - The visual is "Course progress 64%".
  4. **Community:** Learn alongside other engineers on the same path. Ask questions, share what you build and get unstuck faster.
     - The visual is a chat bubble: "Got my agent working!"
  5. **Job-related information:** Hear about FDE and applied-AI roles as you work through the program.
     - The visual shows two job cards: "Forward Deployed Engineer · Applied AI · Bengaluru · New role" and "AI Solutions Engineer · GenAI · Remote · New role".
  6. **Certificate:** Finish the program and earn a certificate you can add to your resume and LinkedIn profile.
     - The visual is a certificate: CERTIFICATE OF COMPLETION · AI Forward Deployed Engineer · Awarded to Your Name.
- **Certificate block**
  - **Eyebrow:** Certificate
  - **H3:** Finish the program. Earn the certificate.
  - **Body:** Successfully complete the modules and the projects, and upGrad School of Technology issues a certificate with your name on it — one more line on your profile that says you have built this, not just watched it.
- **Pricing card**
  - **Eyebrow:** Full access · /UNLOCK
  - **H3:** Start learning today.
  - **Body:** Keep the free lessons and add the notes, projects and community that make them stick.
  - **Price:** ₹99 (Incl. of GST) · FULL PLATFORM ACCESS FOR 3 MONTHS · VIDEO LESSONS FREE ON YOUTUBE
  - **Inclusions:** Structured notes · Practice projects · Learning platform · Community · Job-related information · Certificate
  - **CTA:** Unlock it for ₹99 (Incl. of GST) / 3 MONTHS
  - **Secondary link:** Or keep watching free on YouTube

### 6. Projects (`#projects`)
- **Eyebrow:** Projects
- **H2:** What you'll ship.
- **Skip link:** Skip projects ↘
- **Carousel:** six cards, each with an image, a title and two tags. A counter shows "01 / 06".
  1. AI Resume/Job-Description Matcher (ATS Scorer) · AI Application · Recruiting
  2. PickFlick — Group Movie Night Decision Solver · Decision Solver · Entertainment
  3. AI Accessibility Auditor · AI Application · Web Accessibility
  4. MindMapAI — AI Idea-to-Structure Visual Thinking Tool · AI Application · Productivity
  5. Employee Attendance & Payroll Processing Engine · Processing Engine · HR & Payroll
  6. Healthcare Appointment & Patient Queue Management System · Management System · Healthcare

### 7. Curriculum (`#curriculum`)
- **Eyebrow:** Curriculum
- **H2:** The structured FDE curriculum you'll follow.
- **Stats:** 9 PHASES · 47 MODULES · 350+ TOPICS
- **Layout:** a phase tab list on the left, the selected phase's modules and topics in a panel, and "Previous" / "Next phase" buttons with an "01 / 09" counter. On mobile it becomes an accordion.
- The full curriculum is listed in the [Appendix](#appendix-full-curriculum).

### 8. Course intro (`#course-intro`)
- **H2:** The program built to make you an industry-ready FDE.
- **Sub:** Designed for engineers who want to own AI deployments end to end, all the way into production.

### 9. What is an FDE (`#what-is-fde`)
- **Eyebrow:** WHAT IS AN FDE?
- **Body:** An FDE takes AI where it matters most: into the real world. A Forward Deployed Engineer works closely with customers and teams to turn complex business problems into working technical solutions. They operate across the entire journey — understanding the problem, designing the approach, building the system, integrating it with existing infrastructure, deploying it, and improving it based on real-world feedback.
- **H2:** One role. / Multiple disciplines.
- **Sub:** It's a role that combines the mindset of an engineer with the context of a product builder and the proximity of a customer-facing problem solver.
- **List label:** AN FDE MAY WORK ACROSS
  - **Software Engineering:** Build robust applications and production systems.
  - **AI & Machine Learning:** Apply models and AI capabilities to practical problems.
  - **Platform & Infrastructure:** Make systems reliable, scalable, secure, and usable.
  - **Solutions Architecture:** Design solutions around the constraints of a specific business.
  - **Product & Customer Discovery:** Understand what actually needs to be built — not just what can be built.
- **Closing:** The FDE's job isn't simply to build AI. / It's to make AI work.

#### 9b. Who is an FDE
- **Eyebrow:** Who is an FDE?
- **H2:** Who is a Forward Deployed Engineer?
- **Body:**
  - A Forward Deployed Engineer sits where technology meets the real world.
  - They combine technical depth with problem-solving, customer context, and ownership — taking an idea all the way from a business problem to a working system.
- **Cards:**
  1. **01 · BUILD: Turn ideas into working systems.** Design and build production-ready applications using software, data, AI models, and modern engineering practices. Tag: Software Engineering.
  2. **02 · DEPLOY: Make them work in the real world.** Integrate systems into existing environments, handle real-world constraints, and build for reliability, scale, and usability. Tag: Platform Engineering.
  3. **03 · SOLVE: Solve the problem, not just the technical task.** Work with stakeholders to understand the underlying problem, adapt the solution to the environment, and continuously improve it based on what actually happens in production. Tag: Solutions Architecture.
- **Center badge:** Forward Deployed AI Engineer · BUILD • DEPLOY • SOLVE

#### 9c. Market signal
- **Eyebrow:** The market signal
- **H2:** The market is moving from AI experiments to AI in production
- **Body:**
  - AI models are increasingly accessible. The harder problem is making them work inside real businesses — with real data, real systems, real users, and real constraints.
  - That is creating demand for a new kind of engineer: someone who can understand the business problem, build the solution, deploy it in the real world, and stay accountable for what happens next.
- **CTA:** Apply to the next cohort
- **List label:** The opportunity
  - **AI adoption is accelerating:** Businesses are moving beyond experimentation and looking for people who can turn AI capabilities into working systems.
  - **The deployment gap is growing:** Knowing how to use an AI model is different from engineering a reliable solution around it.
  - **Production skills matter:** The value of AI comes from what actually gets adopted, used, and integrated into a business.
  - **The role is evolving:** Forward Deployed Engineering sits at the intersection of software, AI, product, and the customer.

### 10. Mentor (`#mentor`)
- **Name:** Vishwa / Mohan (the name is split across two lines). Title: Founder & CEO, upGrad School of Technology.
- **Eyebrow:** Meet your mentor
- **H2:** Learn from someone who has built at scale.
- **Body:** Vishwa Mohan is the Founder & CEO of upGrad School of Technology. Before that, he worked at Oracle, Walmart, PayPal, LinkedIn and PW.
- **Badges:** Top 40 CIOs '23 · IIT (BHU) graduate
- **PAST EXPERIENCE logos:** Oracle, Walmart, PayPal, LinkedIn, Physics Wallah
- **CTA:** Connect on LinkedIn

### 11. FAQ (`#faq`), accordion
- **H2:** Frequently asked / questions
- **Sub:** Everything you need to know before you start. Still unsure? Apply and we'll get in touch.
- **CTA:** Apply now

1. **Who is this program for?** Engineers who want to take AI from a promising demo to a system a real business runs on: scoping the problem with the client, building across the stack, shipping it into their environment and owning the outcome.
2. **What exactly is a Forward Deployed Engineer?** An engineer who works embedded with the customer. The role began at Palantir, and today OpenAI, Anthropic and Salesforce are building FDE teams, because AI only pays off once it works inside a real business.
3. **Do I need prior AI or machine learning experience?** No. The curriculum starts with the FDE role and Python fundamentals, then builds up through LLMs, RAG and agents to deployment, system design and the FDE craft.
4. **How long is the program?** The whole course content in the 9 phases is FREE on YouTube. When you purchase the LMS for ₹99 (Incl. of GST) for 3 months, you get access to 23 hands-on projects that take their due time to complete.
5. **What will I build?** When you buy the LMS for ₹99 (Incl. of GST) for 3 months, you get access to 23 hands-on labs across the phases, from a Northstar data pipeline and orders API to an AI support copilot, an enterprise support agent and a full production deployment, plus an Autonomous Business Operations Agent project.
6. **Who teaches the program?** Vishwa Mohan, Founder & CEO, upGrad School of Technology. Before that he worked at Oracle, Walmart, PayPal, LinkedIn and PW.
7. **Will I get a certificate?** Yes. You'll get a certificate of completion from upGrad School of Technology once you successfully complete the course, assignments, and projects.
8. **Does the program guarantee placement?** No. Paid learners can see relevant openings, such as Forward Deployed Engineer and AI Solutions Engineer roles, in the LMS. The program doesn't promise placement or a particular salary.
9. **Is the program really free?** Yes. All the course content is free on YouTube. You pay only if you want the full FDE experience via the LMS, which costs ₹99 (Incl. of GST) for 3 months.
10. **What does the ₹99 fee include?** For ₹99 (Incl. of GST) you get 3 months of access to structured videos, notes, assignments, project code files, the learning platform, the learner community, job-related information, and a certificate of completion.
11. **What happens after the 3 months?** The access to the LMS expires. If a learner renews after 3 months, they get access to the content back along with access to the community.
12. **Is there a refund policy?** No. Fees once paid are non-refundable.

### 12. Footer (red `accent` background, 32px top radius)
- **Marquee:** "Ready to become an FDE? · Apply now" (repeats)
- **Lead form**
  - **Heading:** Want cohort dates and program updates?
  - **Fields:** Name, E-mail, Phone number
  - **Checkbox:** I agree with the privacy statement
  - **Submit:** Get the updates
- **Columns**
  - **Program:** Why FDE · Curriculum · Projects · Mentor · FAQ
  - **Get started:** Apply now · Download brochure
  - **Mentor:** Vishwa Mohan, Founder & CEO, upGrad School of Technology
- **Social:** YouTube · LinkedIn
- **Bottom bar:** © 2026 AI Forward Deployed Engineer Program · Privacy Statement · Terms & Conditions · by Vishwa Mohan
- **Disclaimer (verbatim):**

  > Disclaimer: upGrad School of Technology is not a college/ university, and the AI Forward Deployed Engineer Program is offered for upskilling purposes only. All video lessons are available free of charge on the upGrad School of Technology YouTube channel; free access is limited to viewing video content and does not constitute enrolment in a course. Notes, assignments, projects, leaderboard, community access and the certificate of completion are available only to learners who subscribe to the LMS at ₹99 (inclusive of GST) for a period of three months from the date of enrolment; the subscription does not auto-renew. Projects and labs are simulated, industry-inspired exercises designed for learning purposes and do not involve deployment for any actual business or client; individual review or feedback on projects is / is not provided. The certificate of completion is issued by upGrad School of Technology on meeting the completion criteria in the LMS and is not a degree, diploma or accredited qualification. The programme does not guarantee employment, placement, interviews or salary outcomes. AMA sessions are held periodically, subject to scheduling, and may be modified or discontinued. Role descriptions and examples in this brochure are simplified, indicative and for illustration only; actual responsibilities vary by organisation. Images are for representation purposes only. YouTube is a trademark of Google LLC, and this programme is not endorsed by or affiliated with YouTube or Google. Terms and conditions apply.

---

## Appendix: full curriculum

### PHASE 01 — FDE Foundations, Git & Python Engineering (4 modules)

**1.1 What is a Forward Deployed Engineer?**
- FDE Role
- FDE Responsibilities
- FDE Mindset

**1.2 Git & GitHub Basics**
- Git Fundamentals
- Working with Changes
- Branching
- Remote Repository

**1.3 Python Fundamentals**
- Python Basics
- Control Flow
- Data Structures
- Functions
- Modules & Packages
- Working with Data
- Error Handling
- Object Oriented Programming

**1.4 Python Advanced**
- Python Project Development
- Pydantic
- API Basics
- FastAPI Fundamentals, Setup & Project Structure
- Path & Query Parameters
- Path Operations & HTTP Methods
- Pydantic Models, Status Codes & Error Handling
- Dependency Injection & API Documentation
- Running, Configuration & API Testing
- Async Programming
- FastAPI Mini Project — Complete API

### PHASE 02 — Applied AI I: LLMs, LangChain & RAG (5 modules)

**2.1 LLM Engineering**
- LLM fundamentals
- Tokens
- Context windows
- Transformers — conceptual understanding
- Embeddings
- Inference
- Model capabilities
- Open vs proprietary models

**2.2 Prompt & Context Engineering**
- Prompt Engineering Fundamentals
- Prompt Structure & Instructions
- Prompting Techniques
- Structured Prompts
- Prompting Frameworks
- Context Engineering Fundamentals
- Building Effective Context
- Output Control & Structured Outputs
- Prompt & Context Testing
- Prompt Optimization
- Engineering Practices
- Basic Prompt Security Awareness
- End-to-End Practice

**2.3 Model Selection**
- Model Selection Fundamentals
- Understanding Model Requirements
- Key Factors in Model Selection
- Model Evaluation and Comparison
- Selecting the Right Model
- Practical Model Selection

**2.4 LangChain**
- LangChain Fundamentals
- Chat Models & Messages
- Prompt Templates
- Structured Output & Output Parsers
- LCEL & Runnables
- Tool Calling
- Chat History & Context Management
- Cost, Caching & Debugging
- Streaming, Serving & Testing

**2.5 RAG Engineering**
- RAG Fundamentals
- Document Ingestion and Preparation
- Embeddings and Vector Foundations
- Vector Stores and Vector Databases
- Building a Basic RAG Pipeline
- Retrieval Engineering
- RAG Evaluation and Iteration
- Advanced RAG Techniques and Architectures
- Enterprise RAG: Security, Access, and Data Management

### PHASE 03 — Applied AI II: Agents, MCP, Data & Engineering Fundamentals (10 modules)

**3.1 Workflows vs Agents**
- What is an agent?
- What is a workflow?
- Agent vs chatbot
- Agent vs deterministic workflow
- When to use an agent
- When NOT to use an agent
- Reliability vs flexibility

**3.2 Agent Architecture**
- State
- Memory
- Planning
- ReAct
- Router
- Planner/executor
- Supervisor
- Sequential agents
- Parallel agents
- Multi-agent systems
- Human-in-the-loop

**3.3 LangGraph**
- Graph architecture
- State
- Nodes
- Edges
- Conditional routing
- Persistence
- Human approval
- Error recovery
- Retry
- Agent evaluation

**3.4 MCP**
- MCP fundamentals
- MCP architecture
- MCP client
- MCP server
- Tools
- Resources
- Prompts
- Tool schemas
- Authentication
- Authorization
- Secure tool execution

**3.5 Enterprise Agent Integration**
- CRM
- Jira
- Slack
- PostgreSQL
- Email
- REST APIs
- SOAP
- Knowledge base

**3.6 Enterprise Data**
- SQL
- Database Investigation
- Data Modeling

**3.7 Data Engineering for FDEs**
- ETL
- ELT
- Data ingestion
- Data validation
- Data cleaning
- Deduplication
- Schema mapping
- Data transformation
- Batch processing
- Data pipelines
- Failure recovery
- PySpark
- Distributed data processing
- dbt concepts
- Data warehouse concepts

**3.8 Networking Basics**
- Networking Fundamentals
- IP Address Fundamentals
- Subnetting & CIDR
- Gateway & Practical IP Addressing
- TCP & UDP
- DNS
- Network Troubleshooting

**3.9 Linux Basics**
- Introduction to UNIX & Linux
- Linux Architecture
- Environment Setup
- Linux terminal and shell concepts
- Essential Linux Commands

**3.10 Web & APIs**
- Web Fundamentals
- HTML Basics
- CSS Basics
- JavaScript Basics

### PHASE 04 — Backend & Enterprise Integration (3 modules)

**4.1 Production API Engineering**
- REST API design
- API contracts
- OpenAPI
- Authentication
- Authorization
- OAuth2
- JWT
- RBAC
- Multi-tenancy
- Pagination
- Rate limiting
- Retries
- Timeouts
- Idempotency
- API versioning
- Webhooks

**4.2 Enterprise Integration**
- REST APIs
- SOAP
- XML
- Webhooks
- Third-party APIs
- Legacy systems
- CRM systems
- Ticketing systems
- Slack-style integrations
- Database integrations
- Integration Patterns

**4.3 State & Event-Driven Systems**
- Order and Workflow State
- Messaging Infrastructure
- Event-Driven Basics
- Kafka Basics

### PHASE 05 — Frontend & Operational Applications (2 modules)

**5.1 Frontend for FDEs**
- React
- API Integration
- Authentication
- Authorization
- Error Handling

**5.2 Operational Dashboards**
- Dashboard Fundamentals
- Business Views
- Real-Time Operations
- Role-Based Operations

### PHASE 06 — Cloud, DevOps & LLMOps (5 modules)

**6.1 Docker**
- Docker images
- Containers
- Dockerfiles
- Multi-container applications
- Networking
- Volumes
- Secrets
- Container security
- Production hardening

**6.2 AWS**
- IAM
- VPC
- Networking
- EC2
- ECS
- RDS
- S3
- Load Balancer
- CloudWatch
- Secrets Manager

**6.3 Terraform**
- Infrastructure as Code
- Providers
- Resources
- Variables
- Outputs
- State
- Modules
- Environment management

**6.4 CI/CD**
- GitHub Actions
- Automated tests
- Build
- Docker image
- Security scan
- Deployment
- Environment management
- Rollback
- Release strategy

**6.5 LLMOps**
- Prompt versioning
- Model versioning
- Evaluation
- Tracing
- Token monitoring
- Cost monitoring
- Latency
- Model routing
- Guardrails
- AI regression
- Drift

### PHASE 07 — System Design at Scale (5 modules)

**7.1 System Design**
- Scalability
- Availability
- Load Balancing
- Caching
- Asynchronous Processing
- Distributed Systems
- API Reliability
- Fault Tolerance
- Architecture Trade-offs

**7.2 Database Scaling**
- Read replicas
- Sharding
- Partitioning
- Indexing
- Database bottlenecks
- Distributed databases

**7.3 Distributed Systems**
- Distributed Identities
- Message Guarantees
- Distributed Transactions

**7.4 Microservices**
- Architecture Evolution
- Service Design
- Reliability
- Architecture Decisions

**7.5 AI at Scale**
- Model gateways
- Model routing
- GPU capacity
- Inference scaling
- AI caching
- Batch inference
- Canary model releases
- AI drift
- AI reliability

### PHASE 08 — Security, Reliability & Governance (4 modules)

**8.1 Application Security**
- OWASP Top 10
- Authentication
- Authorization
- RBAC
- Secrets
- API security
- Input validation
- Data protection

**8.2 AI Security Review & Agent Governance**
- Indirect injection
- Excessive agency
- Tool abuse
- Secure RAG
- Agent permissions

**8.3 SRE & Reliability**
- SLAs
- SLOs
- SLIs
- Availability
- Reliability
- Disaster recovery
- Backups
- Incident management
- Postmortems

**8.4 Incident Response**
- Incident detection
- Severity
- Incident commander
- Communication
- Mitigation
- Root-cause analysis
- Recovery
- Postmortem
- Prevention

### PHASE 09 — The FDE Craft (9 modules)

**9.1 Technical Discovery**
- Discovery frameworks
- Stakeholder interviews
- Business process mapping
- Technical discovery
- System discovery
- Data discovery
- Constraint discovery
- Success metrics

**9.2 Problem Framing**
- Problem statement
- User personas
- Current state
- Future state
- Pain points
- Requirements
- Assumptions
- Constraints
- Risks
- Success metrics

**9.3 Solution Architecture**
- Architecture diagrams
- Data flows
- Sequence diagrams
- API architecture
- AI architecture
- Security architecture
- Infrastructure architecture
- ADRs
- Technology selection

**9.4 Scope & SOW**
- POC
- Prototype
- MVP
- Production
- Scope definition
- Milestones
- Dependencies
- Estimates
- Risks
- Statement of Work
- Acceptance criteria

**9.5 Customer Communication**
- Technical communication
- Executive communication
- Architecture presentation
- Demo
- Incident communication
- Stakeholder updates
- Expectation management
- Scope negotiation
- Handling objections
- Explaining AI limitations

**9.6 Business Value & ROI**
- Business KPIs
- Technical KPIs
- Baseline
- Target
- ROI
- Cost savings
- Time savings
- Revenue impact
- Productivity
- Error reduction
- Adoption

**9.7 Adoption & Handoff**
- UAT
- User training
- Documentation
- Operational handoff
- Change management
- Adoption measurement
- Support model
- Knowledge transfer
- Post-deployment roadmap

**9.8 Discovery & Design**
- Discover
- Define
- Design
- Deliverables

**9.9 Build & Deploy**
- Backend
- Frontend
- AI
- RAG
- Agent
- Integration
- Dockerize
- Deploy
- Monitor
- Evaluate
- Secure
