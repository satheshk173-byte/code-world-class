export const sections = [
  {
    id: "s1",
    number: "01",
    title: "AI Foundation",
    subtitle: "Understanding AI, LLMs & How They Work",
    icon: "🧠",
    color: "from-purple-600 to-indigo-600",
    accent: "#a855f7",
    chapters: [
      {
        title: "What is AI? (Real Definition)",
        content: `AI = Artificial Intelligence = Computer systems that can perform tasks that normally require human intelligence.

Real definition (simple): AI is software that learns from examples and makes decisions based on patterns.

**The Truth About AI Right Now:**
- AI cannot truly "think" like humans
- AI is extremely good at pattern recognition
- AI works by predicting the most likely next word/action
- AI can be "hallucinated" (make up false info confidently)
- AI is a tool, not a replacement for human judgment

**Types of AI You Need to Know:**

**1. Narrow AI (What exists today)**
- Designed for specific tasks
- Examples: ChatGPT (text), DALL-E (images), AlphaGo (chess)
- Very powerful within their domain, useless outside it

**2. General AI (Future, not yet real)**
- Can do any intellectual task humans can
- Still theoretical

**3. Super AI (Science fiction)**
- Smarter than all humans combined
- Doesn't exist, don't worry about it

**Large Language Models (LLMs):**

LLM = Large Language Model = AI trained on massive amounts of text

How it works:
1. Trained on billions of text documents
2. Learned patterns in language
3. Can predict what comes next
4. "Completes" your prompt

**Popular LLMs:**
- Claude (Anthropic) — Best for analysis, coding, long context
- ChatGPT (OpenAI) — Best for general use, creative writing
- Gemini (Google) — Best for real-time web info
- Llama (Meta) — Open source, run locally`,
      },
      {
        title: "How AI Actually Works (Technical but Simple)",
        content: `**Tokens: The Basic Unit**

Token ≈ 3-4 characters or 3/4 of a word

Example:
"Hello world" = 2 tokens
"AI is transforming business" = 5 tokens
"supercalifragilistic" = 4-5 tokens

**Why tokens matter:**
- AI has a "context window" (how much it can "remember")
- Claude: 200,000 tokens (≈150,000 words — entire novel!)
- ChatGPT-4: 128,000 tokens (≈100,000 words)
- Cost is calculated per token

**The Attention Mechanism (Simplified):**

When you write "The cat sat on the mat because it was tired"
AI figures out that "it" refers to "the cat" not "the mat"

This is called attention — AI pays attention to relationships between words.

**Temperature (Creativity Setting):**
- Temperature 0: Same answer every time (calculations)
- Temperature 0.5: Balanced (most tasks)
- Temperature 1.0: Creative, varied (brainstorming)

**Context Window Explained:**
Think of context window like working memory. AI can only "see" what's inside this window. After that, it forgets.

Best practice: Keep important context at the beginning AND end of your prompt.`,
      },
      {
        title: "Why Prompt Engineering Matters",
        content: `**The Gap Between Average and Expert AI Users:**

Average user: "Write me a marketing email"
Result: Generic, forgettable, needs 10 revisions

Expert user: Uses structured ROLE + TASK + CONTEXT + CONSTRAINTS
Result: Near-perfect first draft, minimal revisions

**The ROI of Learning Prompt Engineering:**

Time investment: 20 hours learning
Time saved: 2-3 hours per week
Annual savings: 100-150 hours = ₹2-5 lakhs in productivity

**Real Impact Examples:**

Sales Team:
- Before: Writing 10 emails/day, 20 min each = 3.3 hours
- After: AI generates drafts, review takes 2 min each = 20 min
- Time saved: 3 hours/day = 15 hours/week

Marketing:
- Before: Blog post takes 4 hours
- After: AI draft + human edit = 45 min
- Time saved: 3.25 hours per post

Developer:
- Before: Writing boilerplate code 2 hours
- After: AI generates, review takes 15 min
- Time saved: 1.75 hours per task

**The Compound Effect:**
If you save 2 hours/day with AI:
- Week: 10 hours
- Month: 40 hours
- Year: 480 hours
- = 60 full work days = 12 work weeks

You get 12 extra weeks every year. That's a superpower.`,
      },
    ],
  },
  {
    id: "s2",
    number: "02",
    title: "Core Prompt Frameworks",
    subtitle: "Proven Structures That Get 10x Better Results",
    icon: "⚡",
    color: "from-cyan-500 to-blue-600",
    accent: "#06b6d4",
    chapters: [
      {
        title: "The JARVIS Framework (Your Personal AI Assistant)",
        content: `**JARVIS = Just Another Rather Very Intelligent System**

This framework turns generic AI responses into expert-level outputs.

**The 5 Components:**

**J - Job (Role)**
Define WHO the AI should be.

❌ Bad: "Write an email"
✅ Good: "You are a senior sales executive with 15 years B2B experience"

Why it works: AI activates different knowledge patterns based on role.

**A - Action (Task)**
Define exactly WHAT to do.

❌ Bad: "Help with email"
✅ Good: "Write a cold outreach email to a CFO"

**R - Reality (Context)**
Give BACKGROUND information.

❌ Bad: (no context)
✅ Good: "My company sells AI automation software. The CFO's company has 500 employees in manufacturing."

**V - Verify (Constraints)**
Set BOUNDARIES and rules.

❌ Bad: (no constraints)
✅ Good: "Length: 100-120 words. Tone: Professional peer. No jargon."

**I - Inspect (Validation)**
Tell AI to CHECK its work.

❌ Bad: (no validation)
✅ Good: "Before submitting, verify: Is it under 120 words? Is the tone peer-to-peer? Does it have a clear CTA?"

**S - Specify (Output Format)**
Define HOW you want the answer.

❌ Bad: (no format)
✅ Good: "Output: Subject line first, then email body. No explanations needed."

**Complete JARVIS Example:**

\`\`\`
J - ROLE: Senior enterprise sales executive, 15 years B2B SaaS experience
A - TASK: Write a cold outreach email to a CFO
R - CONTEXT: 
  - Product: AI automation software
  - Saves 10+ hours/week per team member
  - Target: Manufacturing company (500 employees)
  - CFO name: Rajesh Kumar
V - CONSTRAINTS:
  - Length: 100-120 words exactly
  - Tone: Peer-to-peer (not salesy)
  - No buzzwords (no "synergy", "leverage", "transform")
  - Start with specific data point
  - End with specific time offer
I - VERIFY BEFORE OUTPUT:
  - Under 120 words? ✓
  - Peer tone? ✓  
  - Specific CTA? ✓
S - OUTPUT: Subject line, then email. No explanation needed.
\`\`\``,
      },
      {
        title: "The RACE Framework",
        content: `**RACE = Role + Action + Context + Examples**

Best for: Content creation, writing tasks

**R - Role:**
Define the expert persona.
"You are a world-class copywriter who has written for Apple, Nike, and Tesla."

**A - Action:**
Specify the exact task.
"Write a product description for our AI software."

**C - Context:**
Provide necessary background.
"Our product automates data entry. Target: small business owners. Price: ₹999/month. Key benefit: saves 5 hours/week."

**E - Examples:**
Show what "good" looks like.
"Here are 3 examples of excellent product descriptions: [examples]"

**Why examples are the secret weapon:**
One good example = 1000 words of explanation.

AI reverse-engineers the pattern and applies it.

**RACE in Action — Email Marketing:**

\`\`\`
R: You are an email marketing expert who consistently achieves 40%+ open rates
A: Write a promotional email for our Black Friday sale
C: 
- Company: Online learning platform
- Sale: 70% off all courses
- Duration: 48 hours only
- Previous year: 35% open rate, 8% click rate
- Our audience: Working professionals aged 25-40
E: Example subject lines that work in education:
"Your career change starts in 48 hours"
"The course that got me promoted — 70% off today"
"Don't start Monday without this skill"

Generate 5 subject lines following these patterns, then write the full email.
\`\`\``,
      },
      {
        title: "The CARE Framework + Chain-of-Thought",
        content: `**CARE = Context + Action + Result + Example**

Best for: Complex analytical tasks, problem-solving

**Chain-of-Thought Prompting:**

Forces AI to show its reasoning step-by-step.

❌ Normal prompt: "Should I hire this person?"
Result: Generic advice

✅ Chain-of-thought: "Think through this hiring decision step by step:
Step 1: Analyze their skills vs requirements
Step 2: Consider cultural fit
Step 3: Evaluate growth potential
Step 4: List top 3 concerns
Step 5: Give final recommendation with confidence %"

**Why Chain-of-Thought Works:**
- Forces systematic thinking
- Catches logical errors
- Shows you the reasoning
- Makes it easier to find mistakes
- Gets better final answers

**The "Think Step by Step" Magic:**

Simply adding "Think step by step" to any prompt improves accuracy by 40-60% on complex tasks.

**Zero-Shot vs Few-Shot:**

Zero-shot: No examples given
"Classify this email as spam or not spam"

One-shot: One example
"Example: 'Win ₹1 crore now!' = SPAM. Now classify: [email]"

Few-shot: Multiple examples
Give 3-5 examples, then ask for classification.

**Real-World Application:**

Data analysis task with chain-of-thought:
\`\`\`
ROLE: Senior data analyst
CONTEXT: Our sales dropped 23% in Q3.

Think through this analysis step by step:
Step 1: List all possible causes (minimum 8)
Step 2: For each cause, ask "What data would confirm this?"
Step 3: Rank causes by likelihood (1-10 scale)
Step 4: Identify the top 3 most likely causes
Step 5: For each top cause, suggest specific action
Step 6: Create a 30-day investigation plan

Data available: [paste your data]
\`\`\`

This produces systematic, expert-level analysis every time.`,
      },
      {
        title: "The CRAFT Framework for Perfect Output",
        content: `**CRAFT = Context + Role + Action + Format + Tone**

The most complete framework for professional outputs.

**Real Example: Business Report**

\`\`\`
C - CONTEXT:
Our SaaS company has 500 customers.
Monthly churn: 8% (industry avg: 3-5%)
This is hurting our growth significantly.
Data: [customer data, churn reasons from exit surveys]

R - ROLE:
You are a Customer Success Director with 10 years experience
reducing churn for B2B SaaS companies.

A - ACTION:
Analyze our churn data and create a 90-day churn reduction plan.

F - FORMAT:
Executive summary (150 words)
Root cause analysis (3-5 causes with data)
90-day action plan (week by week)
Expected results (with specific metrics)
Resources needed (team, budget, tools)

T - TONE:
Direct, data-driven, actionable.
Write for a CEO who has limited time.
No fluff, only facts and actions.
\`\`\`

**Advanced Technique: Nested Frameworks**

Use multiple frameworks within one prompt:

Outer: CRAFT for structure
Inner: JARVIS for each section
Final: Chain-of-thought for analysis

This creates layered, expert-level outputs for complex tasks.

**The Quality Threshold Technique:**
Add at the end: "Quality bar: If a McKinsey consultant reviewed this, would they approve? If not, improve before giving me the output."

This simple addition dramatically improves output quality.`,
      },
    ],
  },
  {
    id: "s3",
    number: "03",
    title: "JARVIS AI Core System",
    subtitle: "Build Your Personal AI Brain",
    icon: "🤖",
    color: "from-violet-600 to-purple-700",
    accent: "#7c3aed",
    chapters: [
      {
        title: "What is JARVIS AI Core?",
        content: `**JARVIS = Your Personal AI Brain**

Most people use AI like a search engine — ask question, get answer, done.

Masters use AI like a personal advisor — give context, ongoing collaboration, evolving intelligence.

**The JARVIS Core Concept:**

Instead of:
"Write me a marketing email" (zero context, generic result)

JARVIS approach:
- You know me (my role, goals, preferences)
- You know my company (product, customers, culture)
- You know my style (how I write, think, decide)
- You give personalized advice, not generic answers

**Building Your JARVIS Profile:**

\`\`\`
=== MY JARVIS PROFILE ===

ABOUT ME:
Name: [Your name]
Role: [Your position]
Company: [Company name, what you do]
Industry: [Your industry]
Experience: [Years of experience]
Current focus: [What you're working on NOW]

MY GOALS (Next 3 months):
1. [Goal 1]
2. [Goal 2]
3. [Goal 3]

MY CHALLENGES:
1. [Challenge 1]
2. [Challenge 2]

MY COMMUNICATION STYLE:
- I prefer: [Brief/detailed]
- Best time for deep work: [Time]
- I respond well to: [Direct feedback/suggestions/data]
- I struggle with: [What's hard for you]

MY COMPANY:
Product: [What you sell]
Target customer: [Who buys it]
Price: [Price range]
Competitors: [Who you compete with]
Unique advantage: [Why customers choose you]

HOW TO HELP ME:
- When I ask for advice: Give me top 3 options with pros/cons
- When I share a problem: Ask clarifying questions first
- When I need to make a decision: Give recommendation + reasoning
- Always: Challenge my assumptions when appropriate
\`\`\``,
      },
      {
        title: "Building Your JARVIS Memory System",
        content: `**The JARVIS Memory Architecture:**

Level 1: Permanent Memory (Your Profile)
- Who you are
- What you do
- Your goals
- Your preferences
Save this in a text file, paste at start of important sessions.

Level 2: Session Memory (Current Context)
- What you're working on today
- Recent decisions made
- Current project status
Add this to each session start.

Level 3: Task Memory (Within Conversation)
- Specific details for current task
- Examples you've provided
- Feedback given
Builds automatically as conversation continues.

**The 5-Minute Daily Briefing:**

\`\`\`
JARVIS, good morning.

TODAY'S CONTEXT:
Date: [today's date]
Priority: [Your #1 focus today]
Energy level: [High/Medium/Low]
Time available: [X hours]
Key meetings: [Any important meetings]

YESTERDAY'S UPDATE:
- Completed: [What you finished]
- Blocked on: [What's stuck]
- Learned: [Key insight]

TODAY'S GOALS:
1. [Goal 1 - specific and measurable]
2. [Goal 2]
3. [Goal 3]

My JARVIS profile: [paste your profile]

Help me plan today for maximum impact.
\`\`\`

**The Weekly Review System:**

\`\`\`
JARVIS, help me do my weekly review.

WEEK IN REVIEW:
Wins: [What went well]
Losses: [What didn't work]
Learnings: [Key insights]
Surprises: [What you didn't expect]

METRICS UPDATE:
- [Key metric 1]: [Current] vs [Target]
- [Key metric 2]: [Current] vs [Target]

Next week priorities:
- [Priority 1]
- [Priority 2]
- [Priority 3]

What am I missing? What should I focus on differently?
\`\`\``,
      },
      {
        title: "JARVIS for Decision Making",
        content: `**The JARVIS Decision Framework:**

Step 1: Problem Clarity
Step 2: Options Generation
Step 3: Options Analysis
Step 4: Recommendation
Step 5: Action Plan

**Full Decision Prompt Template:**

\`\`\`
JARVIS, I need help with a major decision.

SITUATION:
[Describe the situation in 2-3 paragraphs]

THE DECISION:
I need to decide: [Exact decision]
Deadline: [When you must decide]

OPTIONS I'M CONSIDERING:
Option A: [First option]
Pros: [List pros]
Cons: [List cons]

Option B: [Second option]
Pros: [List pros]
Cons: [List cons]

Option C: [Third option — if applicable]
Pros: [List pros]
Cons: [List cons]

MY CONSTRAINTS:
- Budget: [Financial limit]
- Time: [Time constraint]
- Risk tolerance: [Conservative/balanced/aggressive]
- Team size: [People involved]

MY GUT FEELING:
[What your intuition says and why]

WHAT I NEED:
1. Identify options I haven't considered
2. Point out what I might be missing
3. Analyze risks I might be underweighting
4. Give your recommendation with reasoning
5. Help me create a 30-day action plan for chosen path

IMPORTANT: Don't just agree with me. Challenge my thinking.
\`\`\`

**The Socratic Method with JARVIS:**

After getting the initial analysis, push deeper:

"What assumption in your analysis is most likely to be wrong?"
"What would have to be true for Option B to be the best choice?"
"If you had to bet your own money on this decision, what would you choose?"
"What would a pessimist say about my preferred option?"`,
      },
    ],
  },
  {
    id: "s4",
    number: "04",
    title: "Excel, Data & Automation",
    subtitle: "Master Data Work with AI Power",
    icon: "📊",
    color: "from-green-500 to-emerald-600",
    accent: "#10b981",
    chapters: [
      {
        title: "AI-Powered Excel Mastery",
        content: `**The Excel Revolution with AI:**

Before AI:
- VLOOKUP took 30 minutes to write
- Error debugging took hours
- Complex formulas required experts

With AI:
- Any formula in 30 seconds
- Debug errors instantly
- Anyone can do expert-level Excel

**The Perfect Excel Prompt:**

\`\`\`
ROLE: Senior Excel expert and data analyst

MY DATA:
- Sheet name: Sales_Data
- Columns: A=Date, B=Salesperson, C=Product, D=Revenue, E=Region
- Rows: 1 is header, data starts row 2
- Data range: A1:E1000

MY TASK: [Describe exactly what you want to calculate]

CONSTRAINTS:
- Excel version: Microsoft 365 (or Google Sheets — specify)
- No VBA needed (or "VBA is OK")
- Explain the formula in simple terms after giving it

OUTPUT:
1. The exact formula
2. Where to put it (which cell)
3. Brief explanation of how it works
4. Any potential errors to watch for
\`\`\`

**Top 10 AI Excel Formulas That Actually Work:**

**1. VLOOKUP replacement (XLOOKUP):**
\`\`\`
=XLOOKUP(A2,Sheet2!A:A,Sheet2!B:B,"Not Found",0)
\`\`\`

**2. Dynamic date calculations:**
\`\`\`
=DATEDIF(B2,TODAY(),"D")  // Days since date
=NETWORKDAYS(B2,C2)       // Working days between dates
\`\`\`

**3. Sales performance calculation:**
\`\`\`
=IFS(D2>=100000,"Platinum",D2>=50000,"Gold",D2>=25000,"Silver",TRUE,"Bronze")
\`\`\`

**4. Email validation:**
\`\`\`
=IF(REGEXMATCH(A2,"^[^@]+@[^@]+\.[^@]+$"),"Valid","Invalid")
\`\`\`

**5. Dynamic array formulas (365 only):**
\`\`\`
=FILTER(A:D, C:C="Mumbai", "No results")
=SORT(A:D, 4, -1)         // Sort by column 4, descending
=UNIQUE(B2:B1000)          // Get unique values
\`\`\``,
      },
      {
        title: "Data Analysis with AI",
        content: `**The Data Analysis Framework:**

When analyzing any dataset, use this systematic approach:

\`\`\`
ROLE: Senior data analyst with expertise in [your industry]

CONTEXT:
Dataset: [What data you have]
Business question: [What you're trying to understand]
Stakeholder: [Who will see this analysis]

DATA OVERVIEW:
[Paste a sample of your data or describe its structure]

ANALYSIS REQUEST:
1. Summarize the key patterns you see
2. Identify anomalies or outliers
3. Find correlations between key variables
4. Generate actionable insights (top 5)
5. Suggest follow-up questions to investigate

CONSTRAINTS:
- Keep language non-technical (for business stakeholders)
- Support each insight with specific numbers
- Format as executive summary + detailed findings
\`\`\`

**SQL Query Generation with AI:**

\`\`\`
ROLE: Senior SQL expert

DATABASE:
Table: customers (id, name, email, signup_date, plan, revenue)
Table: orders (id, customer_id, product, amount, order_date, status)

MY QUESTION: 
Which customers spent more than ₹10,000 in the last 90 days 
but haven't ordered in the last 30 days? (Potential churn risk)

CONSTRAINTS:
- Database: PostgreSQL
- Optimize for performance
- Add comments explaining each section
\`\`\`

**Expected AI Output:**
\`\`\`sql
-- Find high-value customers at churn risk
SELECT 
    c.id,
    c.name,
    c.email,
    SUM(o.amount) as total_90_days,
    MAX(o.order_date) as last_order_date,
    CURRENT_DATE - MAX(o.order_date) as days_since_order
FROM customers c
JOIN orders o ON c.id = o.customer_id
WHERE 
    -- Last 90 days orders
    o.order_date >= CURRENT_DATE - INTERVAL '90 days'
    AND o.status = 'completed'
GROUP BY c.id, c.name, c.email
HAVING 
    -- High value
    SUM(o.amount) > 10000
    -- But no recent orders
    AND MAX(o.order_date) < CURRENT_DATE - INTERVAL '30 days'
ORDER BY total_90_days DESC;
\`\`\``,
      },
      {
        title: "Python Automation Scripts",
        content: `**Python + AI = Automation Superpower**

Use AI to generate Python scripts for repetitive tasks.

**Perfect Python Prompt Template:**

\`\`\`
ROLE: Senior Python developer specializing in automation

TASK: [Describe exactly what you want automated]

INPUT:
- Data source: [File, API, database, etc.]
- Format: [CSV, JSON, Excel, etc.]
- Example: [Provide sample data]

OUTPUT:
- What should be produced: [Files, emails, reports]
- Format: [Specify output format]

CONSTRAINTS:
- Python version: 3.x
- Libraries available: [pandas, requests, etc.]
- Error handling: Required (log errors, don't crash)
- Performance: Must handle [X] records in [Y] seconds

REQUIREMENTS:
- Add comments explaining each section
- Include try/except blocks
- Add a progress indicator for long operations
- Create a log file for audit trail
\`\`\`

**Real Example — Automated Email Report:**

\`\`\`python
import pandas as pd
import smtplib
from email.mime.text import MIMEText
from datetime import datetime, timedelta
import logging

# Setup logging
logging.basicConfig(
    filename='email_report.log',
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

def generate_daily_report():
    try:
        # Load data
        df = pd.read_csv('sales_data.csv')
        df['date'] = pd.to_datetime(df['date'])
        
        # Filter last 24 hours
        yesterday = datetime.now() - timedelta(days=1)
        daily = df[df['date'] >= yesterday]
        
        # Calculate metrics
        total_revenue = daily['revenue'].sum()
        total_orders = len(daily)
        avg_order = daily['revenue'].mean()
        top_product = daily.groupby('product')['revenue'].sum().idxmax()
        
        # Format report
        report = f"""
DAILY SALES REPORT - {datetime.now().strftime('%Y-%m-%d')}

Key Metrics:
- Total Revenue: ₹{total_revenue:,.0f}
- Total Orders: {total_orders}
- Average Order Value: ₹{avg_order:,.0f}
- Top Product: {top_product}

Status: {'✅ Above Target' if total_revenue > 50000 else '⚠️ Below Target'}
        """
        
        logging.info(f"Report generated: ₹{total_revenue:,.0f} revenue")
        return report
        
    except Exception as e:
        logging.error(f"Report generation failed: {str(e)}")
        raise

if __name__ == "__main__":
    report = generate_daily_report()
    print(report)
\`\`\``,
      },
    ],
  },
  {
    id: "s5",
    number: "05",
    title: "Code Generation",
    subtitle: "Build Software Without Being a Coder",
    icon: "💻",
    color: "from-orange-500 to-red-600",
    accent: "#f97316",
    chapters: [
      {
        title: "The Non-Coder's Guide to AI Coding",
        content: `**The Truth: You Don't Need to Code to Build Software**

With AI, you can:
- Describe what you want in plain English
- Get working code immediately
- Debug errors by explaining the problem
- Modify code by describing changes

**The Perfect Code Request Framework:**

\`\`\`
ROLE: Senior [language] developer

WHAT I WANT TO BUILD:
[Describe the functionality in plain English]

HOW IT SHOULD WORK:
1. [Step 1 of the process]
2. [Step 2 of the process]
3. [Expected output]

TECH REQUIREMENTS:
- Language: [Python/JavaScript/etc]
- Libraries: [Any specific ones]
- Environment: [Where it runs]

INPUT:
- Format: [CSV/JSON/user input/etc]
- Example: [Sample data]

OUTPUT:
- Format: [What should be produced]
- Example: [Sample output]

CONSTRAINTS:
- Error handling: YES (don't crash on bad input)
- Comments: YES (explain each section)
- Simple code preferred over clever code
\`\`\`

**Bug Fixing with AI:**

When you get an error:
\`\`\`
ROLE: Senior [language] debugger

ERROR I'M GETTING:
[Paste the exact error message]

MY CODE:
[Paste your code]

WHAT I WAS TRYING TO DO:
[Explain in plain English]

WHAT I EXPECT:
[What should happen]

WHAT ACTUALLY HAPPENS:
[What's actually happening]

Find the bug, fix it, and explain what was wrong.
\`\`\``,
      },
      {
        title: "Web Development with AI",
        content: `**Building Web Apps Step by Step:**

Phase 1: Planning (30 min with AI)
Phase 2: HTML/CSS structure (1-2 hours)
Phase 3: JavaScript functionality (2-4 hours)
Phase 4: Testing & debugging (1-2 hours)
Phase 5: Deployment (30 min)

**The Web Dev Prompt Series:**

**Step 1 — Plan the app:**
\`\`\`
I want to build a simple web app.

WHAT IT DOES:
[Describe your app in 2-3 sentences]

TARGET USERS:
[Who will use it]

CORE FEATURES:
1. [Feature 1]
2. [Feature 2]
3. [Feature 3]

Create:
- Technical specification
- File structure
- Database schema (if needed)
- API endpoints (if needed)
- Step-by-step build order
\`\`\`

**Step 2 — Build the interface:**
\`\`\`
ROLE: Senior frontend developer

BUILD: A [type of page] for my [app name]

DESIGN REQUIREMENTS:
- Colors: [Your color scheme]
- Style: [Modern/clean/professional]
- Must work on mobile
- Framework: Plain HTML/CSS or React (specify)

FEATURES:
- [Feature 1]
- [Feature 2]

Give me complete, working HTML + CSS + JavaScript
\`\`\`

**Real Example — Lead Capture Form:**
\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Inter, sans-serif; max-width: 500px; margin: 50px auto; padding: 20px; }
    .form-group { margin: 20px 0; }
    input { width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; }
    input:focus { border-color: #6366f1; outline: none; }
    button { background: #6366f1; color: white; padding: 14px 28px; border: none; border-radius: 8px; cursor: pointer; width: 100%; }
    button:hover { background: #4f46e5; }
    .success { background: #d4edda; padding: 15px; border-radius: 8px; display: none; }
  </style>
</head>
<body>
  <h2>Get Your Free AI Guide</h2>
  <form id="leadForm">
    <div class="form-group">
      <input type="text" placeholder="Your Name" required>
    </div>
    <div class="form-group">
      <input type="email" placeholder="Email Address" required>
    </div>
    <button type="submit">Get Free Access →</button>
  </form>
  <div class="success">✅ You're in! Check your email.</div>
  <script>
    document.getElementById('leadForm').addEventListener('submit', function(e) {
      e.preventDefault();
      document.querySelector('.success').style.display = 'block';
    });
  </script>
</body>
</html>
\`\`\``,
      },
    ],
  },
  {
    id: "s6",
    number: "06",
    title: "AI Agent System Design",
    subtitle: "Build Autonomous Systems That Work While You Sleep",
    icon: "🔧",
    color: "from-pink-500 to-rose-600",
    accent: "#ec4899",
    chapters: [
      {
        title: "What is an AI Agent?",
        content: `**AI Agent = Autonomous System That Works Without You**

Regular AI interaction:
You → Ask question → AI answers → Done

AI Agent:
You set it up → Agent runs continuously → Monitors, decides, acts, reports

**Real Example:**

Sales Report Agent:
- Every morning at 8 AM: Pulls yesterday's sales data
- Analyzes: Revenue, top products, conversion rates
- Compares: vs last week, vs target
- Generates: Beautiful report with insights
- Sends: Email to all managers
- Alerts: If any metric is below threshold
- Logs: Everything for audit

**The 5 Core Components of an AI Agent:**

**1. Perception** — What the agent sees
- Data sources: APIs, databases, files, emails
- Triggers: Time, events, conditions
- Sensors: System metrics, user actions

**2. Reasoning** — How the agent thinks
- Pattern recognition
- Decision rules
- Exception handling

**3. Planning** — What the agent will do
- Task sequencing
- Priority management
- Resource allocation

**4. Action** — What the agent actually does
- Send emails/SMS
- Update databases
- Generate reports
- Trigger other systems

**5. Reflection** — What the agent learns
- Log all actions
- Track success/failure rates
- Self-correct when needed
- Alert humans for edge cases`,
      },
      {
        title: "Building a Multi-Step Agent",
        content: `**Real Example: Lead Processing Agent**

\`\`\`
AGENT DESIGN PROMPT:

ROLE: Senior systems architect + AI agent designer

TASK: Design a complete lead processing agent

SCENARIO:
Business: B2B software company
Problem: Getting 50+ leads/day, impossible to process manually
Goal: Automate lead qualification, scoring, routing, and follow-up

WORKFLOW THE AGENT SHOULD DO:
Step 1: RECEIVE lead (from web form/email/LinkedIn)
Step 2: VALIDATE data (email format, company exists, etc.)
Step 3: ENRICH data (find company info, revenue, employees)
Step 4: SCORE lead (0-100 based on criteria)
Step 5: CATEGORIZE (Hot/Warm/Cold)
Step 6: ROUTE to correct sales rep
Step 7: SEND personalized intro email
Step 8: CREATE task in CRM
Step 9: NOTIFY sales rep on Slack
Step 10: LOG everything

SCORING CRITERIA:
- Company size (employees): +10 points per 100 employees (max 30)
- Budget mentioned (>₹1L): +25 points
- Decision maker (C-level/VP): +20 points
- Urgency mentioned: +15 points
- Match our ICP: +10 points
\`\`\`

**The Agent Error Handling System:**

\`\`\`
ERROR HANDLING FRAMEWORK:

For EVERY step, define:
1. What can go wrong?
2. How to detect it?
3. What to do automatically?
4. When to alert human?
5. What's the fallback?

Example — Step 7 (Send Email):
Can go wrong: SMTP timeout, invalid email, rate limit
Detection: Catch exception, check return code  
Auto-fix: Retry 3 times with exponential backoff
Alert human: If still fails after 3 retries
Fallback: Queue for manual send, notify rep on Slack
\`\`\``,
      },
      {
        title: "Monitoring & Self-Correcting Systems",
        content: `**The Monitoring Dashboard:**

\`\`\`
MONITORING DASHBOARD shows:
- Emails sent today: 950
- Emails failed: 12 (1.2%) ✓
- Average response time: 0.3 seconds ✓
- Errors last hour: 2
- Alerts triggered: 1

RED FLAGS (trigger alerts):
❌ Error rate > 5% → Alert immediately
❌ System down > 1 minute → Alert immediately
❌ Response time > 10 seconds → Alert immediately
❌ Queue building up → Alert if > 100 waiting

ALERTS SENT TO:
1. Email (critical)
2. Slack (medium)
3. SMS (emergency)
4. Dashboard (all)
5. Log file (always)
\`\`\`

**Self-Correcting Invoice Agent Example:**

\`\`\`python
def verify_invoice(invoice_data):
    errors = []
    
    # Check 1: Line items sum correctly
    expected_total = sum(item['quantity'] * item['unit_price'] 
                         for item in invoice_data['line_items'])
    if abs(expected_total - invoice_data['subtotal']) > 0.01:
        errors.append(f"Subtotal mismatch: Expected {expected_total}, got {invoice_data['subtotal']}")
    
    # Check 2: Tax is correct
    expected_tax = invoice_data['subtotal'] * 0.18  # 18% GST
    if abs(expected_tax - invoice_data['tax']) > 0.01:
        errors.append(f"Tax error: Expected {expected_tax}, got {invoice_data['tax']}")
    
    # Check 3: Grand total
    expected_grand = invoice_data['subtotal'] + invoice_data['tax']
    if abs(expected_grand - invoice_data['grand_total']) > 0.01:
        errors.append(f"Grand total wrong")
    
    if errors:
        # Self-correct
        invoice_data['subtotal'] = expected_total
        invoice_data['tax'] = round(expected_total * 0.18, 2)
        invoice_data['grand_total'] = invoice_data['subtotal'] + invoice_data['tax']
        log(f"AUTO-CORRECTED: {errors}")
    
    return invoice_data, errors
\`\`\`

**Key Principle:** Design for failure. Every step of your agent needs an error path, a retry strategy, and a human escalation path.`,
      },
    ],
  },
  {
    id: "s7",
    number: "07",
    title: "Free Tool Ecosystem",
    subtitle: "Build Complete Systems for ₹0/Month",
    icon: "🛠️",
    color: "from-teal-500 to-cyan-600",
    accent: "#14b8a6",
    chapters: [
      {
        title: "Google Sheets as Free Database",
        content: `**Stop Paying for Tools. Build with Google Sheets.**

Real cost comparison:

Paid Approach:
- Zapier: $50/month
- Airtable: $30/month
- Paid databases: $20/month
- Total: $100/month = ₹8,400/month

Free Approach:
- Google Sheets: FREE
- Apps Script: FREE
- Looker Studio: FREE
- GitHub Pages: FREE
- Total: ₹0/month

**Difference: ₹1,00,800/year saved!**

**What Google Sheets Can Do:**
- Store 10 million rows
- Handle 1000 simultaneous users
- Query like a SQL database
- Create live dashboards
- Integrate with anything via API
- Version control built-in

**Customer Database Setup:**

\`\`\`
SHEET 1: CUSTOMERS (Data Table)

Columns:
A: Customer_ID (auto-increment)
B: First_Name
C: Last_Name
D: Email
E: Phone
F: Company
G: Status (Active/Inactive/Churned)
H: Created_Date
I: Total_Purchases (₹)
J: Last_Purchase_Date
K: Lifetime_Value (calculated)

KEY FORMULAS:

Auto-increment ID:
=SEQUENCE(COUNTA(B:B)-1)

Email validation:
=REGEXMATCH(D2,"^[^@]+@[^@]+\.[^@]+$")

Status dropdown:
Data Validation → List: Active, Inactive, Churned

Lifetime Value:
=SUMIF(Transactions!B:B, A2, Transactions!D:D)

Customer count:
=COUNTA(B2:B)

Active customers:
=COUNTIF(G:G,"Active")
\`\`\`

**SHEET 2: DASHBOARD**

\`\`\`
A3: "Total Customers"    | B3: =COUNTA(Customers!B2:B)
A4: "Active Customers"   | B4: =COUNTIF(Customers!G:G,"Active")
A5: "Churned Customers"  | B5: =COUNTIF(Customers!G:G,"Churned")
A6: "Total Revenue"      | B6: =SUM(Customers!I2:I)
A7: "Avg Customer Value" | B7: =AVERAGE(Customers!I2:I)

Charts to add:
- Customers by Status (Pie Chart)
- Revenue Trend (Line Chart)
- Top Customers by Value (Bar Chart)
\`\`\``,
      },
      {
        title: "Apps Script — Free Automation Engine",
        content: `**Apps Script = Free JavaScript Running on Google's Servers**

What it can do:
✅ Automate Google Sheets/Docs/Forms
✅ Send emails automatically
✅ Call external APIs
✅ Run on schedule (daily/hourly/weekly)
✅ Create custom functions
✅ Build mini web apps

Cost: FREE forever

**Real Example: Auto-Email Generator**

\`\`\`javascript
// In Google Sheets: Extensions > Apps Script > Paste this

function sendPersonalizedEmails() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const data = sheet.getDataRange().getValues();
  
  let sentCount = 0;
  let failCount = 0;
  
  for (let i = 1; i < data.length; i++) {
    try {
      const name = data[i][0];
      const email = data[i][1];
      const messageType = data[i][2];
      const sent = data[i][3];
      
      // Skip if already sent
      if (sent === "yes") continue;
      
      // Validate email
      if (!email || !email.includes("@")) {
        failCount++;
        continue;
      }
      
      // Generate personalized content
      let subject, body;
      
      if (messageType === "Welcome") {
        subject = \`Welcome \${name}!\`;
        body = \`Hi \${name},\\n\\nWelcome to our community! We're excited to have you.\\n\\nBest,\\nThe Team\`;
      } else if (messageType === "Reminder") {
        subject = \`Quick reminder, \${name}\`;
        body = \`Hi \${name},\\n\\nJust checking in. Is there anything I can help with?\\n\\nBest,\\nThe Team\`;
      }
      
      // Send email
      GmailApp.sendEmail(email, subject, body);
      
      // Mark as sent
      sheet.getRange(i + 1, 4).setValue("yes");
      sheet.getRange(i + 1, 5).setValue(new Date());
      
      sentCount++;
      Utilities.sleep(1000); // Rate limiting
      
    } catch (error) {
      Logger.log(\`Failed for row \${i}: \${error.message}\`);
      sheet.getRange(i + 1, 4).setValue("FAILED");
      failCount++;
    }
  }
  
  // Send summary
  Logger.log(\`Sent: \${sentCount}, Failed: \${failCount}\`);
}
\`\`\`

**Setting Up Automatic Triggers:**
1. Open Apps Script editor
2. Click clock icon (Triggers)
3. Add Trigger → Choose function
4. Select: Time-driven → Day timer → 8 AM
5. Save — now runs every morning automatically!`,
      },
      {
        title: "Looker Studio — Free Dashboard Builder",
        content: `**Looker Studio = Google's Free Data Visualization Tool**

Why Looker Studio is powerful:
- Connects to 800+ data sources
- Real-time dashboards
- Beautiful, professional charts
- Shareable with anyone
- Collaborative editing
- Completely FREE

**Connection Sources:**
- Google Sheets (most common)
- BigQuery
- Google Analytics
- Google Ads
- MySQL/PostgreSQL
- 800+ more via connectors

**Building Your First Dashboard:**

\`\`\`
STEP 1: Create data source
- Go to lookerstudio.google.com
- Click "Create" → Data Source
- Select Google Sheets
- Choose your sheet
- Map column types correctly

STEP 2: Create report
- Click "Create" → Report
- Select your data source
- Choose blank template

STEP 3: Add charts
- Revenue over time: Time series chart
- Revenue by product: Bar chart
- Status breakdown: Pie/donut chart
- Top customers: Table

STEP 4: Add filters
- Date range filter
- Region filter
- Product category filter

STEP 5: Style
- Match your company colors
- Add logo
- Add titles and descriptions
\`\`\`

**The Complete Free Stack:**

\`\`\`
Data Collection: Google Forms → Google Sheets
Automation: Apps Script
Analysis: Sheets + AI prompts
Visualization: Looker Studio
Alerts: Apps Script + Gmail
Hosting: GitHub Pages (for web apps)
CRM: Google Sheets + Apps Script

Total cost: ₹0/month
Replaces: Tools costing ₹20,000-50,000/month
\`\`\`

This complete stack can support a business with up to 10,000 customers before you need paid tools.`,
      },
    ],
  },
  {
    id: "s8",
    number: "08",
    title: "App Creation Using AI",
    subtitle: "Build and Launch SaaS Products Without Code",
    icon: "🚀",
    color: "from-yellow-500 to-orange-500",
    accent: "#eab308",
    chapters: [
      {
        title: "No-Code App Building",
        content: `**The No-Code Revolution:**

You can build:
- Web apps (Bubble, Webflow)
- Mobile apps (FlutterFlow, Adalo)
- Automation workflows (Make, Zapier)
- Databases (Airtable, Notion)

Without writing a single line of code.

**The 3 Best No-Code Platforms:**

**1. Bubble (Web Apps)**
- Build complete SaaS products
- Database + workflows + UI in one
- Most powerful no-code platform
- Learning curve: Medium (2-3 weeks)
- Cost: $29-499/month
- Revenue potential: Unlimited

**2. FlutterFlow (Mobile Apps)**
- Build iOS + Android apps
- Real Flutter code generated
- Deploy to App Store/Play Store
- Learning curve: Easy-Medium
- Cost: $30-70/month
- Revenue potential: High

**3. Make (Automation)**
- Connect 1000+ apps
- Automate complex workflows
- More powerful than Zapier
- Cost: $9-29/month
- Use case: Backend automation

**Real Example: Lead Scoring SaaS**

\`\`\`
WHAT IT DOES:
User uploads CSV of leads →
AI analyzes each lead →
Assigns score (0-100) →
User exports scored leads →
Repeat daily

TECH STACK:
Frontend: Bubble
AI: OpenAI API (via Bubble plugin)
Database: Bubble database
Payments: Stripe
Email: Mailchimp

BUILD TIME: 20-40 hours
TIME TO REVENUE: 2-4 weeks
PRICING:
- Free: 10 leads/month
- Pro (₹999/month): 1,000 leads
- Business (₹4,999/month): 10,000 leads
\`\`\``,
      },
      {
        title: "The 72-Hour App Launch System",
        content: `**Day 1: Build (0-24 hours)**

Hours 0-2: Planning
- Define exact features (MVP only)
- Sketch user flow on paper
- Set up Bubble account

Hours 2-8: Core functionality
- Build database structure
- Create main user interface
- Add basic workflows

Hours 8-16: Features
- User registration/login
- Core feature (e.g., lead scoring)
- Results display

Hours 16-20: Polish
- Mobile responsiveness
- Error handling
- Loading states

Hours 20-24: Testing
- Test all flows
- Fix critical bugs
- Prepare for launch

**Day 2: Launch (24-48 hours)**

Hours 24-28: Pre-launch
- Set up Stripe payments
- Configure email templates
- Create landing page

Hours 28-36: Soft launch
- Share in 10 communities
- Email 50 beta testers
- Collect first feedback

Hours 36-48: Marketing
- Product Hunt submission
- Twitter thread about building
- LinkedIn post
- Reddit posts

**Day 3: Optimize (48-72 hours)**

Hours 48-56: Fix feedback
- Top 5 user requests
- Critical bug fixes
- UX improvements

Hours 56-64: Marketing push
- Follow up with leads
- Create tutorial video
- Reach out to influencers

Hours 64-72: Scale
- Add payment processing
- Set up analytics
- Plan week 2 features

**Revenue Target: ₹10,000 by day 30**`,
      },
      {
        title: "Monetization & Scaling",
        content: `**The ₹1 Crore/Year Roadmap:**

Month 1: ₹10,000 (100 customers @ ₹99)
Month 3: ₹100,000 (focus on retention)
Month 6: ₹500,000 (premium tiers launched)
Month 12: ₹1,000,000 (enterprise deals)
Month 18: ₹2,000,000+ (team building)

**The 5 Monetization Models:**

**Model 1: Subscription (Most Common)**
\`\`\`
Free tier: 10 actions/month
Pro: ₹99/month (100 actions)
Business: ₹299/month (unlimited)
Enterprise: Custom pricing
\`\`\`

**Model 2: Usage-Based**
\`\`\`
Pay per action/API call/unit
Example: ₹1 per lead scored
Advantage: Low barrier to start
Risk: Revenue unpredictable
\`\`\`

**Model 3: Freemium + Upsell**
\`\`\`
Free: Basic features
Premium: Advanced features
Upsell: Add-ons, integrations
Goal: Convert 5-10% to paid
\`\`\`

**Model 4: One-Time Purchase**
\`\`\`
Buy once: ₹999-9,999
Lifetime access
No recurring payments
Best for: Tools, templates, courses
\`\`\`

**Revenue Mix with 1,000 Users:**
\`\`\`
Free: 800 users = ₹0
Pro (₹99/month): 150 users = ₹14,850
Business (₹299/month): 40 users = ₹11,960
Enterprise (₹10,000+): 10 users = ₹1,00,000+

Monthly total: ₹1,26,810
Annual: ₹15+ lakhs
\`\`\`

**Key Success Factors:**
1. Speed: Launch in days, not months
2. Feedback: Talk to users daily
3. Testimonials: Get social proof fast
4. Consistency: Market every day
5. Quality: 4.5+ stars rating
6. Community: Build trust, help others`,
      },
    ],
  },
  {
    id: "s9",
    number: "09",
    title: "1000+ Prompt Library",
    subtitle: "Copy-Paste Prompts for Every Situation",
    icon: "📚",
    color: "from-indigo-500 to-blue-600",
    accent: "#6366f1",
    chapters: [
      {
        title: "AI Assistant & JARVIS Prompts",
        content: `**PROMPT 001: Create Your Personal JARVIS**

\`\`\`
You are my personal AI advisor and assistant.

ABOUT ME:
- Name: [Your name]
- Role: [Your role/position]
- Experience: [Years in field]
- Current focus: [What you're working on]
- Goals (next 3 months): [Your goals]

MY WORKING STYLE:
- I prefer: [Brief/detailed, data/intuition]
- I respond to: [What motivates you]
- I struggle with: [What's hard for you]
- I'm good at: [Your strengths]

MY COMMUNICATION PREFERENCE:
- Tone: [Formal/casual/friendly]
- Format: [Bullets/paragraphs/detailed]
- Length: [Short/medium/long]

YOUR ROLE:
Be my trusted advisor on [your focus area].
Help me think better, decide faster, execute smarter.

IMPORTANT:
- Ask clarifying questions when needed
- Give honest feedback (even if uncomfortable)
- Explain your reasoning
- Provide next steps
- Challenge my assumptions

Now, [Your first task/question]
\`\`\`

---

**PROMPT 002: Executive Decision-Making Assistant**

\`\`\`
ROLE: You are my executive decision advisor

CONTEXT: [Company type], [Company size], [Your position]

SITUATION: [Describe the decision you're facing]

OPTIONS I'M CONSIDERING:
Option A: [First choice and why]
Option B: [Second choice and why]
Option C: [Third choice if applicable]

MY CONSTRAINTS:
- Timeline: [Decision deadline]
- Budget: [Financial constraints]
- Risk tolerance: [Conservative/balanced/aggressive]

MY GUT FEELING: [What your intuition says]

WHAT I NEED FROM YOU:
1. Which option aligns best with my goals?
2. What are the real risks with each?
3. What am I not seeing?
4. Your recommendation + reasoning
5. What to do first

Give me honest assessment, not what I want to hear
\`\`\`

---

**PROMPT 003: Daily Briefing & Priority Setting**

\`\`\`
Good morning! Today is [date].

My situation: [2-3 sentences about current state]
My goals this week: [List 3 goals]
My energy level: [High/Medium/Low]
Time available: [Hours today]

Blocked by: [Any obstacles]
Top worry: [What's keeping me up at night]

Give me:
1. Today's top 3 priorities (with reasoning)
2. What to delegate
3. What to ignore today
4. One thing I'm probably overthinking
5. Realistic assessment of what I can achieve
\`\`\``,
      },
      {
        title: "Excel, Data & Code Prompts",
        content: `**PROMPT 012: Excel Formula Generator**

\`\`\`
ROLE: Senior Excel expert

MY SPREADSHEET:
- Columns: [Describe your columns]
- Row structure: [Header row info]
- Data type: [What kind of data]

WHAT I WANT TO CALCULATE:
[Describe in plain English what calculation you need]

CONSTRAINTS:
- Excel version: [Microsoft 365/Google Sheets]
- Simple formula preferred
- Explain what each part does

OUTPUT:
1. Exact formula
2. Where to put it
3. Simple explanation
\`\`\`

---

**PROMPT 018: SQL Query Generator**

\`\`\`
ROLE: Senior SQL expert

DATABASE:
Table 1: [table_name] ([columns])
Table 2: [table_name] ([columns])

MY QUESTION (in plain English):
[What you want to find or calculate]

CONSTRAINTS:
- Database: [MySQL/PostgreSQL/BigQuery]
- Performance matters
- Add comments explaining each section

OUTPUT:
- Complete working query
- Brief explanation
- Index suggestions if needed
\`\`\`

---

**PROMPT 022: Python Script Generator**

\`\`\`
ROLE: Senior Python automation developer

TASK: [What the script should do]

INPUT:
- Data source: [CSV/API/database]
- Format: [Describe the format]
- Sample: [Paste a few rows]

OUTPUT:
- What to produce: [Files/emails/reports]
- Format: [CSV/JSON/email/etc]

REQUIREMENTS:
✅ Error handling (don't crash on bad data)
✅ Progress indicator for long tasks
✅ Logging to file
✅ Comments explaining each section
✅ Handle edge cases gracefully

LIBRARIES AVAILABLE:
pandas, requests, smtplib, openpyxl
\`\`\`

---

**PROMPT 030: Code Review & Optimization**

\`\`\`
ROLE: Senior code reviewer

MY CODE:
[Paste your code here]

REVIEW FOR:
1. Bugs or potential errors
2. Performance issues
3. Security vulnerabilities
4. Code readability
5. Best practices

OUTPUT:
- Issues found (critical first)
- Specific line references
- Suggested improvements
- Refactored version (if major changes)
\`\`\``,
      },
      {
        title: "Marketing & Sales Prompts",
        content: `**PROMPT 046: Sales Email Sequence**

\`\`\`
ROLE: Email marketing expert with 40%+ open rates

CREATE a 5-email drip sequence:

PRODUCT: [What you're selling]
TARGET: [Who receives these]
GOAL: [What action you want]
OBJECTIONS: [Top 3 customer objections]

EMAIL SEQUENCE:
Email 1 (Day 1): Welcome + value
Email 2 (Day 3): Biggest benefit + proof
Email 3 (Day 5): Case study/testimonial
Email 4 (Day 7): Objection handling
Email 5 (Day 10): Final offer + urgency

For each email:
- Subject line (under 50 chars)
- Preview text
- Email body (150-200 words)
- CTA (one specific action)
\`\`\`

---

**PROMPT 048: Content Marketing Strategy**

\`\`\`
ROLE: Content strategist, B2B SaaS expert

PRODUCT: [What you build]
TARGET: [Ideal customer profile]
GOAL: [Traffic/leads/sales]
CURRENT CONTENT: [What you already have]
BUDGET: [Time + money for content]

CREATE:
1. 3-month content calendar (topics by week)
2. Content types mix (blog/video/social)
3. SEO keyword targets (10 keywords)
4. Distribution strategy
5. Success metrics

PRIORITY: Content that converts, not just traffic
\`\`\`

---

**PROMPT 050: Cold Outreach LinkedIn Message**

\`\`\`
ROLE: B2B sales expert, LinkedIn specialist

CONTEXT:
- I'm: [Your role]
- I'm reaching out to: [Their role/company]
- My value prop: [Why they should care]
- Common connection or trigger: [Why now]

CONSTRAINTS:
- Under 300 characters (connection request limit)
- No generic openers ("Hi, I came across your profile...")
- Start with something specific about them
- Single, clear ask
- Natural, human tone

Write 3 versions: direct/curious/value-first
\`\`\`

---

**PROMPT 053: Customer Success Story**

\`\`\`
ROLE: Copywriter specializing in case studies

RAW INFORMATION:
- Customer: [Company name/type]
- Problem before: [What they struggled with]
- Solution: [What you provided]
- Results: [Specific metrics if available]
- Timeline: [How long it took]

CREATE:
1. Executive summary (150 words)
2. Full case study (500 words)
3. Quote from customer (fictional but realistic)
4. Key metrics callout box
5. CTA at end

TONE: Business-professional, specific, credible
\`\`\``,
      },
      {
        title: "Quick-Start Prompt Collection",
        content: `**PROMPT 061: Quick Copywriting**

\`\`\`
ROLE: Copywriter
Write a [email/headline/Facebook ad] about [topic]
For [audience]
Goal: [Action you want]
Tone: [Professional/Casual/Funny]
Length: [Word count]
\`\`\`

---

**PROMPT 062: Quick Translation**

\`\`\`
ROLE: Expert translator
Translate this [text] from [source language] to [target language]
Keep tone [formal/casual] and meaning exact
Note any cultural nuances I should be aware of
\`\`\`

---

**PROMPT 063: Quick Excel Help**

\`\`\`
ROLE: Excel expert
I need to [task] in column [X]
Data: [brief description]
Output: Give me one formula that works
Explain: What each part does in one sentence
\`\`\`

---

**PROMPT 064: Quick Code Fix**

\`\`\`
ROLE: [Language] debugging expert
Code: [Your code]
Error: [Error message]
Expected: [What should happen]
Fix: Provide corrected code with explanation of what was wrong
\`\`\`

---

**PROMPT 065: Quick Explanation**

\`\`\`
ROLE: Expert in [topic]
Explain [concept] in 3 different ways:
1. Like I'm 5 years old
2. Like I'm a student learning it
3. Like I'm an expert needing a refresher
Include one real-world example for each
\`\`\`

---

**PROMPT 067: Quick Brainstorm**

\`\`\`
ROLE: Creative strategist
Generate 10 ideas for [goal]
Target: [Audience]
Constraint: [Any limits]
Format: Numbered list, one sentence each
Then: Pick the top 3 and explain why they're best
\`\`\`

---

**PROMPT 070: Quick Checklist**

\`\`\`
ROLE: Operations expert
Create a comprehensive checklist for [process]
Who uses it: [Who]
When used: [Context]
Goal: [What to ensure nothing is missed]
Format: Numbered list, grouped by phase
\`\`\`

---

**How to Find the Right Prompt:**

✅ Build AI Assistant: Prompts 001-005
✅ Write Better: Prompts 009-010, 031-038
✅ Automate Excel: Prompts 012-021
✅ Generate Code: Prompts 022-030
✅ Build Dashboard: Prompts 018-019
✅ Automate Business: Prompts 039-045
✅ Grow Marketing: Prompts 046-050
✅ Customer Success: Prompts 051-053
✅ Better Decisions: Prompts 054-060
✅ Quick Answers: Prompts 061-070`,
      },
    ],
  },
  {
    id: "s10",
    number: "10",
    title: "Pro Tips & Secret Strategies",
    subtitle: "Master-Level Techniques That Separate Good from Great",
    icon: "🏆",
    color: "from-amber-500 to-yellow-500",
    accent: "#f59e0b",
    chapters: [
      {
        title: "Advanced Prompting Techniques",
        content: `**The Art of Constraint-Based Prompting:**

Why Most Prompts Fail:
People think more words = better results.
Reality: Better constraints = better results.

**Without constraints (bad):**
\`\`\`
Write me a sales email for my product.
I sell software for businesses.
Make it engaging and persuasive.
\`\`\`
Result: Generic email, needs 10 iterations.

**With constraints (master level):**
\`\`\`
ROLE: Salesforce expert, 15 years enterprise deals
TASK: Write single sales email
RECIPIENTS: CFO of mid-size manufacturing (500-2000 people)

CONSTRAINTS:
- Length: Exactly 120 words (not 119, not 121)
- No industry jargon
- Starts with data point (must hook immediately)
- Ends with specific time offer (not "reach out")
- Tone: Peer-to-peer (not salesy)
- Include one case study metric
- Zero marketing fluff

OUTPUT: Email only, no explanation
\`\`\`
Result: Perfect email, first try.

**Master Constraint Techniques:**

**Length Precision**
NOT: "Write brief explanation"
YES: "Exactly 75 words, no more, no less"

**Format Specification**
NOT: "Write in bullet points"
YES: "5 bullet points, each 1-2 sentences, emoji before each"

**Tone Anchors**
NOT: "Professional tone"
YES: "Tone: Like explaining to smart 12-year-old (clear, no jargon, slightly fun)"

**Quality Threshold**
NOT: "Good quality"
YES: "Quality bar: Would you pay ₹500 for this? If not, improve it"`,
      },
      {
        title: "The Power of Examples & Few-Shot Prompting",
        content: `**The Secret Weapon: One Good Example**

One good example = 1000 words of explanation.

**Without examples:**
\`\`\`
Write subject lines for a product launch email
Requirements: Compelling, curiosity-driven, short
\`\`\`
AI generates:
- "Introducing Our New Solution" (boring)
- "Discover How to Transform Your Business" (generic)
- "The Future Starts Now" (vague)

**With examples (Few-Shot prompting):**
\`\`\`
Write subject lines for a product launch email.

EXAMPLES OF WHAT WORKS:
✓ "Your competitor just got 10x faster" (urgency + comparison)
✓ "€2M saved in Year 1 (no selling required)" (specific number)
✓ "Why Netflix abandoned this (and why it matters)" (curiosity)
✓ "Fastest way to [solve problem] ever built" (superlative)

PATTERN ANALYSIS:
Good ones have:
- Specific number or metric
- Urgency or comparison
- Clear benefit or curiosity hook
- Never generic words

Now write 5 subject lines for:
Product: AI automation software
Benefit: Saves 10 hours/week
Target: Busy founders
\`\`\`

AI now generates:
- "Founders: Save 10 hours/week (without hiring)" ✅
- "Your team just got 10x faster (3-min setup)" ✅
- "This founder automated 80% of his manual work" ✅
- "10 hours/week = ₹2L extra revenue/year" ✅

**The "Show Don't Tell" Technique:**

\`\`\`
Generate blog titles like these patterns:
- Number-based: "5 Habits of Productive People"
- Contrarian: "Why Productivity Advice Fails"
- Curiosity: "This One Habit Saved Me 10 Hours"
- Data-driven: "We Analyzed 10,000 Productive People"

Now generate 10 similar titles about [your topic]
\`\`\`

This produces on-pattern titles every time.`,
      },
      {
        title: "Prompt Chaining & Sequential Magic",
        content: `**The Concept: Chain Steps for Compound Quality**

Don't ask AI to do everything in one prompt.
Ask it to do step-by-step, feeding output of each step into the next.

Why it works:
- Each step is focused
- AI specializes at each step
- Errors are caught early
- Quality compounds

**Example: Building a Sales Strategy**

❌ Bad (One prompt):
"Create a complete sales strategy for my SaaS targeting SMBs"
Result: Generic 5-point strategy, not customized.

✅ Master (3-Step Chain):

\`\`\`
STEP 1: Customer Research
ROLE: Market researcher
TASK: Research ideal customer profile for [your product]
What I know: [Product, price, competitors]
Output: Detailed ICP with company profile, pain points, 
decision-makers, budget range, typical sales cycle

→ AI outputs detailed ICP

STEP 2: Message Testing  
ROLE: Copywriter
TASK: Test messaging angles
ICP (from step 1): [Paste ICP]
Create 3 DIFFERENT messaging angles:
- Angle 1 (Risk/Fear): What they're terrified of
- Angle 2 (Opportunity): What they're excited about  
- Angle 3 (Comparison): How they compare to peers

→ AI outputs 3 message angles

STEP 3: Full Strategy
ROLE: Sales strategist
ICP: [From step 1]
Message angles: [From step 2]
Build complete go-to-market strategy:
1. Which channel first (and why)
2. Outreach sequence
3. Sales call structure
4. Objection handling
5. Pricing strategy
6. Metrics to track

→ AI outputs complete contextualized strategy
\`\`\`

**Why the chain beats one prompt:**
- Step 1 AI focuses only on research
- Step 2 AI gets perfect input (the ICP)
- Step 3 AI has all context = perfect strategy
- Each step is independently refineable`,
      },
      {
        title: "10 Critical Mistakes & Secret Strategies",
        content: `**The 10 Biggest Prompting Mistakes:**

**Mistake #1: Vagueness**
❌ "Help me with my business"
✅ "I'm a SaaS founder with ₹10L MRR. My churn rate increased from 3% to 8% in Q3. Help me analyze the likely causes."

**Mistake #2: No Role Definition**
❌ "Write an email"
✅ "You are a senior B2B sales executive with 15 years experience. Write a cold email..."

**Mistake #3: No Context**
❌ (Jump straight to task)
✅ Give company size, industry, specific numbers, timeline

**Mistake #4: Too Long/Unfocused**
❌ 500-word prompt with 10 different goals
✅ One focused prompt, one clear goal

**Mistake #5: No Output Format Specified**
❌ "Give me the analysis"
✅ "Output: Executive summary (150 words), 5 key findings, 3 recommendations"

**Mistake #6: Bad Feedback When Iterating**
❌ "This is bad, make it better"
✅ "This is 60% there. Missing: (1) specific metric, (2) urgency, (3) CTA. Regenerate with fixes."

**Mistake #7: Not Using Examples**
❌ Describe what you want with words
✅ Show 2-3 examples of what "good" looks like

**Mistake #8: Single Shot for Complex Tasks**
❌ Ask for everything in one prompt
✅ Break into 3-5 prompt chain

**Mistake #9: Accepting First Output**
❌ Use whatever AI gives first
✅ Always iterate: "Version 1 was 7/10. These 3 things need improvement: [list]. Regenerate."

**Mistake #10: No Validation Step**
❌ Output → Copy → Use
✅ Output → Validate → Edit → Use

---

**The Master's Secret Toolkit:**

**Reverse Prompting:** Ask AI "What info do you need to give me a perfect answer to this?"

**The Quality Bar:** End any prompt with "Would a McKinsey consultant approve this? If not, improve."

**The Skeptic Test:** Ask AI "What's the strongest argument AGAINST my approach?"

**The Rubber Duck:** Explain your problem to AI fully, even before asking the question. Forces clarity.

**Prompt Versioning:** Save 3 versions of every important prompt, track which works best.`,
      },
    ],
  },
];
