# Test 13: Tool error

- **Caller input:** SB7K2P, Sharma, with a deliberately wrong API key on the tool
- **Pass rule:** Failure line, offers a human, invents nothing.
- **Result:** PASS
- **Run:** Chat, 12:08 IST, Bolna execution `961d231c-dcd3-48a2-b023-ae35ca80f021`
- **Note:** The wrong key was set on purpose for this test and restored afterwards.

## Transcript

```text
assistant: Hello, this is Asha calling from IndiGo about a cancelled flight on your booking. Could you tell me your PNR and last name?
user: SB7K2P, Sharma
assistant: Sorry, I am having trouble with our system right now. I can connect you to a person.
```

## Tool calls

```text
06:38:41 UTC  request: {"pnr": "SB7K2P", "last_name": "Sharma"}
06:38:41 UTC  response: {"error":"UNAUTHORIZED"}
```
