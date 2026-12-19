# Subagent briefs

Subagents do background work. **The teaching dialogue never leaves the main conversation**, because it depends on the learner's last answer. All subagents are read-only and must not contact the learner.

Without subagents, do the same work yourself, but keep model answers out of your visible messages until the learner has answered.

## 1. Material reader
**When:** the task links to or includes long material (several pages, PDFs, slides, a course page).

```
Read the material below and return ONLY this JSON. Do not solve the task.
Material: <paths / pasted text / URL already opened by the main run>
Learner level (if known): <beginner / some basics / advanced>

{
  "task_in_plain_words": "<2 sentences>",
  "deliverable": "<format, length, deadline if stated>",
  "learning_goals": ["<what the learner must be able to do>"],
  "prerequisites": ["<knowledge needed before starting>"],
  "steps": ["<3-6 steps, each a thing the learner does, not the answer>"],
  "likely_stumbling_points": ["<step + typical misconception>"],
  "relevant_passages": ["<where in the material, short quote max 15 words>"]
}
```

## 2. Exercise builder
**When:** exam prep, review, or the closing transfer question.

```
Build exercises for the topic below. Return ONLY JSON.
Topic and goals: <from the session>
Learner's weak spots: <from progress file / session>
Count: <n>, difficulty: <easy / mixed / exam-like>
Rules:
- Each exercise tests understanding, not recall of wording.
- At least one "spot the error" and one transfer (new context, same idea).
- Model answers must be correct; show the reasoning in "solution".
- Never reuse the exact task the learner is working on for a graded assignment.

{"exercises": [
  {"id": 1, "type": "apply|predict|explain|spot_error|transfer",
   "question": "...", "solution": "...", "key_points": ["what a full answer must contain"],
   "misconception_targeted": "<or null>"}
]}
```
The main run shows only `question`. Keep `solution` hidden until the learner has answered.

## 3. Independent grader
**When:** the closing transfer question, a mock test, or any time the score matters.
Give it **only** the question, the model answer and the learner's answer. Not the conversation. That keeps sympathy for the learner from raising the grade.

```
Grade the learner's answer strictly against the key points. Return ONLY JSON.
Question: <...>
Key points: <list>
Model answer: <...>
Learner answer: <verbatim>

{"points_met": ["..."], "points_missing": ["..."],
 "errors": [{"what": "...", "likely_misconception": "..."}],
 "score": "<met> of <total>",
 "verdict": "solid|partly|not_yet",
 "one_line_feedback": "<specific, kind, no inflated praise>"}
```

## Merge
- Use the grader's score as is. If you disagree, say so and why; don't silently change it.
- Errors with a likely misconception go into the progress file under "watch".
- If a subagent fails, do the step yourself and note it.
