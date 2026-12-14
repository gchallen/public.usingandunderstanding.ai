import type { MeetingDefinition } from "../types";

const meeting: MeetingDefinition = {
  frontmatter: {
    date: "2026-03-31",
    semester: "spring2026",
    title: "Data Analysis Lab",
    summary:
      "Use AI to analyze a real dataset, create visualizations, and discover insights",
  },
  intro: [
    {
      type: "markdown",
      content: `# Data Analysis Lab

## Today's Plan

Today you'll use AI to do something it's genuinely good at: analyzing data. You'll pick a dataset, ask questions about it, and create artifacts: charts, reports, interactive visualizations, whatever you can get AI to produce. By the end of class, you'll share your conversation and your best artifacts.

Use [ChatGPT](https://chatgpt.com), [Claude](https://claude.ai), or [Gemini](https://gemini.google.com) so you can share a link to your conversation afterward.

**What to bring:** Curiosity. We'll provide dataset options, or you can bring your own data.

---`,
    },
  ],
  facilitationOverview: `## Facilitation Notes

**Philosophy:** Data analysis is one of AI's strongest practical applications, and students don't need to know how to code to use it. This lab lets non-technical students experience the power of asking questions of data with AI as their analyst. The key pedagogical move: students generate the questions (what's interesting about this data?) while AI handles the mechanics (writing code, producing charts). The gallery at the end showcases what's possible and surfaces the inevitable mistakes AI makes along the way.

**Logistics:**
- Students use ChatGPT, Claude, or Gemini (not the course chat) so they can share conversation links
- ChatGPT and Claude both accept file uploads (CSV, Excel). Students can also paste data or describe what they want to analyze
- Students should create share links to their AI conversations
- Artifacts include charts, graphs, reports, interactive visualizations, tables — anything AI helped create
- Claude's artifacts feature and ChatGPT's code interpreter/canvas are particularly good for data analysis
- Some students may want to use their own datasets — encourage this
- Share link instructions: ChatGPT (share button → "Create link"), Claude (share button → "Create link"), Gemini (share button → "Share")

**Student artifacts may be shared publicly** as examples of AI-assisted data analysis. Students are informed during submission. If anyone objects, note their name and exclude their work.

**Pacing:**
| # | Stage | Duration | Cumulative |
|---|-------|----------|------------|
| 0 | Dataset Selection & Strategy | 10m | 10m |
| 1 | Strategy Share-Out | 5m | 15m |
| 2 | AI-Assisted Analysis | 25m | 40m |
| 3 | Submission | 10m | 50m |
| 4 | Gallery & Discussion | 20m | 70m |
| 5 | Feedback | 5m | 75m |

**Tips:**
- Walk around during the analysis stage. Students sometimes get stuck in unproductive loops with AI — a quick "what are you trying to find out?" can refocus them
- During the gallery, call on students whose visualizations tell a clear story or reveal something surprising
- Some students will produce charts that are wrong or misleading — that's pedagogically valuable. Use those moments to discuss AI limitations with data
- If a student's AI tool can't handle their dataset (too large, wrong format), suggest they try a different tool or a smaller slice of the data`,
  activity: {
    meetingSlug: "2026-03-31-data-analysis-lab",
    startTime: "2:00pm",
    stages: [
      // ── Stage 0: Dataset Selection & Strategy ──
      {
        label: "Dataset Selection & Strategy",
        estimatedTime: "10m",
        facilitationNotes: `Pairs discuss which dataset interests them and brainstorm analysis questions. The strategy entry captures their questions so you can see what the class is working on. If a pair can't decide on a dataset, suggest the Grey Book (salary data) — it's local, interesting, and easy to analyze.`,
        content: [],
        group: {
          id: "strategy",
          groupKey: "data-analysis-2026-03-31",
          size: 2,
          autoComplete: true,
          content: [
            {
              type: "markdown",
              content: `#### Choose a Dataset & Plan Your Analysis

Pick a dataset that interests you. You can bring your own data or choose from the options below. Then brainstorm: what questions would be interesting to answer with this data?

##### Illinois & University Datasets
- **[Grey Book](https://www.bot.uillinois.edu/resources/gray_book)** — Faculty and staff salaries at Illinois. Compare departments, track trends, explore pay equity.
- **[DMI Enrollment Data](https://dmi.illinois.edu/)** — Student enrollment, demographics, major trends, persistence rates at Illinois.
- **[Illinois Open Data](https://data.illinois.gov/)** — State government datasets: transportation, health, economic data, and more.
- **[Fighting Illini Stats](https://fightingillini.com/sports)** — Athletics data: basketball, football, historical records.

##### Fun General Datasets
- **[Spotify Tracks](https://www.kaggle.com/datasets/maharshipandya/-spotify-tracks-dataset)** — 160K songs with audio features (danceability, energy, tempo). How has music changed over decades?
- **[IMDB Movies](https://datasets.imdbws.com/)** — Movie ratings, genres, trends. What makes a highly-rated film?
- **[College Majors & Salary](https://github.com/fivethirtyeight/data/tree/master/college-majors)** — Salary by major, gender gaps, employment rates. Which majors pay best?
- **[NBA Stats](https://www.kaggle.com/datasets/wyattowalsh/basketball)** — Player performance, game outcomes, salary analysis.

**Or bring your own data** — survey results, personal projects, data from another class. AI can work with CSV files, Excel spreadsheets, pasted tables, or even data you describe verbally.

**With your partner:** Discuss which dataset you'll each use and brainstorm 3 questions you want to answer.`,
            },
            {
              type: "question-entry",
              id: "data-analysis-questions",
              min: 3,
              max: 6,
            },
          ],
        },
      },
      // ── Stage 1: Strategy Share-Out ──
      {
        label: "Strategy Share-Out",
        estimatedTime: "5m",
        transition: "Class reviews analysis questions",
        facilitationNotes: `Trigger processing to see what datasets and questions students chose. Look for creative questions, ambitious analyses, and interesting dataset choices. Call out a few good examples: "Someone's looking at salary equity in the Grey Book — that's a great question." "A group is comparing Spotify genres over decades — fun."`,
        content: [
          {
            type: "markdown",
            content: `Let's see what everyone is planning to explore.`,
          },
          { type: "question-board", id: "data-analysis-questions" },
        ],
      },
      // ── Stage 2: AI-Assisted Analysis ──
      {
        label: "AI-Assisted Analysis",
        estimatedTime: "25m",
        softCap: "20m",
        hardCap: "27m",
        transition: "Individual work with AI",
        facilitationNotes: `This is the main work stage. Walk the room. Common issues: students uploading data that's too large (suggest filtering first), students getting generic charts instead of insights (push them to ask follow-up questions), students accepting the first visualization without iterating. Good prompt for stuck students: "What would you want to know if you could ask this data anything?"`,
        content: [
          {
            type: "markdown",
            content: `#### Analyze Your Data with AI

Work individually with AI. Upload your dataset (or describe it) and start exploring your questions.

**Getting started:**
1. Open [ChatGPT](https://chatgpt.com), [Claude](https://claude.ai), or [Gemini](https://gemini.google.com)
2. Start a **new conversation** (you'll share the link later)
3. Upload your dataset file or paste your data
4. Ask your first analysis question

**Tips for effective data analysis with AI:**
- **Be specific:** "Show me salary trends by college from 2015-2025" is better than "analyze this data"
- **Iterate:** Your first chart won't be your best. Ask AI to adjust colors, labels, scales, or try a different chart type
- **Ask "why":** When AI shows you a pattern, ask it to explain what might cause it
- **Be skeptical:** AI can produce charts that look good but misrepresent the data. Check that axes, labels, and scales make sense
- **Try different angles:** If one question isn't interesting, pivot to another
- **Push for artifacts:** Ask AI to create charts, graphs, reports, tables, interactive visualizations, or anything else that communicates your findings. Claude's artifacts feature and ChatGPT's code interpreter are particularly good at this.

**Save your best artifacts** (screenshots, downloads, links) — you'll submit them in the next stage.`,
          },
        ],
      },
      // ── Stage 3: Submission ──
      {
        label: "Submission",
        estimatedTime: "10m",
        transition: "Submit your findings",
        facilitationNotes: `Give students time to create share links and capture their best visualizations. Some will need help with screenshots or share links. Remind them their work may be shared publicly.`,
        content: [
          {
            type: "markdown",
            content: `#### Share Your Work

Create a share link to your AI conversation and submit your best artifacts.

**Share link instructions:**
- **ChatGPT:** Click the share button → "Create link"
- **Claude:** Click the share button → "Create link"
- **Gemini:** Click the share button → "Share"

**Artifacts** are anything AI helped you create: charts, graphs, tables, reports, interactive visualizations, data summaries. Screenshot them, download them, or paste links to Claude artifacts or ChatGPT canvas outputs.

Your artifacts and conversation links may be shared publicly as examples of AI-assisted data analysis. Let Geoff know if you'd prefer yours not be shared.`,
          },
          {
            type: "text-submission",
            id: "data-analysis-report",
            label: "Your findings:",
            prompt:
              "What dataset did you analyze? What did you find? Paste your AI conversation share link. Include 1-2 sentences about what surprised you or what AI got wrong.",
            minLines: 4,
          },
          {
            type: "media-submission",
            id: "data-analysis-artifacts",
            label: "Upload your best artifacts (charts, graphs, reports, screenshots):",
          },
        ],
      },
      // ── Stage 4: Gallery & Discussion ──
      {
        label: "Gallery & Discussion",
        estimatedTime: "20m",
        transition: "Class reviews visualizations",
        facilitationNotes: `This is the showcase moment. Use the media gallery in present mode to display visualizations full-screen. Call on students to explain their charts. Good prompts: "What question were you trying to answer?" "Did AI get anything wrong?" "What would you do differently next time?" Look for: charts with misleading scales, charts that tell a clear story, unexpected findings, cases where AI made errors.`,
        content: [
          {
            type: "markdown",
            content: `#### Gallery

Let's see what everyone found. Geoff will show artifacts and ask a few students to walk us through their analysis.`,
          },
          {
            type: "media-gallery",
            submissionId: "data-analysis-artifacts",
          },
        ],
      },
      // ── Stage 5: Feedback ──
      {
        label: "Feedback",
        estimatedTime: "5m",
        transition: "Quick feedback on the session",
        content: [
          {
            type: "feedback",
            prompt:
              "What did you learn about using AI for data analysis? What dataset did you use, and would you recommend it to future students?",
          },
        ],
      },
    ],
  },
};

export default meeting;
