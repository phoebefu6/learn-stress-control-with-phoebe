<!-- learn-with-phoebe hub banner -->
> ### 📚 Part of [**Learn with Phoebe**](https://phoebefu6.github.io/learn-with-phoebe/)
> The shelf of 167 free, hands-on courses on AI, data, and the craft around them. **[Browse every course ↗](https://phoebefu6.github.io/learn-with-phoebe/)**
<!-- /learn-with-phoebe hub banner -->

# Learn Stress Control with Phoebe

How the stress response works and what actually turns it down: six 45-minute sessions on the fast
and slow arms of the response and the brake behind them, breathing as a lever on the nervous
system, reappraising arousal, sleep, recovery as part of the work, and a one-page plan with a clear
line for when to see a professional. The running case is constructed: Malia, an invented
nurse-turned-operations-analyst on rotating deadlines.

Not medical advice.

**Live site:** https://phoebefu6.github.io/learn-stress-control-with-phoebe/

| # | Session | Signature thing |
|---|---|---|
| 1 | What the stress response is for | The fast and slow arms and the brake; McEwen's four shapes of allostatic load; the belief study whose hazard ratio shrinks |
| 2 | Breathing as a lever on the nervous system | Slow-breathing physiology; the 2023 cyclic sighing trial read in full; where "one sigh resets stress" comes from; a pacer |
| 3 | Reappraisal: changing what the arousal means | Jamieson's GRE and Trier experiments; reappraisal against suppression; ego depletion and power poses as the replication lesson |
| 4 | The sleep bench | Borbely's two-process model run for 14 nights in the browser, with a weekend lie-in anti-lever and an all-nighter break button |
| 5 | Recovery is part of the work | Detachment and the four recovery experiences; exercise as a buffer; what the step and sitting slogans rest on |
| 6 | Your stress plan, and when to get help | What the WHO says burn-out is; a decision path for when to see someone; a one-page plan with a two-week review |

The bench in session 4 (`assets/sc-live.js`) runs the two-process model one minute at a time with
the parameters Skeldon, Dijk and Derks (2014) give for Daan, Beersma and Borbely (1984): sleep
pressure rises with an 18.2 h time constant awake and falls with 4.2 h asleep, between thresholds
of 0.60 and 0.17 moved by a 24 h sine of amplitude 0.10. Everything it prints is modelled and
labelled so. On Malia's constructed fortnight, irregular 5.5-hour weeknights spend 23.87 of 80
workday hours above the 0.50 sleepiness line; seven-hour weeknights 7.42; a fixed wake time 5.10;
a fixed 7.5 hours with a wind-down 0.00. Sleeping in three hours at the weekend lowers rung 1's
Monday from 3.30 to 2.92 hours and doubles social jet lag from 0.70 to 1.48 hours; one all-nighter
puts the next workday above the line for all 8 hours and takes 2 recovery nights in the model. The
Python reference (`python3 materials/sc_reference.py`) and the browser engine
(`node materials/sc-node.js`) agree to 0.01. The same file carries a breathing pacer whose optional
before-and-after ratings stay in the learner's browser.

Facts from Balban and colleagues (2023), Jamieson and colleagues (2010, 2012), Keller and
colleagues (2012), Skeldon and colleagues (2014), Watson and colleagues (2015), the WHO, NHS and
NIMH were read at source; others were read in abstracts, and claims that could not be read at
source are tiered on each page.

By Phoebe Fu.
