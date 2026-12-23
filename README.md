# IndiGo cancelled-flight rebooking voice agent

Mesa School case study on Bolna with a mock airline API and mock data. Not affiliated with IndiGo.

**Try it:** https://indigo-rebooking-call.vercel.app (PNR SB8M4Q, last name Gupta)

```mermaid
flowchart LR
  C[Caller] --> S[Speech to text] --> L[Language model + prompt] --> T[Text to speech] --> C
  L -->|tool calls| R[api/airline.js router]
  R --> B[get_booking] & A[get_alternative_flights] & W[rebook_flight] & F[refund_booking]
  B & A & W & F --> M[Mesa Sandbox airline API]
  B & A & W & F --> D[(Saved bookings)]
```

## Finding a bug

| Symptom | Look in | Branch |
|---|---|---|
| Booking not found, wrong name or status | `tools/get_booking/` | `tool/get-booking` |
| Wrong flights or seat counts | `tools/get_alternative_flights/` | `tool/get-alternative-flights` |
| Wrong seat, double or full-flight booking | `tools/rebook_flight/` | `tool/rebook-flight` |
| Refund without a yes, wrong amount | `tools/refund_booking/` | `tool/refund-booking` |
| What the agent says or asks | `agent/prompt.md` | `main` |

`main` has everything. Each `tool/...` branch has the shared code plus that one tool.

## Run

    npm test

Environment variables: `MOCK_KEY` (course API key), `ADMIN_KEY`, `BLOB_READ_WRITE_TOKEN`. None are in this repo.

The live deployment runs the same logic as one file; this repo splits it by tool and tests each part.

`one-pager/` has the prompt, tool JSON, test log and one-page note.
