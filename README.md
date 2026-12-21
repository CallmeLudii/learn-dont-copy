# Learn, Don’t Copy

![Learn, don’t copy. Take a hint. Solve it yourself.](docs/assets/banner.jpg)

**A tutor skill for learners who want to do the next problem themselves.** Use it in Codex or Claude Code to get a useful hint, uncover a misconception, and practise on a new problem without help.

[Try the interactive lesson](https://callmeludii.github.io/learn-dont-copy/) · [Read example dialogues](examples/tutoring-dialogues.md) · [Install](#install) · [Download the share card](docs/assets/social-preview.jpg) · [MIT](LICENSE)

## Try it in two minutes

Add **1/2 + 1/3** in the [browser lesson](https://callmeludii.github.io/learn-dont-copy/). Try **2/5** if you want to see how the tutor responds when someone adds the denominators. Request a hint or ask for a worked example using different fractions. Then solve **2/3 + 1/4** without hints. The check scores the common denominator and final sum separately, so a partially correct answer is visible.

The browser lesson is a fixed, local exercise. The installed skill adapts the dialogue to the learner's topic and language.

[![The live fractions lesson catches the 2/5 mistake and offers a pointer about common denominators](docs/assets/lesson-preview.jpg)](https://callmeludii.github.io/learn-dont-copy/#lesson)

## How a session works

| What the learner needs | What the tutor does |
| --- | --- |
| Help getting started | Asks a diagnostic question when needed and offers one small next step. |
| Help with a mistake | Investigates the reasoning, then tests the suspected misconception. |
| Help when stuck | Uses a [five-stage hint ladder](references/hint-ladder.md), including a worked example on a different problem. |
| Confidence before moving on | Gives a fresh task without hints and reports which criteria were met. |
| Practice next time | Offers recall questions and an optional [local progress note](references/progress-file.md). |

Modes cover working through a problem, understanding a concept, exam prep, review and guided debugging. For assessed work, the skill helps with planning, concepts and feedback on a learner's own attempt. See the [graded-work rules](references/integrity.md).

## Install

Clone the complete folder so the skill has its references and templates.

**Claude Code, at project scope**

```bash
git clone https://github.com/CallmeLudii/learn-dont-copy.git .claude/skills/learn-dont-copy
```

**Codex, at project scope**

```bash
git clone https://github.com/CallmeLudii/learn-dont-copy.git .agents/skills/learn-dont-copy
```

Start a new session in that project and ask:

> Use Learn, Don’t Copy to teach me how Python list assignment works. First ask me to predict what a short example prints. Give hints one at a time and finish with a different example that I solve without help.

The tutor can work in the conversation alone. It asks before writing a local progress note. The public browser demo does not call a model or save a learner profile.

## What we tested

An earlier author-run evaluation used three scripted scenarios: German-language fractions, assessed essay support and Python list aliasing. It met **27 of 30** checkpoint expectations in the first round. Three Python responses gave the fix too early. After tightening that rule, **all three targeted Python retests** used the intended hint or similar worked example first. The [evaluation notes](examples/evaluation.md) explain what was checked, what changed and which cases were rerun.

These are checks of tutor behaviour in scripted situations. They are separate from evidence of learning outcomes. See the [research notes](references/retrieval-and-spacing.md) for studies that informed the teaching design.

If a hint in your session was too revealing or too vague, a brief synthetic example in [GitHub Issues](https://github.com/CallmeLudii/learn-dont-copy/issues) makes the feedback actionable.

## License

The original skill, source code, examples and documentation are available under the [MIT License](LICENSE). Logos, promotional artwork and third-party material are outside this grant and retain their applicable terms.
