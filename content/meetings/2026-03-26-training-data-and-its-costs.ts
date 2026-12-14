import type { MeetingDefinition } from "../types";

const meeting: MeetingDefinition = {
  frontmatter: {
    date: "2026-03-26",
    semester: "spring2026",
    title: "Training Data and Its Costs",
    summary: "Pair discussion of the energy, human, intellectual, and political costs of AI",
      dependsOn: ["2026-03-24-embeddings-and-knowledge"],
  },
  intro: [
    {
      type: "markdown",
      content: `# Training Data and Its Costs

## Before Class

You should **read all three articles** before today's discussion:`,
    },
    { type: "reading-link", slug: "inside-the-dirty-dystopian-world-of-ai-data-centers-theatlantic-d45e", newTab: true },
    { type: "reading-link", slug: "opinion-americans-are-trying-to-stop-data-centers-because-they-can-t-stop-a-i-nytimes-2c47", newTab: true },
    { type: "reading-link", slug: "the-hypocrisy-at-the-heart-of-the-ai-industry-theatlantic-8429", newTab: true },
    {
      type: "markdown",
      content: `Please complete the preparation conversation below before class.
This is part of attendance for today's meeting.`,
    },
    { type: "preparation-chat", slug: "training-data-costs" },
    {
      type: "markdown",
      content: `---

## Today's Plan

On Tuesday you explored how AI represents meaning as geometry, with words becoming points in a space shaped entirely by training data. Today we ask a different question: what does it cost to produce that training data and the infrastructure to process it?

The costs are bigger and more varied than you might expect. Four rounds of paired discussion, each with a different partner and a different dimension of cost. After each round, we'll hear from a few pairs before moving on.

---`,
    },
  ],
  facilitationOverview: `## Facilitation Notes

**Philosophy:** Four rounds of paired discussion, each tackling a different dimension of AI's costs. Partners rotate each round. The questions build from concrete physical costs to systemic governance questions. Round 2 introduces human labor costs not covered by the readings, providing context directly in the discussion prompt. Share-out stages between rounds let you surface disagreements and bridge to the next theme.

**Logistics:**
- Four discussion rounds with new partners each time (4 GroupActivity blocks with the same \`group\` key)
- Each round has a 15-minute discussion followed by a 5-minute share-out
- No roles — this is peer discussion
- One partner should capture key points in the TextSubmission each round
- The share-out stages are instructor-led: ask 2-3 pairs to share, then connect to the next round's theme
- Round 2 requires you to provide context on human labor that the readings don't cover

**Pacing:**
| Stage | Duration | Cumulative |
|-------|----------|------------|
| Round 1: Energy and Infrastructure | 15m | 15m |
| Round 1: Share Out | 5m | 20m |
| Round 2: Who Pays? | 15m | 35m |
| Round 2: Share Out | 5m | 40m |
| Round 3: Whose Work? | 15m | 55m |
| Round 3: Share Out | 5m | 60m |
| Round 4: Who Decides? | 15m | 75m |
| Round 4: Share Out | 5m | 80m |
| Wrap-Up | 5m | 85m |

**Tips:**
- Round 2 is the most emotionally charged — give pairs space to react before pushing for analysis
- Round 3 tends to generate heated opinions quickly — push past initial reactions ("that's wrong!") to get students articulating principles
- Round 4 may feel overwhelming (nobody has a clear answer) — that's the point, lean into the discomfort rather than resolving it
- During share-outs, look for pairs who disagreed with each other — those are the most productive to call on
- The wrap-up should feel like a landing, not a lecture — one or two connecting observations is enough`,
  activity: {
    meetingSlug: "2026-03-26-training-data-and-its-costs",
    startTime: "2:00pm",
    stages: [
      // ── Round 1: Energy and Infrastructure ──
      {
        label: "Round 1: Energy and Infrastructure",
        estimatedTime: "15m",
        transition: "Partners discuss what AI physically costs",
        facilitationNotes: `Students will likely split between "this is just the cost of progress" and "this is unsustainable." Push pairs who seem too settled in either direction. If a pair dismisses the energy costs, ask them to name what would be too much. If a pair seems fatalistic, point them to the Duke University study about peak-demand shifting. The key tension: the AI industry frames speed as essential (China competition), but speed is exactly what pushes them toward fossil fuels over cleaner alternatives.`,
        content: [],
        group: {
          id: "round-1",
          groupKey: "training-data-2026-03-26",
          size: 2,
          autoComplete: false,
          content: [
            {
              type: "markdown",
              content: `#### What Does AI Physically Cost?

Wong's Atlantic piece describes Colossus using as much electricity as 200,000 homes. OpenAI has announced plans for facilities requiring more than 30 gigawatts total, more than all of New England's largest recorded demand. Since ChatGPT's launch, capital expenditures by Amazon, Microsoft, Meta, and Google have exceeded $600 billion — more, adjusted for inflation, than the entire interstate highway system.

To get data centers running fast, companies are turning to fossil fuels. Sam Altman says "short-term: natural gas." The IEA estimates data center emissions could more than double by 2030. But there's an optimist's case too: Microsoft is restarting Three Mile Island, Google is investing in renewables, and researchers at Duke have shown that data centers throttling during peak demand could free up enough electricity for years.

**Discuss with your partner:** Are these infrastructure costs a reasonable price for what AI delivers? Who should decide how much energy AI gets to consume? The interstate highway system was a public investment with public benefits. AI infrastructure is private investment with private returns. Does that distinction matter?`,
            },
            {
              type: "text-submission",
              id: "round-1-notes",
              label: "Capture your key points:",
              prompt:
                "What did you and your partner discuss? Where did you agree or disagree?",
            },
          ],
        },
      },
      // ── Round 1: Share Out ──
      {
        label: "Round 1: Share Out",
        estimatedTime: "5m",
        transition: "Class reconvenes to share observations",
        facilitationNotes: `Ask 2-3 pairs to share. Listen for the tension between progress and sustainability. Bridge to Round 2: "Many of you talked about energy costs in terms of gigawatts and billions of dollars. But electricity isn't consumed in the abstract. It's consumed somewhere specific, by facilities built next to specific people's homes. Let's talk about who those people are."`,
        content: [
          {
            type: "markdown",
            content: `#### Share Out

Geoff will ask a few pairs to share what they discussed. Listen for ideas that challenge or extend your own thinking.`,
          },
        ],
      },
      // ── Round 2: Who Pays? ──
      {
        label: "Round 2: Who Pays?",
        estimatedTime: "15m",
        transition: "New partners discuss who bears the costs of AI",
        facilitationNotes: `This round introduces human labor costs that aren't in the readings. The prompt provides enough context for the discussion, but be ready to share additional details if students ask: Sama (formerly Samasource) was the outsourcing firm; workers described seeing content involving child abuse, bestiality, and graphic violence; some reported PTSD symptoms. The pedagogical goal is for students to see the structural pattern: AI's costs (pollution, trauma, low wages) are consistently externalized to poor communities and the Global South, while benefits accrue to wealthier users and shareholders. If a pair focuses only on one type of cost, nudge them toward the connection.`,
        content: [],
        group: {
          id: "round-2",
          groupKey: "training-data-2026-03-26",
          size: 2,
          autoComplete: false,
          content: [
            {
              type: "markdown",
              content: `#### Who Pays?

Colossus was built in Boxtown, a historically Black neighborhood in Memphis where life expectancy is already more than five years below the national average and cancer risk is four times higher. Residents found out about the data center after construction had already begun. Sarah Gladney's tomatoes wilted. Marilyn Gooch wonders whether her grandchildren should visit.

But the physical infrastructure is only one layer of hidden human cost. AI systems also depend on low-wage human labor that rarely makes headlines. Content moderators, many in Kenya and the Philippines, review traumatic material (violence, abuse, exploitation) for as little as $1-2 per hour so that chatbots can learn what not to say. Data labelers spend hours tagging images, correcting outputs, and rating responses. A 2023 TIME investigation found that OpenAI used Kenyan workers paid less than $2/hour to label toxic content for ChatGPT's safety filters. These workers reported lasting psychological trauma.

**Discuss with your partner:** The readings focus on energy and land, but the human labor costs are just as real. Why do you think the labor side of AI's costs gets so much less attention? What connects Boxtown residents breathing polluted air and Kenyan workers reviewing violent content — is there a pattern in who bears the costs of technology that benefits others?`,
            },
            {
              type: "text-submission",
              id: "round-2-notes",
              label: "Capture your key points:",
              prompt:
                "What did you and your partner discuss? Where did you agree or disagree?",
            },
            {
              type: "group-chat",
              slug: "training-data-who-pays",
            },
          ],
        },
      },
      // ── Round 2: Share Out ──
      {
        label: "Round 2: Share Out",
        estimatedTime: "5m",
        transition: "Class reconvenes to share observations",
        facilitationNotes: `Ask pairs to share what pattern they identified. Bridge to Round 3: "So AI has physical costs borne by specific communities, and human costs borne by specific workers. But there's another category of people whose work is taken: the writers, artists, and creators whose content trains the models in the first place. That's a different kind of cost, but the pattern of 'take now, deal with consequences later' may sound familiar."`,
        content: [
          {
            type: "markdown",
            content: `#### Share Out

Geoff will ask a few pairs to share what they discussed. Listen for ideas that challenge or extend your own thinking.`,
          },
        ],
      },
      // ── Round 3: Whose Work? ──
      {
        label: "Round 3: Whose Work?",
        estimatedTime: "15m",
        transition: "New partners discuss intellectual property and the double standard",
        facilitationNotes: `Students will likely have strong initial reactions but may struggle to articulate a clear principle. The human-reader analogy is the key tension: many will say "AI reading books is like a human reading books," which is intuitively appealing but breaks down when you consider scale (a human reads thousands of books in a lifetime; GPT-4 was trained on essentially all of them) and memorization (models can reproduce near-exact copies of Harry Potter). Push pairs to think about the Amodei memo: if even the CEO of an AI company privately acknowledged creators deserve compensation, what changed? If discussion runs dry, ask: "You're all students. Your papers and coursework could end up in training data. How do you feel about that?"`,
        content: [],
        group: {
          id: "round-3",
          groupKey: "training-data-2026-03-26",
          size: 2,
          autoComplete: false,
          content: [
            {
              type: "markdown",
              content: `#### Whose Work?

Eric Schmidt told Stanford students to download whatever they need to build AI and "hire lawyers" to clean up later. OpenAI, Anthropic, and Meta have trained their models on massive troves of copyrighted books, art, and other media. Their legal defense: this is "fair use" because AI models produce original output, not copies.

But as Reisner reports, these same companies explicitly forbid using *their* outputs to train competing models. OpenAI's terms of service ban it. Anthropic's ban it. Google's ban it. The message: we can train on your work, but you can't train on ours.

Meanwhile, Dario Amodei wrote an internal memo in 2021 acknowledging that AI could be "an increasingly extractive concentrator of wealth" and suggested compensating creators. Today, Anthropic argues in court that using copyrighted books is fair use and authors are entitled to nothing.

**Discuss with your partner:** Is AI training on copyrighted work fundamentally different from a human reading a book and being influenced by it? Does the double standard — we can use yours, you can't use ours — matter, or is it just normal competitive behavior? If you were a novelist or artist whose work was used to train a model without permission or payment, would "fair use" feel fair?`,
            },
            {
              type: "text-submission",
              id: "round-3-notes",
              label: "Capture your key points:",
              prompt:
                "What did you and your partner discuss? Where did you agree or disagree?",
            },
          ],
        },
      },
      // ── Round 3: Share Out ──
      {
        label: "Round 3: Share Out",
        estimatedTime: "5m",
        transition: "Class reconvenes to share observations",
        facilitationNotes: `Listen for the principles students are trying to articulate. Bridge to Round 4: "We've talked about energy costs, environmental justice, human labor, and intellectual property. Each of these raises the same question: who gets to decide? Nobody in Boxtown voted on Colossus. Nobody asked the Kenyan workers if they wanted to see that content. Nobody asked authors for permission. So who is making these decisions, and who should be?"`,
        content: [
          {
            type: "markdown",
            content: `#### Share Out

Geoff will ask a few pairs to share what they discussed. Listen for ideas that challenge or extend your own thinking.`,
          },
        ],
      },
      // ── Round 4: Who Decides? ──
      {
        label: "Round 4: Who Decides?",
        estimatedTime: "15m",
        transition: "New partners discuss governance and democratic control",
        facilitationNotes: `This is the most speculative round and should generate genuine disagreement. Some students will argue for strong regulation; others will worry it stifles innovation or that governments don't understand the technology. The nuclear weapons comparison from Wallace-Wells is useful: "we didn't just let Oppenheimer and Teller decide what to do with the bombs." But the comparison also breaks down: nuclear weapons were developed by governments; AI is developed by private companies. If a pair gets stuck in abstract debate, bring them back to specifics: "Pick one of the costs we discussed today. Who should have had a say in that decision, and when?" The governance vacuum is the point, not a flaw in the discussion.`,
        content: [],
        group: {
          id: "round-4",
          groupKey: "training-data-2026-03-26",
          size: 2,
          autoComplete: false,
          content: [
            {
              type: "markdown",
              content: `#### Who Decides?

Wallace-Wells describes an American status quo where the country is "hugely anxious about what's to come while at the same time seeming to lack real faith in anyone, or in any institution, to actually manage it." Congress held AI hearings in 2023. Everyone agreed the government should play a role. Almost nothing has happened since.

Meanwhile, the Pentagon used Claude in military strikes hours after the President banned its use. AI companies invoke competition with China to argue against regulation. And the people most affected by AI's costs — the communities hosting data centers, the workers labeling data, the creators whose work is scraped — have had essentially no voice in these decisions.

Local communities are fighting data center construction because it's the one tangible thing they can push back on. But Wallace-Wells argues this won't address AI's broader impacts.

**Discuss with your partner:** Who *should* be making decisions about AI development? The companies building it? National governments? Local communities? International bodies? Wallace-Wells compares AI to nuclear weapons, noting that "we didn't just let Oppenheimer and Teller decide what to do with the bombs." Is that comparison apt? If stopping data centers won't stop AI, what would meaningful governance actually look like?`,
            },
            {
              type: "text-submission",
              id: "round-4-notes",
              label: "Capture your key points:",
              prompt:
                "What did you and your partner discuss? Where did you agree or disagree?",
            },
            {
              type: "group-chat",
              slug: "training-data-who-decides",
            },
          ],
        },
      },
      // ── Round 4: Share Out ──
      {
        label: "Round 4: Share Out",
        estimatedTime: "5m",
        transition: "Class reconvenes to share observations",
        facilitationNotes: `Last share-out before wrap-up. Listen for the tension between urgency and caution. A good closing question for pairs: "Did anyone's partner change your mind about something today?"`,
        content: [
          {
            type: "markdown",
            content: `#### Share Out

Geoff will ask a few pairs to share what they discussed. Listen for ideas that challenge or extend your own thinking.`,
          },
        ],
      },
      // ── Wrap-Up ──
      {
        label: "Wrap-Up",
        estimatedTime: "5m",
        transition: "Brief closing reflection",
        facilitationNotes: `Keep this brief. The four rounds trace an arc from physical costs to human costs to intellectual costs to the question of governance. The through-line: AI's costs are real, varied, and consistently borne by people with less power. If a student said something particularly sharp during a share-out, call back to it. Connect forward: the costs don't make AI bad, but they make the question of how we build and govern it urgent.`,
        content: [
          {
            type: "markdown",
            content: `#### Closing Reflection

Four rounds, four kinds of cost: energy and infrastructure, environmental justice and human labor, intellectual property, and governance. The through-line is not that AI is too expensive. It's that the costs are real, they're unequally distributed, and right now almost nobody is deciding how to manage them.

On Tuesday, you saw that AI represents meaning as geometry shaped by training data. Today you saw what it takes to produce that training data and the infrastructure to process it. The technical and the human sides of AI are inseparable. Pay attention to both as the course continues.`,
          },
        ],
      },
      // ── Feedback ──
      {
        label: "Feedback",
        estimatedTime: "5m",
        transition: "Quick feedback on today's discussion",
        content: [
          {
            type: "feedback",
            prompt:
              "Which cost of training data landed hardest for you today, and which one do you think we spent too long on? Was there a position in the room you wanted to push back on?",
          },
        ],
      },
    ],
  },
};

export default meeting;
