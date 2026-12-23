# IndiGo cancelled-flight rebooking voice agent

**For evaluators:** the [14 deck tests with their transcripts](deck-tests/README.md) are in their own folder, `deck-tests/`.

Mesa School case study on Bolna with a mock airline API and mock data. Not affiliated with IndiGo.

**Try it:** https://indigo-rebooking-call.vercel.app (PNR SB8M4Q, last name Gupta)

![Components map](one-pager/component-map.png)

## Finding a bug

| Symptom | Look in | Branch |
|---|---|---|
| Booking not found, wrong name or status | `tools/get_booking/` | `tool/get-booking` |
| Wrong flights or seat counts | `tools/get_alternative_flights/` | `tool/get-alternative-flights` |
| Wrong seat, double or full-flight booking | `tools/rebook_flight/` | `tool/rebook-flight` |
| Refund without a yes, wrong amount | `tools/refund_booking/` | `tool/refund-booking` |
| Handoff not recorded | `tools/transfer_to_human/` | `tool/transfer-to-human` |
| What the agent says or asks | `agent/prompt.md` | `main` |

`main` has everything. Each `tool/...` branch has the shared code plus that one tool.

## Run

    npm test

Environment variables: `MOCK_KEY` (course API key), `ADMIN_KEY`, `BLOB_READ_WRITE_TOKEN`. None are in this repo.

The live deployment runs the same logic as one file; this repo splits it by tool and tests each part.

`one-pager/` has the prompt, tool JSON, test log and one-page note.
