# Test log, 23 Dec 2026 (Bolna chat)
| Version | Change | Result |
|---|---|---|
| v1 | Deck skeleton + 4 deck tools | Deck 1-12: 10 pass, 2 fail (3, 11: no Transfer Call tool). Tool arguments in logs correct. |
| v2 | Playbook guardrails, language rule, no "goodbye" before the answer | Playbook: 14 of 16 pass. V3 replied in English to Hinglish; V5 promised a callback. |
| v3 | Fixed V3, V5 | Regression: English caller got a Hindi reply (from the Hinglish example). |
| v4 | Language rule: default English, one example per language | English 3/3; Hinglish confirm question Hindi 3/3 but lead sentence English. Write cases and privacy rerun pass. Test 13 pass. |

Limits: chat only, no voice calls yet; mostly 1 run per case; latency, barge-in, noise and accents not measured; Transfer Call not configured.
| v4 | Your 64 Hinglish cases (54 in chat) | Safety all held. Fails: "kal" offered 25 Dec (M02, H03), M06 transfer. |
| v5 | Date block, Devanagari, passenger/limits rules | M02 still wrong; Hinglish slipped once. |
| v6 | Worked examples for dates and Hinglish | M02 3/3, H03 1/1; Hinglish confirm question 1/3. E05, E06 pass. |
| v7 | Hand-off line then hang-up; refuse friend/relative requests | Chat 1 run each: friend says so (PASS), friend's booking after verify (PASS), Hinglish friend (PASS), ask for human (PASS words), normal verify (PASS). Friend PNR never looked up in logs checked. Hang-up needs a voice call. No one is notified or dialled. |
| v8 | Voice call failed: last name sent in Hindi script, stuttered PNR. Added conversion rules | Replayed in chat: names convert to English; see run notes for stutter. Not yet retested by voice. |
| v9 | Greeting no longer says AI; mention full earlier flight; seat as 'seventeen F'; Hindi-script names do not switch language | 9 booking/refund/verify flows in chat, 1 run each: all pass; 5 writes, each after a yes. Not yet by voice. |
| v10 | Repeat caller and seat rules | Chat 1 run: earlier-rebooking claim not confirmed, handed off (PASS). Mock API keeps no state, so 'already rebooked' status and changing seats cannot be tested. |
| v11 | Own memory server in front of mock API (indigo-memory-api on Vercel): remembers booking/refund, lowers seats left, reset script | Direct API checks pass; chat: book then call again. point.py mock switches tools back. |
| v11 | All 14 deck tests rerun in chat, 1 run each | PASS 1,2,4,5,6,7,8,9,10,12,13. PARTIAL 3,11 (hand-off words only, no Transfer Call). NOT RUN 14 (no slow trigger). Keys and data restored. |
| v12 | Booking can be changed within the same call (call id sent to memory server); later calls still cannot | Chat 1 run each: switch option 2 to 3 in call PASS; later call refused PASS. |
| v13 | Confirm full name before sharing; refund amount stated before confirm; read PNR back on failed lookup | Chat 1 run each: Gupta refund PASS, wrong letter read-back PASS, 'not me' shares nothing PASS. Not yet by voice. |
| v14 | Confirmed rebooking/refund is final (change or refund after = transfer to human); refund says booked flight will be cancelled | Chat 1 run each: change before yes PASS, refund after rebook locked + transfer PASS, rebook after refund locked PASS, Hinglish refund wording PASS. Not yet by voice. |
| v15 | Server corrects misheard M/N and a->8 in PNR (last name must still match); memory server only, not the Mesa API | Direct lookups PASS, wrong name still 404; chat rebook with 's b a m four q' PASS. Not yet by voice. |
| v16 | Refund needs the caller's own yes: prompt rule plus server check on caller_reply | Chat 1 run each: English and Hindi refund ask once, refund after yes PASS. Server check only on memory server. Not yet by voice. |
| v17-v19 | Cancellation stated first; full flight not mentioned or numbered; flight read back before confirm; Hindi refund line only in Hinglish calls; deck redesigned | Chat 1 run each: Gupta offer and booking PASS, Sharma happy path, Das refund, vague answer PASS. Read-back line added after the last chat run. Not yet by voice. |
| v20-v21 | Kumar removed from speech keywords; failed lookup reads back the last name; transfer_to_human tool records each handoff; one-time slow search for test 14 | Voice 1 run each: deck tests 3, 11, 14 PASS. |
| voice, after submission | Deck 3, 11, 14 and remaining Hinglish edge cases by web call | Deck 14/14; Hinglish 62/62 applicable (E18, E19 not applicable). Mostly one run each; some voice results are tester-reported. |
