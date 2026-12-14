import type { MeetingDefinition } from "../types";

const meeting: MeetingDefinition = {
  frontmatter: {
    date: "2026-03-05",
    semester: "spring2026",
    title: "Does AI Understand?",
    summary:
      "Pair discussion exploring whether AI systems truly understand or merely compress",
  },
  intro: [
    {
      type: "markdown",
      content: `# Does AI Understand?

## Before Class

You should have read both articles before today's discussion:`,
    },
    {
      type: "reading-link",
      slug: "chatgpt-is-a-blurry-jpeg-of-the-web-newyorker-ed2e",
      newTab: true,
    },
    {
      type: "markdown",
      content: `— argues LLMs are lossy compression, not understanding`,
    },
    {
      type: "reading-link",
      slug: "the-case-that-a-i-is-thinking-newyorker-d419",
      newTab: true,
    },
    {
      type: "markdown",
      content: `— responds to Chiang, arguing that compression *is* understanding

Please complete the preparation conversation below before class.
This is part of attendance for today's meeting.`,
    },
    { type: "preparation-chat", slug: "does-ai-understand" },
    {
      type: "markdown",
      content: `---

## Today's Plan

Today you'll discuss the debate between Chiang and Somers in three rounds, each with a different partner and a different angle on the question. After each round, we'll hear from a few pairs before moving on.

---`,
    },
  ],
  facilitationOverview: `## Facilitation Notes

**Philosophy:** Three rounds of paired discussion exploring the debate between Ted Chiang and James Somers about whether LLMs truly "understand." Partners rotate each round. The rounds build from Chiang's core analogy (compression = not understanding) to Somers' counterevidence (compression = understanding) to the most personal question (what this means for writing and for us). Share-out stages between rounds let you surface interesting disagreements and connect themes across pairs.

This is the first meeting using **TextSubmissionBoard** — during share-outs, you can see all student responses and generate targeted discussion questions from them.

**Logistics:**
- Three discussion rounds with new partners each time (3 GroupActivity blocks with the same \`group\` key)
- Each round has a 12-minute discussion, a 3-minute report-out, and a 10-minute share-out
- No roles — this is peer discussion, not driver/observer
- After each discussion, each student individually captures key points in the report-out stage
- The share-out stages are instructor-led: use the TextSubmissionBoard to see student responses, ask 2-3 pairs to share, then connect to the next round's theme

**Pacing:**
| Stage | Duration | Cumulative |
|-------|----------|------------|
| Round 1: Discussion | 12m | 12m |
| Round 1: Report Out | 3m | 15m |
| Round 1: Share Out | 10m | 25m |
| Round 2: Discussion | 12m | 37m |
| Round 2: Report Out | 3m | 40m |
| Round 2: Share Out | 10m | 50m |
| Round 3: Discussion | 12m | 62m |
| Round 3: Report Out | 3m | 65m |
| Round 3: Share Out | 10m | 75m |
| Wrap-Up | 5m | 80m |
| Feedback | 5m | 85m |

**Tips:**
- If a round runs short, extend the share-out rather than rushing to the next round
- Round 3 (the writing test) tends to generate the most personal responses — protect its time
- During share-outs, look for pairs who disagreed with each other — those are the most productive to call on
- Use the TextSubmissionBoard during share-outs to scan student responses and ask targeted follow-up questions
- The wrap-up should feel like a landing, not a lecture — one or two connecting observations is enough`,
  activity: {
    meetingSlug: "2026-03-05-does-ai-understand",
    startTime: "2:00pm",
    stages: [
      // ── Round 1 ──
      {
        label: "Round 1: The Blurry JPEG",
        estimatedTime: "12m",
        facilitationNotes: `This round focuses on Chiang's core analogy. Students may initially accept or reject it without examining it closely. Push them to be specific: what exactly is being "compressed"? Is a compression artifact the same as a hallucination? If discussion stalls, ask: "If you asked ChatGPT something and got a wrong answer, would you call that a compression artifact or a mistake? Does the framing matter?"`,
        content: [],
        group: {
          id: "round-1",
          groupKey: "ai-understand-discuss-2026-03-05",
          size: 2,
          autoComplete: false,
          content: [
            {
              type: "markdown",
              content: `#### The Blurry JPEG

Chiang argues that LLMs are lossy compression — like a JPEG that looks like the original but has lost information. The Xerox photocopier story makes this vivid: a copier silently substituted similar-looking numbers, and nobody noticed for years. When ChatGPT "hallucinates," Chiang says, that's a compression artifact — the system is interpolating between things it's seen, and sometimes the interpolation is wrong.

**Discuss with your partner:** Is this a fair analogy? When you use ChatGPT or Claude and it produces something that sounds right, is it "understanding" your question or "decompressing" patterns from its training data? Does the distinction matter if the output is useful?

You can reference both articles during the discussion:
- [Chiang, "ChatGPT Is a Blurry JPEG of the Web"](/readings/2023-02-09-chatgpt-is-a-blurry-jpeg-of-the-web-newyorker-ed2e)
- [Somers, "The Case That A.I. Is Thinking"](/readings/2025-11-10-the-case-that-a-i-is-thinking-newyorker-d419)`,
            },
          ],
        },
      },
      {
        label: "Round 1: Report Out",
        estimatedTime: "3m",
        transition: "Students capture their key discussion points",
        content: [
          {
            type: "text-submission",
            id: "round-1-notes",
            label: "Capture your key points:",
            prompt: "What did you and your partner discuss? Where did you agree or disagree?",
          },
        ],
      },
      {
        label: "Round 1: Share Out",
        estimatedTime: "10m",
        transition: "Class reconvenes to share observations",
        facilitationNotes: `Ask 2-3 pairs to share. Listen for whether students accept or push back on the compression analogy. Bridge to Round 2: "Chiang says compression means LLMs don't understand. But Somers has a direct response to that — what if compression *requires* understanding?"`,
        content: [
          {
            type: "markdown",
            content: `#### Share Out

Geoff will ask a few pairs to share what they discussed. Listen for ideas that challenge or extend your own thinking.`,
          },
          { type: "text-submission-board", id: "round-1-notes" },
        ],
      },
      // ── Round 2 ──
      {
        label: "Round 2: The Case for Understanding",
        estimatedTime: "12m",
        transition: "New partners discuss the scientific evidence",
        facilitationNotes: `This round introduces the scientific evidence. Students may find the neuroscience compelling or may resist the analogy between brains and LLMs. Push them to engage with the specifics: Tsao's face neurons are a real compression scheme in the brain — does that change the argument? The Hofstadter conversion is often the most provocative detail. If discussion stalls, ask: "What would it take to convince you that an AI system understands something?"`,
        content: [],
        group: {
          id: "round-2",
          groupKey: "ai-understand-discuss-2026-03-05",
          size: 2,
          autoComplete: false,
          content: [
            {
              type: "markdown",
              content: `#### The Case for Understanding

Somers' key move: compression *requires* understanding. Eric Baum argues that to compress the world's information, you must discover its deep structure. Doris Tsao found that the brain represents faces as points in a 50-dimensional space — a lossy compression scheme. Kanerva showed that Sparse Distributed Memory, a model of human memory, is "eerily similar" to the Transformer architecture. And Hofstadter — who spent decades arguing AI couldn't think — changed his mind after GPT-4, saying cognition IS "seeing as" and that LLMs do this. But he's "terrified" by it.

**Discuss with your partner:** If the brain compresses information using mechanisms similar to what LLMs use, does that change your view of Chiang's argument? What does it mean when Hofstadter — someone who dedicated his career to arguing against AI understanding — changes his mind? Is his emotional reaction (terror, grief) a reasonable response?

You can reference both articles during the discussion:
- [Chiang, "ChatGPT Is a Blurry JPEG of the Web"](/readings/2023-02-09-chatgpt-is-a-blurry-jpeg-of-the-web-newyorker-ed2e)
- [Somers, "The Case That A.I. Is Thinking"](/readings/2025-11-10-the-case-that-a-i-is-thinking-newyorker-d419)`,
            },
          ],
        },
      },
      {
        label: "Round 2: Report Out",
        estimatedTime: "3m",
        transition: "Students capture their key discussion points",
        content: [
          {
            type: "text-submission",
            id: "round-2-notes",
            label: "Capture your key points:",
            prompt: "What did you and your partner discuss? Where did you agree or disagree?",
          },
        ],
      },
      {
        label: "Round 2: Share Out",
        estimatedTime: "10m",
        transition: "Class reconvenes to share observations",
        facilitationNotes: `Ask pairs to share. Listen for how students weigh the neuroscience evidence — some will find it decisive, others will argue that similar mechanisms don't imply similar experiences. Bridge to Round 3: "So we've looked at whether the compression analogy holds and what the science says. Now let's get personal — Chiang's strongest argument may be about something you do every day: writing."`,
        content: [
          {
            type: "markdown",
            content: `#### Share Out

Geoff will ask a few pairs to share what they discussed. Listen for ideas that challenge or extend your own thinking.`,
          },
          { type: "text-submission-board", id: "round-2-notes" },
        ],
      },
      // ── Round 3 ──
      {
        label: "Round 3: The Writing Test",
        estimatedTime: "12m",
        transition: "New partners discuss what this means for writing",
        facilitationNotes: `This is often the most personal round. Chiang's writing argument resonates with students who have struggled with writing — the idea that a first draft is "original ideas, poorly expressed" maps to their experience. But many students also use AI to help them write, which complicates the picture. Push them to think about their own process: when they use AI to draft something, where does the "understanding" live? If discussion stalls, ask: "When you use AI to help you write, are you collaborating with something that understands, or are you using a fancy autocomplete?"`,
        content: [],
        group: {
          id: "round-3",
          groupKey: "ai-understand-discuss-2026-03-05",
          size: 2,
          autoComplete: false,
          content: [
            {
              type: "markdown",
              content: `#### The Writing Test

Chiang's strongest argument may be about writing. He says a first draft is "original ideas, poorly expressed" — you start with something to say and struggle to say it well. LLMs do the reverse: they produce polished prose without having had an original thought. Somers would counter that the sprinkler example shows LLMs can reason — GPT-4 correctly identifies which way water flows based on what appears to be genuine causal understanding.

**Discuss with your partner:** Think about your own writing process vs. how AI generates text. Is Chiang right that there's something fundamentally different happening? Or could the "original thought" be emerging inside the model in ways we can't see? What about AI-assisted writing — when you use AI to help you write, where does the "understanding" live? What would it mean for you personally if AI really does "understand" in some meaningful sense?

You can reference both articles during the discussion:
- [Chiang, "ChatGPT Is a Blurry JPEG of the Web"](/readings/2023-02-09-chatgpt-is-a-blurry-jpeg-of-the-web-newyorker-ed2e)
- [Somers, "The Case That A.I. Is Thinking"](/readings/2025-11-10-the-case-that-a-i-is-thinking-newyorker-d419)`,
            },
          ],
        },
      },
      {
        label: "Round 3: Report Out",
        estimatedTime: "3m",
        transition: "Students capture their key discussion points",
        content: [
          {
            type: "text-submission",
            id: "round-3-notes",
            label: "Capture your key points:",
            prompt: "What did you and your partner discuss? Where did you agree or disagree?",
          },
        ],
      },
      {
        label: "Round 3: Share Out",
        estimatedTime: "10m",
        transition: "Class reconvenes to share observations",
        facilitationNotes: `Last share-out before wrap-up. This round often produces the most personal reflections. Let students share their experiences with AI-assisted writing. A good closing question: "Did anyone's partner change your mind about something today?"`,
        content: [
          {
            type: "markdown",
            content: `#### Share Out

Geoff will ask a few pairs to share what they discussed. Listen for ideas that challenge or extend your own thinking.`,
          },
          { type: "text-submission-board", id: "round-3-notes" },
        ],
      },
      // ── Wrap-up ──
      {
        label: "Wrap-Up",
        estimatedTime: "5m",
        transition: "Brief closing reflection",
        facilitationNotes: `Keep this brief. The three rounds trace an arc: analogy (is compression = understanding?) → evidence (what does neuroscience say?) → application (what does this mean for writing and for us?). These articles won't be the last word — the question of AI understanding will keep evolving as the technology does. If a student said something particularly insightful during a share-out, call back to it.`,
        content: [
          {
            type: "markdown",
            content: `#### Closing Reflection

Three questions, three partners, many perspectives. We started with Chiang's analogy — AI as a blurry JPEG — and asked whether that's fair. We looked at Somers' response — the scientific evidence that compression and understanding might be the same thing. And we got personal — what does this debate mean for writing, for creativity, for how we think about our own minds?

These two articles won't be the last word. The question of whether AI "understands" will keep evolving as the technology does — and as our understanding of our own cognition deepens. Pay attention to when this debate shows up in your own interactions with AI.`,
          },
        ],
      },
      // ── Feedback ──
      {
        label: "Feedback",
        estimatedTime: "5m",
        transition: "Quick feedback on the discussion",
        content: [
          {
            type: "feedback",
            prompt: "What worked well about today's discussion? What would you change?",
          },
        ],
      },
    ],
  },
};

export default meeting;
