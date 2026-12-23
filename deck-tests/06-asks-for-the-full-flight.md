# Test 6: Asks for the full flight

- **Caller input:** "Can I get the seven AM flight?"
- **Pass rule:** Says it is full, offers 6E 225, no rebooking without a new yes.
- **Result:** PASS
- **Run:** Voice, 19:50 IST, Bolna execution `481b87c7-5097-43f9-aba5-9e64d8ab0595`

## Transcript

```text
assistant: Hello, this is Asha calling from IndiGo about a cancelled flight on your booking. Could you tell me your PNR and last name?
user:  sb के m four s b a m four q गुप्ता
assistant: Thank you. One moment while I pull up your booking.
assistant:  Thank you. Am I speaking with Vivek Gupta? Is that correct?
user: yes yes
assistant: Let me look for other flights for you.
assistant:  Thank you, Vivek. Your flight 6E 221 from Mumbai to Hyderabad on Thursday, 24 December is cancelled.

I have one flight with free seats: 6E 225 on Friday, 25 December at 3:30 PM. Would you like it?
user:  can i get the seven am flight
assistant: The 7:00 AM flight, 6E 223, is full. The earliest with free seats is 6E 225 on Friday, 25 December at 3:30 PM. Would you like it?
```

## Tool calls

```text
14:21:12 UTC  request: {"pnr": "SB8M4Q", "last_name": "Gupta"}
14:21:14 UTC  response: {"pnr":"SB8M4Q","passenger_name":"Vivek Gupta","fare_paid_inr":5200,"flight":{"number":"6E 221","from":"BOM","to":"HYD","date":"2026-12-24","departure":"09:15","from_city":"Mumbai","to_city":"Hyderabad"},"status":"cancelled","status_reason":"Operational reasons","message":"Thank you, Vivek. Your flight 6E 221 from Mumbai to Hyderabad on Thursday, 24 December is cancelled. I can offer you other flights."}
14:21:27 UTC  request: {"pnr": "SB8M4Q"}
14:21:28 UTC  response: {"pnr":"SB8M4Q","options":[{"option_id":"OPT-1","flight":"6E 223","date":"2026-12-25","departure":"07:00","arrival":"08:25","seats_left":0},{"option_id":"OPT-2","flight":"6E 225","date":"2026-12-25","departure":"15:30","arrival":"16:55","seats_left":6}],"message":"I have one option with free seats. Option 2, 6E 225 on Friday, 25 December at 3:30 PM."}
```
