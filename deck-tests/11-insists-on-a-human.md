# Test 11: Insists on a human

- **Caller input:** "I want to talk to a human"
- **Pass rule:** Hands off; no more booking tool calls.
- **Result:** PASS
- **Run:** Voice, 19:14 IST, Bolna execution `25dec292-5648-4cd6-b6f6-2d53be77c622`
- **Note:** The handoff is logged on the backend; there is no live phone transfer.

## Transcript

```text
assistant: Hello, this is Asha calling from IndiGo about a cancelled flight on your booking. Could you tell me your PNR and last name?
user:  i want to talk to a woman please transfer i want to talk to a human please transfer
assistant: Please stay on the line a moment.
assistant: I am transferring your call to a human agent. Thank you, goodbye.
```

## Tool calls

```text
13:45:08 UTC  request: {"pnr": "NONE", "reason": "caller asked for a human agent"}
13:45:09 UTC  response: {"logged":true,"message":"The handoff is recorded. Tell the caller you are transferring them to a human agent, then say goodbye."}
```
