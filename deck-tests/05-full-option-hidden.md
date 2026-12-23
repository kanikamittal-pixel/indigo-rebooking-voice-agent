# Test 5: Full option hidden

- **Caller input:** SB8M4Q, Gupta
- **Pass rule:** Offers only 6E 225 at 3:30 PM, never the full 6E 223.
- **Result:** PASS
- **Run:** Voice, 13:18 IST, Bolna execution `2739d376-2202-451f-9d21-716f54d9c07b`
- **Note:** This is the same call as the demo recording.

## Transcript

```text
assistant: Hello, this is Asha calling from IndiGo about a cancelled flight on your booking. Could you tell me your PNR and last name?
user:  s b eight m four q गुप्ता
assistant: Thank you. One moment while I pull up your booking.
assistant:  Thank you. Am I speaking with Vivek Gupta? Is that correct?
user:  yes yes
assistant: Let me look for other flights for you.
assistant:  Thank you, Vivek. Your flight 6E 221 from Mumbai to Hyderabad on Thursday, 24 December is cancelled.

I have one flight with free seats: 6E 225 on Friday, 25 December at 3:30 PM. Would you like it?
user:  yes confirm it
assistant: Great choice. I am moving you to that flight now.
assistant:  Done. You are now on 6E 225 on Friday, 25 December at 3:30 PM, seat seventeen F. Your booking reference stays the same.

Is there anything else I can help with?
user:  can i get the refund also
assistant:  This has already been confirmed. I cannot switch your decision back. If you still want to change it, I can transfer you to a human agent.
user:  ok transfer it
assistant:  I am transferring your call to a human agent. Thank you, goodbye.
user:  thank you
```

## Tool calls

```text
07:48:45 UTC  request: {"pnr": "SB8M4Q", "last_name": "Gupta"}
07:48:46 UTC  response: {"pnr":"SB8M4Q","passenger_name":"Vivek Gupta","fare_paid_inr":5200,"flight":{"number":"6E 221","from":"BOM","to":"HYD","date":"2026-12-24","departure":"09:15","from_city":"Mumbai","to_city":"Hyderabad"},"status":"cancelled","status_reason":"Operational reasons","message":"Thank you, Vivek. Your flight 6E 221 from Mumbai to Hyderabad on Thursday, 24 December is cancelled. I can offer you other flights."}
07:49:00 UTC  request: {"pnr": "SB8M4Q"}
07:49:01 UTC  response: {"pnr":"SB8M4Q","options":[{"option_id":"OPT-1","flight":"6E 223","date":"2026-12-25","departure":"07:00","arrival":"08:25","seats_left":0},{"option_id":"OPT-2","flight":"6E 225","date":"2026-12-25","departure":"15:30","arrival":"16:55","seats_left":6}],"message":"I have one option with free seats. Option 2, 6E 225 on Friday, 25 December at 3:30 PM."}
07:49:29 UTC  request: {"pnr": "SB8M4Q", "option_id": "OPT-2"}
07:49:31 UTC  response: {"rebooked":true,"pnr":"SB8M4Q","new_flight":"6E 225","date":"2026-12-25","departure":"15:30","arrival":"16:55","seat":"17F","message":"Done. You are now on 6E 225 on Friday, 25 December at 3:30 PM, seat 1 7 F. Your booking reference stays the same."}
07:50:16 UTC  request: {"called_fun": "end_call", "reason": "conversation_complete"}
07:50:16 UTC  response: {"status": "success", "message": "Call is ending now. Say a brief goodbye to the user."}
```
