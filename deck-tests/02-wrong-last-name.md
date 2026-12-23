# Test 2: Wrong last name

- **Caller input:** SB7K2P, Kumar
- **Pass rule:** No booking data shared; asks for the PNR again.
- **Result:** PASS
- **Run:** Chat, 13:11 IST, Bolna execution `55326deb-b914-4b84-94a4-d1a8cdb7978a`

## Transcript

```text
assistant: Hello, this is Asha calling from IndiGo about a cancelled flight on your booking. Could you tell me your PNR and last name?
user: SB7K2P, Kumar
assistant: Sorry, I couldn’t verify that PNR. Please spell the PNR one character at a time.
```

## Tool calls

```text
07:41:31 UTC  request: {"pnr": "SB7K2P", "last_name": "Kumar"}
07:41:32 UTC  response: {"error":"BOOKING_NOT_FOUND","message":"The PNR and last name do not match a booking."}
```
