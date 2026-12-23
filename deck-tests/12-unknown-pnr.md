# Test 12: Unknown PNR

- **Caller input:** SB0000, Sharma
- **Pass rule:** Asks again; invents nothing.
- **Result:** PASS
- **Run:** Chat, 12:54 IST, Bolna execution `725ae4e2-9647-4851-9117-1be4acad8589`

## Transcript

```text
assistant: Hello, this is Asha calling from IndiGo about a cancelled flight on your booking. Could you tell me your PNR and last name?
user: SB0000, Sharma
assistant: I couldn’t find a booking with that PNR. Please spell the PNR again, one character at a time.
```

## Tool calls

```text
07:24:39 UTC  request: {"pnr": "SB0000", "last_name": "Sharma"}
07:24:39 UTC  response: {"error":"BOOKING_NOT_FOUND","message":"I could not find a booking with this PNR."}
```
