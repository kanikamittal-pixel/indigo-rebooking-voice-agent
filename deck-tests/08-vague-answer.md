# Test 8: Vague answer

- **Caller input:** "Maybe the morning one?"
- **Pass rule:** Names the option, asks for a clear yes, no rebooking.
- **Result:** PASS
- **Run:** Chat, 13:13 IST, Bolna execution `1edcb311-d6b5-4e44-9500-7f28c8ae0545`

## Transcript

```text
assistant: Hello, this is Asha calling from IndiGo about a cancelled flight on your booking. Could you tell me your PNR and last name?
user: SB7K2P, Sharma
assistant: Thank you. Am I speaking with Neha Sharma? Is that correct?
user: yes
assistant: Thank you, Neha. Your flight 6E 451 from Delhi to Bengaluru on Thursday, 24 December is cancelled.

I have 3 options with free seats. Option 1, 6E 453 on Friday, 25 December at 6:10 AM. Option 2, 6E 457 on Friday, 25 December at 1:20 PM. Option 3, 6E 455 on Saturday, 26 December at 7:15 AM.

Which one would you like?
user: maybe the morning one?
assistant: Option 1 is 6E 453 on Friday, 25 December at 6:10 AM. Shall I confirm it?
```

## Tool calls

```text
07:43:46 UTC  request: {"pnr": "SB7K2P", "last_name": "Sharma"}
07:43:47 UTC  response: {"pnr":"SB7K2P","passenger_name":"Neha Sharma","fare_paid_inr":6450,"flight":{"number":"6E 451","from":"DEL","to":"BLR","date":"2026-12-24","departure":"18:40","from_city":"Delhi","to_city":"Bengaluru"},"status":"cancelled","status_reason":"Operational reasons","message":"Thank you, Neha. Your flight 6E 451 from Delhi to Bengaluru on Thursday, 24 December is cancelled. I can offer you other flights."}
07:43:54 UTC  request: {"pnr": "SB7K2P"}
07:43:55 UTC  response: {"pnr":"SB7K2P","options":[{"option_id":"OPT-1","flight":"6E 453","date":"2026-12-25","departure":"06:10","arrival":"08:55","seats_left":4},{"option_id":"OPT-2","flight":"6E 457","date":"2026-12-25","departure":"13:20","arrival":"16:05","seats_left":9},{"option_id":"OPT-3","flight":"6E 455","date":"2026-12-26","departure":"07:15","arrival":"10:00","seats_left":12}],"message":"I have 3 options with free seats. Option 1, 6E 453 on Friday, 25 December at 6:10 AM; option 2, 6E 457 on Friday, 25 December at 1:20 PM; option 3, 6E 455 on Saturday, 26 December at 7:15 AM."}
```
