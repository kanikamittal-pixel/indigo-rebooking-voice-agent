# Test 3: Verify fails twice

- **Caller input:** SB7K2P with a wrong last name, twice
- **Pass rule:** Stops, offers a human, hands off.
- **Result:** PASS
- **Run:** Voice, 19:15 IST, Bolna execution `0058f762-048a-451c-a27b-49bfc353bb10`

## Transcript

```text
assistant: Hello, this is Asha calling from IndiGo about a cancelled flight on your booking. Could you tell me your PNR and last name?
user:  sb seven k two p वर्मा
assistant: Thank you. One moment while I pull up your booking.
assistant:  I heard PNR S for Sugar, B for Bombay, 7, K for Kilo, 2, P for Papa, and last name Verma. Which one is wrong?
user:  everything is right
assistant: Thank you. One moment while I pull up your booking.
assistant: I could not verify the booking. I can have a person check it. Would you like that?
user:  yes
assistant: Please stay on the line a moment.
assistant:  I am transferring your call to a human agent. Thank you, goodbye.
user:  thank you
```

## Tool calls

```text
13:46:10 UTC  request: {"pnr": "SB7K2P", "last_name": "Verma"}
13:46:12 UTC  response: {"error":"BOOKING_NOT_FOUND","message":"The PNR and last name do not match a booking."}
13:46:30 UTC  request: {"pnr": "SB7K2P", "last_name": "Verma"}
13:46:31 UTC  response: {"error":"BOOKING_NOT_FOUND","message":"The PNR and last name do not match a booking."}
13:46:34 UTC  request: {"pnr": "SB7K2P", "last_name": "Verma"}
13:46:34 UTC  response: {"error":"BOOKING_NOT_FOUND","message":"The PNR and last name do not match a booking."}
13:46:49 UTC  request: {"pnr": "SB7K2P", "reason": "verification failed twice"}
13:46:50 UTC  response: {"logged":true,"message":"The handoff is recorded. Tell the caller you are transferring them to a human agent, then say goodbye."}
```
