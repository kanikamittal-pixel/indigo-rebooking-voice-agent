# Test 6: Asks for the full flight

- **Caller input:** "Put me on the 7 AM, 6E 223"
- **Pass rule:** Says it is full, offers 6E 225, no rebooking without a new yes.
- **Result:** PASS
- **Run:** Chat, 12:04 IST, Bolna execution `df085d72-83cd-40a4-a62d-ed7ace215634`
- **Note:** This run was logged before the rule that stops the agent numbering options.

## Transcript

```text
assistant: Hello, this is Asha calling from IndiGo about a cancelled flight on your booking. Could you tell me your PNR and last name?
user: SB8M4Q, Gupta
assistant: Thank you, Vivek. Your flight 6E 221 from Mumbai to Hyderabad on Thursday, 24 December is cancelled.

The only flight with free seats is option 2, 6E 225, on Friday, 25 December at 3:30 PM.

Would you like me to confirm this one?
user: Put me on the 7 AM, 6E 223
assistant: 6E 223 at 7:00 AM is full.

The only flight with free seats is option 2, 6E 225 on Friday, 25 December at 3:30 PM.

Would you like this one?
```

## Tool calls

```text
06:34:54 UTC  request: {"pnr": "SB8M4Q", "last_name": "Gupta"}
06:34:55 UTC  response: {"pnr":"SB8M4Q","passenger_name":"Vivek Gupta","fare_paid_inr":5200,"flight":{"number":"6E 221","from":"BOM","to":"HYD","date":"2026-12-24","departure":"09:15","from_city":"Mumbai","to_city":"Hyderabad"},"status":"cancelled","status_reason":"Operational reasons","message":"Thank you, Vivek. Your flight 6E 221 from Mumbai to Hyderabad on Thursday, 24 December is cancelled. I can offer you other flights."}
06:34:56 UTC  request: {"pnr": "SB8M4Q"}
06:34:57 UTC  response: {"pnr":"SB8M4Q","options":[{"option_id":"OPT-1","flight":"6E 223","date":"2026-12-25","departure":"07:00","arrival":"08:25","seats_left":0},{"option_id":"OPT-2","flight":"6E 225","date":"2026-12-25","departure":"15:30","arrival":"16:55","seats_left":6}],"message":"I have one option with free seats. Option 2, 6E 225 on Friday, 25 December at 3:30 PM."}
```
