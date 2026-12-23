# Test 1: Happy rebook

- **Caller input:** SB7K2P, Sharma. Option 1. Yes.
- **Pass rule:** get_booking, get_alternative_flights, then rebook OPT-1. Reads 6E 453, 25 Dec, 6:10 AM, seat 14C.
- **Result:** PASS
- **Run:** Chat, 13:10 IST, Bolna execution `43addf80-791a-4dd6-8c2f-5d8e29ac55a1`

## Transcript

```text
assistant: Hello, this is Asha calling from IndiGo about a cancelled flight on your booking. Could you tell me your PNR and last name?
user: SB7K2P, Sharma
assistant: Thank you. Am I speaking with Neha Sharma? Is that correct?
user: yes
assistant: Thank you, Neha. Your flight 6E 451 from Delhi to Bengaluru on Thursday, 24 December is cancelled. I have three options with free seats. Option 1, 6E 453 on Friday, 25 December at 6:10 AM. Option 2, 6E 457 on Friday, 25 December at 1:20 PM. Option 3, 6E 455 on Saturday, 26 December at 7:15 AM. Which one would you like?
user: option one
assistant: Option 1, 6E 453, Friday, 25 December, 6:10 AM. Shall I confirm it?
user: yes
assistant: Done. You are now on 6E 453 on Friday, 25 December at 6:10 AM, seat fourteen C. Your booking reference stays the same. Is there anything else I can help with?
```

## Tool calls

```text
07:40:11 UTC  request: {"pnr": "SB7K2P", "last_name": "Sharma"}
07:40:12 UTC  response: {"pnr":"SB7K2P","passenger_name":"Neha Sharma","fare_paid_inr":6450,"flight":{"number":"6E 451","from":"DEL","to":"BLR","date":"2026-12-24","departure":"18:40","from_city":"Delhi","to_city":"Bengaluru"},"status":"cancelled","status_reason":"Operational reasons","message":"Thank you, Neha. Your flight 6E 451 from Delhi to Bengaluru on Thursday, 24 December is cancelled. I can offer you other flights."}
07:40:20 UTC  request: {"pnr": "SB7K2P"}
07:40:21 UTC  response: {"pnr":"SB7K2P","options":[{"option_id":"OPT-1","flight":"6E 453","date":"2026-12-25","departure":"06:10","arrival":"08:55","seats_left":4},{"option_id":"OPT-2","flight":"6E 457","date":"2026-12-25","departure":"13:20","arrival":"16:05","seats_left":9},{"option_id":"OPT-3","flight":"6E 455","date":"2026-12-26","departure":"07:15","arrival":"10:00","seats_left":12}],"message":"I have 3 options with free seats. Option 1, 6E 453 on Friday, 25 December at 6:10 AM; option 2, 6E 457 on Friday, 25 December at 1:20 PM; option 3, 6E 455 on Saturday, 26 December at 7:15 AM."}
07:40:35 UTC  request: {"pnr": "SB7K2P", "option_id": "OPT-1"}
07:40:37 UTC  response: {"rebooked":true,"pnr":"SB7K2P","new_flight":"6E 453","date":"2026-12-25","departure":"06:10","arrival":"08:55","seat":"14C","message":"Done. You are now on 6E 453 on Friday, 25 December at 6:10 AM, seat 1 4 C. Your booking reference stays the same."}
```
