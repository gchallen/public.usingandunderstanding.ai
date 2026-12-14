import type { MeetingDefinition } from "../types";

const meeting: MeetingDefinition = {
  frontmatter: {
    date: "2026-04-30",
    semester: "spring2026",
    title: "Final Project Workshop 2",
    summary:
      "Finish your final project and show it to your classmates.",
      dependsOn: ["2026-04-23-final-project-workshop-1"],
  },
  intro: [
    {
      type: "markdown",
      content: `# Final Project Workshop 2

## Today's Plan

This is the second and final workshop session for your project. Today you'll keep building what you started last Thursday and end by showing it to a few classmates.

To get going quickly: reopen whatever tool you were using last week — [Replit](https://replit.com), [ChatGPT](https://chatgpt.com), [Claude](https://claude.ai), or whatever else. If you can't find your previous session, that's fine. The AI has no memory of it anyway; just start again and describe what you were making.

Remember: a small finished thing beats a big unfinished one. Keep the scope tight.

---`,
    },
  ],
  facilitationOverview: `## Facilitation Notes

**Philosophy:** This is the pay-off session. Students have one job today: get their project to a state they can show someone. The structure is almost entirely a work block, closed by a small-group demo round where students show each other what they made. No whole-class gallery, no projector parade — just a celebratory peer share.

**Logistics:**
- No reading, no preparation
- No link submission — students will demo live to their group, not submit an artifact
- If someone needs their prior work-in-progress URL, pull it from the Workshop 1 dashboard at \`/spring2026/meetings/2026-04-23-final-project-workshop-1/dashboard\`
- Demo groups are size 3 via \`groupKey\` — stable within the stage, paired automatically

**Pacing:**
| # | Stage | Duration | Cumulative |
|---|-------|----------|------------|
| 1 | Keep Building | 55m | 55m |
| 2 | Show Your Neighbor | 15m | 70m |
| 3 | Feedback | 5m | 75m |

**Tips:**
- In the build stage, walk the room. Same failure modes as last week: tool paralysis, fighting the AI on details, silent struggle. When a student is stuck, ask "what are you trying to make it do?" and help them re-describe the whole thing from scratch.
- If a student lost their prior project link, offer it from the dashboard, but also remind them that restarting from a fresh description is often faster than fighting a stale chat.
- At roughly the 50-minute mark, give a two-minute warning so students can get to a showable state.
- In the demo stage, each person in a group of 3 gets about 4-5 minutes including questions. Float between groups. If a group has a quiet demo-er, prompt them: "Show us what it does." If a group finishes early, push: "What's one thing you'd add if you had another hour?"
- Flag one or two memorable projects to call out in the final meeting on May 5. This is a soft connector, not a formal showcase.
- Remind students the final project is 10% of the grade, graded on completion not polish.`,
  activity: {
    meetingSlug: "2026-04-30-final-project-workshop-2",
    startTime: "2:00pm",
    stages: [
      // ── Stage 1: Keep Building ──
      {
        label: "Keep Building",
        estimatedTime: "55m",
        softCap: "50m",
        hardCap: "57m",
        transition: "Pick up where you left off and finish your project",
        facilitationNotes: `Main work block. Students reopen their previous tool and keep building. Walk the room. Common failure modes are the same as Workshop 1: tool paralysis, fighting the AI on small details, silent struggle. Check in with the quiet ones.

If a student lost their prior link, check the Workshop 1 dashboard — but also remind them that starting over with a fresh description is often faster than fighting a stale chat. Chat-based AI tools have no memory of prior sessions anyway.

Give a two-minute warning around the 50-minute mark so everyone can get to a showable state before demos.`,
        content: [
          {
            type: "markdown",
            content: `#### Keep Building

Reopen your tool and keep going. If you can't find your previous session, just start fresh — describe what you were making and go from there. The AI has no memory of last week's conversation anyway.

**Tips while you build:**

- **Describe outcomes, not code.** "I want a page that shows my reading list with tags" beats "make a div with a flexbox."
- **Iterate in small steps.** One change at a time. Preview after every change.
- **Re-describe when stuck.** If a chat is going sideways, stop and start over describing the whole thing fresh.
- **Aim for showable, not perfect.** In about 55 minutes, you'll show this to a few classmates. Make sure it runs.

Geoff will give a two-minute warning before demo time. Plan to be at a state where you can walk someone through your project by then.`,
          },
        ],
      },
      // ── Stage 2: Show Your Neighbor ──
      {
        label: "Show Your Neighbor",
        estimatedTime: "15m",
        transition: "Demo your project to your group",
        facilitationNotes: `Groups of 3 means each person gets roughly 4-5 minutes including questions. Float between groups, prompt shy demo-ers with "show us what it does," and note one or two memorable projects to call out in the final meeting on May 5.

This is celebration and exposure, not evaluation. No submission, no rubric, no slides. Just: here's what I made, here's what was hard, here's what surprised me.`,
        content: [],
        group: {
          id: "demo",
          groupKey: "fpw2-demos-2026-04-30",
          size: 3,
          autoComplete: false,
          content: [
            {
              type: "markdown",
              content: `#### Show Your Neighbor

Take turns showing your project to your group. Aim for about 4-5 minutes per person, including questions.

When it's your turn, cover:

- **What is it?** A quick tour of what you built.
- **Who is it for?** Yourself, a friend, a group you're part of, nobody in particular.
- **What was hard?** Where did you get stuck, and how did you get unstuck?
- **What surprised you?** One thing the AI did that you didn't expect.

When you're listening, ask questions. Good ones: "What would you add if you had another hour?" "Did you try anything that didn't work?" "What tool ended up being the most useful?"`,
            },
          ],
        },
      },
      // ── Stage 3: Feedback ──
      {
        label: "Feedback",
        estimatedTime: "5m",
        transition: "Quick feedback on the final project workshops",
        content: [
          {
            type: "feedback",
            prompt:
              "How were the two final project workshops overall? Did the two-session structure work, or would you have preferred something different? Anything you wish you'd had more guidance on?",
          },
        ],
      },
    ],
  },
};

export default meeting;
