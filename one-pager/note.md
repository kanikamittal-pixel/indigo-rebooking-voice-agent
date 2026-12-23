# One-page note

**Latency** (Bolna logs, 72 turns in 10 voice calls, model + voice, excluding the 0.9 s end-of-speech wait): median 1.3 s, worst 3.6 s.

**Cost per call (estimate):** Bolna $0.06 per minute x 2.5 minutes at Rs 90 per dollar = Rs 13.5, against about Rs 85 for a human call (low end of a vendor blog range).

**Business case (estimate):** 42,000 passengers a month; Rs 35.7 lakh with people only, Rs 16.4 lakh with the agent first (30% still go to a person). Saving about Rs 19.3 lakh a month (54%). Payback under a month on an assumed Rs 5 lakh integration.

**Known limits:** no live phone transfer (the handoff is announced and recorded on the server); no message is sent after the call; speech-to-text can confuse M and N; most cases were run once.
