# Candidate Comparison & Joke-Engineering Notes

Target: One-line excuse for being late to work (UTF-8, 1-140 characters, single line, speakable at a desk without stopping for breath).

## Round 1 Candidates

1. **Badge / Gym Card (early draft)**
   - Line: `Sorry I'm late — my badge didn't work at 8:55, so I cleaned out my locker, cried in the stairwell, and realized I was swiping my gym card.` (137 chars)
   - Diagnosis: State H6 (compression bloat) and mild H1 (wrong card alone is familiar). Needs stronger escalation and workplace irony.

2. **Security / Badge Photo / Slack**
   - Line: `Sorry I'm late — security said I looked too alive for my badge photo, so I read Slack in the lobby until I matched it.` (118 chars)
   - Diagnosis: Tight compression (118 chars), strong audience co-creation ("until I matched it"), solid workplace voice. Slightly closer to familiar "work drains my soul" territory than a true sitcom twist.

3. **Wrong Floor's Stand-up**
   - Line: `Sorry I'm late — I wandered into the wrong floor's stand-up, nodded to be polite, and now I own their Q3 roadmap.` (113 chars)
   - Diagnosis: Crisp and specific to tech/corporate offices, though "stand-up" and "Q3 roadmap" are slightly narrow in connection resilience across general workplaces.

4. **Mandatory Work-Life Balance Training**
   - Line: `Sorry I'm late — I started our mandatory Work-Life Balance training at 8:50 and it told me to set firm boundaries around my mornings.` (133 chars)
   - Diagnosis: Clear circular irony, but closer to a polite corporate smirk than a sharp laugh.

5. **Badge Failed + Honest All-Staff Goodbye + Un-Resigning (Refined Candidate 1)**
   - Line: `Sorry I'm late — my badge failed, I sent all-staff an honest goodbye, and spent an hour un-resigning once I saw it was my gym card.` (131 chars)
   - Diagnosis:
     - **Connection Density**: Combines office layoff anxiety ("my badge failed"), unstated catastrophic oversharing ("an honest goodbye" to all-staff — which the boss already received!), bureaucratic absurdity ("spent an hour un-resigning"), and crushing anti-climax ("my gym card").
     - **Audience Co-Creation**: "an honest goodbye" lets the listener imagine what was actually written without over-explaining.
     - **Compression & Speakability**: 131 chars, one continuous breath, punchline lands on the final two words.
     - **Workplace Setting**: Universally recognizable office badge, all-staff email, HR/un-resigning.

## Revision After Mock Judge (Compression Pass)

- Feedback: 137 chars felt heavy for a one-liner and delayed the punchline.
- Revised line: `Sorry I'm late: my badge failed, I burned every bridge on Slack, and had to un-resign; it was my gym card.` (106 chars / 106 bytes)
- Changes: Cut 31 characters, replaced "sent all-staff an honest goodbye" with the sharper, instantly legible "burned every bridge on Slack", and tightened the reveal to a deadpan 5-word clause after the semicolon.

## Round 2: New Premises (badge line dropped)

Public entry titles show that badge, alarm, elevator, snooze and "got a minute?" lines are crowded, so this round leaves them.

A. `Sorry I'm late, you texted "quick chat tomorrow?" so I sold my car to get ahead of the layoff.`
   - H4 (over-explained): "to get ahead of the layoff" states what the listener should infer.

B. `Running late: we started clapping for the new CEO in the lobby and nobody will be the first to stop.`
   - Strong picture, but one connection only (H3): social fear of stopping.

C. `Sorry I'm late, my GPS said "You have arrived," I looked up at this place, and I needed a minute.`
   - H1/H5: a wry smile rather than a laugh.

D. `I'm late because you told me to act like an owner, so I rolled in at eleven. Anyway, we're letting you go.`
   - Two twists from one premise (owners keep their own hours, owners fire people), and the second lands on the listener.
   - H6 risk: "so I rolled in at eleven" repeats what "act like an owner" already implies.

E. `Sorry I'm late, I did a trust fall in the parking lot and none of you were there.`
   - Physical and short; the listener supplies the injury. Trust falls appear in a few other titles.

F. `Sorry I'm late, my daughter asked what I actually do here and neither of us has recovered.`
   - Relatable, but the "what do you even do" premise is familiar (H1).

G. `Sorry I'm late, I just got out of Friday's team-building escape room. Thanks for waiting.`
   - Good accusation at the end; the logic "a whole weekend locked in" takes a moment (H2).

## Round 2 Result: line E

Two independent blind judges (Claude Sonnet and Claude Haiku) compared every pair against the published criteria, with the line order reversed between them.

- E (trust fall) took 6 and 8 wins of 8, and B (CEO clapping) took 7 and 7. E was kept: it is 20 bytes shorter, and B leans on a known applause anecdote.
- D2 (act like an owner) won all 8 with one judge and 1 with the other, who read its last sentence as not part of the excuse. Dropped as too risky.
- The weak point both named for E is that the delay is inferred. A draft with "at eight" read as a scheduled session people skipped, so the time was cut and the fall is left to the listener.
