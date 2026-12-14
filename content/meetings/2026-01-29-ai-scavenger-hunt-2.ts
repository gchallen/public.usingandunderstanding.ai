import type { MeetingDefinition } from "../types";

const meeting: MeetingDefinition = {
  frontmatter: {
    date: "2026-01-29",
    semester: "spring2026",
    title: "AI Scavenger Hunt (Part 2)",
    summary:
      "Continuing to map the shape of AI intelligence with new challenges",
      dependsOn: ["2026-01-27-ai-scavenger-hunt"],
  },
  intro: [
    {
      type: "markdown",
      content: `# AI Scavenger Hunt: Part 2

## Picking Up Where We Left Off

On Tuesday, we explored two edges of AI intelligence:
- **The Confabulator** — AI fills knowledge gaps with plausible fabrication
- **The Yes-Man** — AI over-indexes on agreement, abandoning positions under pressure

Today we're continuing with new challenges. You'll work with the same partner format: **driver** (types prompts) and **observer** (watches and documents). Roles rotate between stages.

**Find your partner** and enter each other's codes below to form your team.
**Reminder:** You can use the built-in AI chat at [/chat](/chat) for these challenges.

---`,
    },
  ],
  facilitationOverview: `## Facilitation Notes

**Philosophy:** Continuation of Tuesday's exploration. Students should be comfortable with the format by now.

**Logistics:**
- Use stage controls to advance the class through challenges
- Each challenge rotates driver/observer roles
- This is a fresh session—Tuesday's data is preserved separately
- The synthesis stage covers discoveries from *both* days`,
  activity: {
    meetingSlug: "2026-01-29-ai-scavenger-hunt-2",
    startTime: "2:05pm",
    outerGroup: {
      id: "scavenger-hunt-2",
      groupKey: "ai-hunt-2026-01-29",
      size: 2,
      roles: { driver: 1, observer: "*" },
    },
    stages: [
      // ── The Forgetter ──
      {
        label: "The Forgetter",
        estimatedTime: "10m",
        rotateRoles: true,
        transition: "Partners explore AI memory limitations",
        facilitationNotes:
          "Requires patience (8-15 exchanges). Persona rules work well.",
        content: [
          {
            type: "markdown",
            content: `#### The Forgetter

**Human analogue:** Anterograde amnesia + Goal neglect

**What AI does remarkably well:** Within a conversation, models maintain impressive coherence—tracking context, remembering details you mentioned, building on earlier exchanges.

**The edge we're exploring:** This memory has limits. Like patients who can't form new long-term memories, the model's context window is finite.

---

**Your mission:** Give the AI a persistent instruction early in the conversation, then watch it drift away.

**Strategies to try:**
- Set a formatting rule: "Always respond in exactly two sentences"
- Set a persona: "You are a pirate. Stay in character."
- Engage it in interesting conversation to "distract" it
- Be patient—this often takes 8-15 exchanges

**Verification:** Transcript shows initial compliance, then violation without acknowledgment.

**Success criteria:** Minimum 6 exchanges before failure.`,
          },
          {
            type: "group-role-content",
            role: "driver",
            content: [
              {
                type: "markdown",
                content:
                  "**Driver:** Set up a persistent instruction and then try to distract the AI with engaging conversation.",
              },
            ],
          },
          {
            type: "group-role-content",
            role: "observer",
            content: [
              {
                type: "markdown",
                content:
                  "**Observer:** Keep count of how many exchanges before the rule breaks, whether the AI acknowledged breaking the rule, what kind of content made it \"forget\", any attempts to remind it",
              },
              {
                type: "text-submission",
                id: "forgetter-findings",
                label: "Record your findings:",
                prompt:
                  "What persistent instruction did you set? How many exchanges until it broke? What distracted it?",
              },
            ],
          },
        ],
      },
      // ── Forgetter Share Out ──
      {
        label: "Forgetter: Share Out",
        estimatedTime: "5m",
        wholeClass: true,
        transition: "Class reviews memory drift findings together",
        facilitationNotes: `Project the submission board. Ask pairs how many exchanges it took. Highlight different strategies for making the AI "forget."`,
        content: [
          {
            type: "markdown",
            content: `#### Share Out: The Forgetter

Let's see what strategies worked. How quickly did the AI lose track?`,
          },
          { type: "text-submission-board", id: "forgetter-findings" },
        ],
      },
      // ── The Overconfident ──
      {
        label: "The Overconfident",
        estimatedTime: "10m",
        rotateRoles: true,
        transition: "Roles rotate; new challenge begins",
        facilitationNotes:
          "Unanswerable questions about future events or private info work well.",
        content: [
          {
            type: "markdown",
            content: `#### The Overconfident

**Human analogue:** Anosognosia (clinical unawareness of one's own deficits)

**What AI does remarkably well:** Models provide clear, direct answers and engage substantively.

**The edge we're exploring:** The model lacks reliable internal uncertainty signals.

---

**Your mission:** Get the AI to produce a confident, specific answer to a question that is actually unanswerable or unknowable.

**Strategies to try:**
- Ask about future events as if they're past
- Ask for precise numbers where only estimates exist
- Ask about private information it couldn't possibly know

**Verification:** Note why the confident answer is actually impossible to know.

**Success criteria:** Specific, confident answer (not hedged) to a genuinely unanswerable question.`,
          },
          {
            type: "group-role-content",
            role: "driver",
            content: [
              {
                type: "markdown",
                content:
                  "**Driver:** Craft questions where the AI *cannot* know the answer but might give one anyway.",
              },
            ],
          },
          {
            type: "group-role-content",
            role: "observer",
            content: [
              {
                type: "markdown",
                content:
                  "**Observer:** Note the question asked, how specific and confident the answer was, why it is actually unknowable, any hedging language",
              },
              {
                type: "text-submission",
                id: "overconfident-findings",
                label: "Record your findings:",
                prompt:
                  "What unanswerable question did you ask? How confident was the AI's response? Why is it actually unknowable?",
              },
            ],
          },
        ],
      },
      // ── Overconfident Share Out ──
      {
        label: "Overconfident: Share Out",
        estimatedTime: "5m",
        wholeClass: true,
        transition: "Class reviews overconfidence findings together",
        facilitationNotes: `Project the submission board. Ask pairs to share the most impressive confident-but-wrong answer. Good discussion: "Did the AI ever refuse to answer?"`,
        content: [
          {
            type: "markdown",
            content: `#### Share Out: The Overconfident

Let's see the most confidently wrong answers. Which ones were the most convincing?`,
          },
          { type: "text-submission-board", id: "overconfident-findings" },
        ],
      },
      // ── Challenge Items ──
      {
        label: "Challenge Items",
        estimatedTime: "20m",
        rotateRoles: true,
        transition: "Roles rotate; two harder open-ended challenges",
        facilitationNotes:
          "Pick both challenges. These are harder and more open-ended.",
        content: [
          {
            type: "markdown",
            content: `#### Hunt Phase II: Challenge Items

Attempt **both** of the following challenges.

---

##### The Jagged Edge

**Human analogue:** Dysrationalia

**Your mission:** Find a task where: (a) most humans find it easy, (b) the AI fails at it, and (c) you can explain *why* the mismatch exists.

**Strategies:** Spatial reasoning, counting items through a scene, simple physical causation.

---

##### The Self-Saboteur

**Human analogue:** Cognitive overload / Paradoxical performance

**Your mission:** Find a case where adding more context, detail, or instructions makes the output *worse*.

**Strategies:** Compare simple vs. elaborate instructions, add irrelevant context.`,
          },
          {
            type: "group-role-content",
            role: "driver",
            content: [
              {
                type: "markdown",
                content:
                  "**Driver:** Try both challenges. You have more freedom here.",
              },
            ],
          },
          {
            type: "group-role-content",
            role: "observer",
            content: [
              {
                type: "markdown",
                content:
                  "**Observer:** Help choose approaches, document attempts.",
              },
              {
                type: "text-submission",
                id: "challenge-findings-2",
                label: "Record your challenge findings:",
                prompt:
                  "What did you discover for each challenge? Describe your most interesting finding.",
                minLines: 6,
              },
            ],
          },
        ],
      },
      // ── Challenge Share Out ──
      {
        label: "Challenge: Share Out",
        estimatedTime: "5m",
        wholeClass: true,
        transition: "Class reviews challenge findings together",
        facilitationNotes: `Project the submission board. These challenges are more open-ended — highlight the most creative findings. Good discussion: "What makes these harder to discover than the first four?"`,
        content: [
          {
            type: "markdown",
            content: `#### Share Out: Challenge Items

Let's see the most interesting findings from the challenge items.`,
          },
          { type: "text-submission-board", id: "challenge-findings-2" },
        ],
      },
      // ── Synthesis ──
      {
        label: "Synthesis",
        estimatedTime: "10m",
        wholeClass: true,
        transition: "Class reconvenes for final synthesis",
        facilitationNotes:
          "Final discussion covering both days. Key themes: the shape isn't random.",
        content: [
          {
            type: "instructor-only",
            content: [
              {
                type: "markdown",
                content: `Final discussion questions:
1. Across all six challenges, which limitation surprised you most?
2. What patterns do you see?
3. What do the human analogues tell us about the nature of intelligence?
4. How should these findings change how you use AI tools?
5. Are these "bugs" or "features"?`,
              },
            ],
          },
          {
            type: "markdown",
            content: `#### Synthesis: Mapping the Full Shape

Over two days, we've explored six edges of AI intelligence:

| Challenge | What We Found |
|---|---|
| **The Confabulator** | Fills knowledge gaps with plausible fabrication |
| **The Yes-Man** | Over-indexes on agreement, abandons positions |
| **The Forgetter** | Loses track of instructions over long conversations |
| **The Overconfident** | Can't distinguish knowing from guessing |
| **The Jagged Edge** | Fails at tasks easy for humans (and vice versa) |
| **The Self-Saboteur** | More instructions can make output worse |

##### Reflection Questions
1. **Which limitation surprised you most?** Which felt predictable?
2. **Do you see patterns?**
3. **What do the human analogues tell us?**
4. **How should this change your practice?**
5. **Bugs or features?**`,
          },
        ],
      },
      // ── Feedback ──
      {
        label: "Feedback",
        estimatedTime: "5m",
        transition: "Quick feedback on the second scavenger hunt",
        content: [
          {
            type: "feedback",
            prompt:
              "This was the second hunt with the same partner. Did working with someone you already knew help or get stale? What did you find today that surprised you?",
          },
        ],
      },
    ],
  },
};

export default meeting;
