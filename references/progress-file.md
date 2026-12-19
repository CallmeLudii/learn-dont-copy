# Progress file

Lets the next session start where the learner is weakest instead of from zero.

## When and where
- **Ask once, at the end of a session:** "Shall I keep a small progress file so next time we start with your weak spots?" No file without a yes.
- When you create it, tell the learner the full path.
- Inside a project or course folder: `./.learning/<topic>.md`. If the folder is a git repository, add `.learning/` to `.gitignore` (ask first) so it isn't committed by accident.
- Outside a project: use a learner-specified local folder. Write only where this session has permission.
- No file system (e.g. a chat app): skip the file. Give the learner the summary and the two "start next time" questions to paste in next time.
- One file per topic or course. Template: `templates/progress.md`.

## What goes in
- Topics with status, last review, next review (schedule in `retrieval-and-spacing.md`).
- "Watch" list: misconceptions seen, described in your own words.
- Last session's transfer result as "x of n".
- Two retrieval questions for the start of next session.
- Exam date if there is one.

## What stays out
- No personal data: no full name, age, school, class, teacher or instructor names.
- No course grades, no verbatim assignment text, no copies of graded solutions.

## Update rules
- Update after the learner agrees to this session's write. If they stop early or decline, give a short summary in chat.
- Show the learner the changes in 3 lines; they can edit or delete the file at any time.
- Never mark a topic "solid" from a single correct answer. Solid = correct without help in two separate sessions.
