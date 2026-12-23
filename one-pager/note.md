# One-page note

**Latency** (Bolna logs, 72 turns in 10 voice calls, model + voice, excluding the 0.9 s end-of-speech wait): median 1.3 s, worst 3.6 s.

**Cost per call (estimate):** Bolna $0.06 per minute x 2.5 minutes at Rs 90 per dollar = Rs 13.5, against about Rs 85 for a human call (low end of a vendor blog range).

**Business case (estimate):** 42,000 passengers a month; Rs 35.7 lakh with people only. With the agent first, saving Rs 16 to 19 lakh a month (44% to 54%) at 60% to 70% resolved by the agent. This assumes all 42,000 would otherwise phone a person; if only half do, the saving could fall to about Rs 1.5 lakh. Goes down: paid agent time on routine calls and, expected but not measured, extra staff for spikes. Stays or is new: people for handed-over calls, supervision, phone charges, integration and upkeep. Payback under a month on an assumed Rs 5 lakh integration (about 3.5 months in the half case). Agent cost uses $0.06 per minute x 2.5 min at Rs 90; the Rs 85 human cost is from a vendor blog.

**Known limits:** no live phone transfer (the handoff is announced and recorded on the server); no message is sent after the call; speech-to-text can confuse M and N; most cases were run once.
