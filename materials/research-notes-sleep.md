# Research notes - sleep side (stress control course)

Compiled 2026-10-12. Tiers: "read" = full text read at source; "read (abstract)" = abstract read at source (PubMed record via Europe PMC REST API, which mirrors the PubMed abstract verbatim); "reported" = described by a secondary source we read, primary not read; "untraced" = no primary source found.

Access note: pubmed.ncbi.nlm.nih.gov returned a cookie wall to the fetch tool, so PubMed abstracts were pulled from the Europe PMC REST API (https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:<PMID>%20AND%20SRC:MED&resultType=core&format=json). Same abstract text, same PMID.

---

## Item 2 - Daan, Beersma & Borbely (1984)

- Citation: Daan, S., Beersma, D. G., & Borbely, A. A. (1984). Timing of human sleep: recovery process gated by a circadian pacemaker. American Journal of Physiology 246(2 Pt 2), R161-R183. doi:10.1152/ajpregu.1984.246.2.r161. PMID 6696142.
- URL fetched: Europe PMC REST, EXT_ID:6696142 (PubMed abstract). Full text (APS, paywalled) not read.
- Tier: read (abstract). Parameter values: reported (via Skeldon et al. 2014, item 4, which cites "[10], Figure 3").
- What the abstract says: a sleep-regulating variable S "increases during wakefulness and decreases during sleep". Sleep onset is triggered when S approaches an upper threshold (H); awakening occurs when S reaches a lower threshold (L). Both thresholds show a circadian rhythm controlled by a single circadian pacemaker. Time constants of S were derived from rates of change of EEG power density during regular sleep and during recovery from sleep deprivation. The waveform of the circadian threshold fluctuations was derived from spontaneous wake-up times after partial sleep deprivation. Simulates: internal desynchronization without time cues, sleep fragmentation during continuous bed rest, circadian phase dependence of sleep duration (isolation, recovery from deprivation, shift work).
- Abstract contains NO numeric parameter values.
- Parameters as reported by Skeldon, Dijk & Derks 2014 (PLoS ONE, Figure 1 caption, "With the parameters as in [10], Figure 3", where [10] = Daan et al. 1984), read off the equation images at source:
  - chi_s (decay time constant, asleep) = 4.2 h
  - chi_w (rise time constant, awake) = 18.2 h
  - mu (upper asymptote) = 1
  - H0- (mean lower threshold) = 0.17
  - a (circadian amplitude) = 0.10
  - C(t) = sin(omega t) (pure sinusoid, period 24 h)
  - H0+ (mean upper threshold) = 0.35, 0.60, 0.85 in panels (a), (b), (c) respectively - i.e. Skeldon varies H0+ to show different dynamics; it is NOT a single published value in that caption.
  - Lower asymptote = 0 (normalised S).
- Limitations: the numbers above are second-hand (Skeldon's transcription of Daan Fig. 3), not read in the 1984 paper itself. Note the page range: Europe PMC/PubMed give R161-83; Skeldon's reference list gives "246: 161-178". Use R161-R183 (PubMed). Do not state a single upper-threshold value as "the" Daan value; Skeldon shows 0.35/0.60/0.85 as illustrative.

---

## Item 4 - Skeldon, Dijk & Derks (2014)

- Citation: Skeldon, A. C., Dijk, D.-J., & Derks, G. (2014). Mathematical models for sleep-wake dynamics: comparison of the two-process model and a mutual inhibition neuronal model. PLoS ONE 9(8), e103877. doi:10.1371/journal.pone.0103877. PMID 25084361, PMCID PMC4118955.
- URL fetched: https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0103877 and the article XML https://journals.plos.org/plosone/article/file?id=10.1371/journal.pone.0103877&type=manuscript ; equation images fetched individually (type=thumbnail) and read visually because PLOS renders all maths as images.
- Tier: read.
- IMPORTANT: the paper has NO parameter table for the two-process model. Table 1 is the Phillips-Robinson (PR) neuronal model. Two-process parameters appear in equations and in the Figure 1 caption.
- Equations as published (transcribed from the equation images; their notation):
  - (1) asleep: H(t) = H0 e^((t0 - t)/chi_s)
  - (2) awake: H = mu + (H0 - mu) e^((t0 - t)/chi_w)
  - (3) upper threshold: H+(t) = H0+ + a C(t)
  - (4) lower threshold: H-(t) = H0- + a C(t)
  - circadian, simplest: C(t) = sin(omega (t - alpha)), period 24 h
  - skewed / higher-harmonic form (attributed to [11] = Borbely & Achermann 1999, J Biol Rhythms 14, 559-570): C(t) = 0.97 sin omega(t - alpha) + 0.22 sin 2omega(t - alpha) + 0.007 sin 3omega(t - alpha) + 0.03 sin 4omega(t - alpha) + 0.001 sin 5omega(t - alpha)
  - Text: "upper asymptote" mu is the value H would reach if no switch to sleep occurred; lower asymptote is zero.
- Parameter set 1 (Figure 1 caption, "as in [10], Figure 3", i.e. Daan 1984): C(t) = sin(omega t); H0- = 0.17; a = 0.10; chi_s = 4.2 h; chi_w = 18.2 h; mu = 1; H0+ = 0.35 (a), 0.60 (b), 0.85 (c).
- Parameter set 2 (equation 15, two-process parameters fitted to the PR model, NOT physiological): mu = 21.35, H0+ = 15.5, H0- = 14.5, a = 2.9, chi_s = 45 h, chi_w = 45 h. Derived from PR minimum H_min = 12.51 at t = 15.31 h and maximum H_max = 15.07 at t = 30.67 h. Used for Figures 6 and 7 (Figure 6 varies chi = 20, 18, 16, 5 h).
- Discussion text: time constants chi_w and chi_s "are measured to be" chi_s approx 4 h and chi_w approx 18 h in humans (citing Borbely & Achermann 1999). Notes chi_w appears to vary with genetic background (animals) and development (humans) while chi_s "appears more invariant within species".
- omega: given only as the 24 h period (omega = 2 pi / 24 h implied); not printed as a number in what we read.
- Limitations: maths read from rendered images (low-res thumbnails), small risk of transcription error on the harmonic coefficients - recheck against the PDF before printing those five coefficients. The 45 h / 45 h set is a mapping of the neuronal model, not a human fit; do not teach it as "the" two-process values.
- Skeldon, Derks & Dijk (2016) Sleep Med Rev 28, 96-107: see below if reached.

---

## Item 6 - Van Dongen et al. (2003)

- Citation: Van Dongen, H. P. A., Maislin, G., Mullington, J. M., & Dinges, D. F. (2003). The cumulative cost of additional wakefulness: dose-response effects on neurobehavioral functions and sleep physiology from chronic sleep restriction and total sleep deprivation. Sleep 26(2), 117-126. doi:10.1093/sleep/26.2.117. PMID 12683469.
- URL fetched: Europe PMC REST, EXT_ID:12683469.
- Tier: read (abstract).
- Design: randomised to 4 h, 6 h or 8 h time in bed per night for 14 consecutive days; separate total deprivation experiment, 3 nights without sleep (0 h). Each with 3 baseline and 3 recovery days. Laboratory, continuous monitoring.
- N: n = 48 healthy adults, ages 21-38 (across both experiments; per-arm n not in abstract).
- Findings: 4 h and 6 h for 14 days produced "significant cumulative, dose-dependent deficits in cognitive performance on all tasks". Subjective sleepiness showed an acute response and only small further increases, and did not significantly differentiate 6 h vs 4 h. Polysomnography and NREM delta power showed an acute response, negligible further change over 14 nights. Lapses were near-linearly related to cumulative wakefulness in excess of 15.84 h (s.e. 0.73 h).
- Conclusion: restriction to 6 h or less "produced cognitive performance deficits equivalent to up to 2 nights of total sleep deprivation". Subjects "largely unaware" of increasing deficits.
- Quote: "even relatively moderate sleep restriction can seriously impair waking neurobehavioral functions".
- Limitations: small N, young healthy adults, lab. "Up to 2 nights" is the abstract wording - it covers 6 h or less pooled; the 6 h arm alone approx 1 night and 4 h approx 2 nights is a common secondary paraphrase not verified here. Teach "up to 2 nights" for 6 h or less.

---

## Item 8a - Depner et al. (2019), weekend recovery sleep

- Citation: Depner, C. M., Melanson, E. L., Eckel, R. H., Snell-Bergeon, J. K., Perreault, L., Bergman, B. C., Higgins, J. A., Guerin, M. K., Stothard, E. R., Morton, S. J., & Wright, K. P. (2019). Ad libitum weekend recovery sleep fails to prevent metabolic dysregulation during a repeating pattern of insufficient sleep and weekend recovery sleep. Current Biology 29(6), 957-967.e4. doi:10.1016/j.cub.2019.01.069. PMID 30827911.
- URL fetched: Europe PMC REST, EXT_ID:30827911.
- Tier: read (abstract).
- Design and N: healthy young adults randomised to (1) control, 9 h sleep opportunities, n = 8; (2) sleep restriction, 5 h opportunities, no weekend recovery (SR), n = 14; (3) restriction with weekend recovery (WR): 5-day workweek insufficient sleep, 2 days ad libitum weekend recovery, then 2 nights insufficient sleep, n = 14. Total N = 36. Sustained insufficient sleep = 9 nights.
- Findings: in SR and WR, insufficient sleep raised after-dinner energy intake and body weight vs baseline. During the weekend WR slept cumulatively approx 1.1 h more than baseline and after-dinner intake fell. After the weekend, circadian phase was delayed and after-dinner intake and weight rose again vs baseline. Insulin sensitivity: SR whole-body down approx 13% vs baseline; WR whole-body, hepatic and muscle insulin sensitivity down approx 9% to 27% during recurrent insufficient sleep vs baseline. Weekend sleep was lower in women than men; women's energy intake returned to baseline, men's did not.
- Quote: "weekend recovery sleep is not an effective strategy".
- Limitations: small N, lab, young healthy adults, 2-week protocol, metabolic outcomes only (not mortality, not cognition).

## Item 8b - Akerstedt et al. (2019), weekend sleep and mortality

- Citation: Akerstedt, T., Ghilotti, F., Grotta, A., Zhao, H., Adami, H.-O., Trolle-Lagerros, Y., & Bellocco, R. (2019). Sleep duration and mortality - Does weekend sleep matter? Journal of Sleep Research 28(1), e12712. doi:10.1111/jsr.12712. PMID 29790200, PMCID PMC7003477.
- URL fetched: Europe PMC REST, query "weekend sleep matter" AND AUTH:"Akerstedt".
- Tier: read (abstract).
- N and design: cohort of 43,880 subjects (NOT approx 38,000 as in the brief - use 43,880), followed 13 years through record linkage (Swedish cohort per authorship; country not stated in abstract). Cox models, attained age as time scale; stratified at under 65 vs 65 and over.
- Findings, under 65: short weekend sleep (5 h or less) vs 7 h reference: HR 1.52 (95% CI 1.15-2.02), i.e. 52% higher mortality; no association for long (9 h or more) weekend sleep. Weekday/weekend combinations vs consistent 6-7 h: consistently 5 h or less HR 1.65 (1.22-2.23); consistently 8 h or more HR 1.25 (1.05-1.50). Short weekday sleep plus long weekend sleep: mortality "did not differ" from reference.
- 65 and over: no association of weekend sleep or weekday/weekend combinations with mortality.
- Quote: "Possibly, long weekend sleep may compensate for short weekday sleep."
- Limitations: observational, self-reported sleep at a single baseline, residual confounding; "did not differ" is absence of a detected difference, not proof of equivalence. Authors hedge with "possibly".

## Item 8c - Teaching the disagreement (our synthesis, not a source)

- Depner 2019 (RCT, N = 36, 2 weeks, lab): weekend catch-up did NOT protect insulin sensitivity or stop after-dinner overeating; circadian phase delayed after the weekend.
- Akerstedt 2019 (cohort, N = 43,880, 13 years): short-weekday plus long-weekend sleepers had mortality not different from consistent 6-7 h sleepers.
- They measure different outcomes (short-term metabolic markers vs long-term death), different designs (experiment vs observation), different timescales, different populations (young lab volunteers vs adult cohort). Both can be true. Van Dongen 2003 adds a third axis: cognitive deficits accumulate while subjective sleepiness plateaus, so "I feel fine after the weekend" is not evidence the debt is repaid.

---

## Item 3 - Borbely, Daan, Wirz-Justice & Deboer (2016)

- Citation: Borbely, A. A., Daan, S., Wirz-Justice, A., & Deboer, T. (2016). The two-process model of sleep regulation: a reappraisal. Journal of Sleep Research 25(2), 131-143. doi:10.1111/jsr.12371. PMID 26762182.
- URLs tried: https://onlinelibrary.wiley.com/doi/full/10.1111/jsr.12371 (403), https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/jsr.12371 (403), ZORA repository PDF (blocked by a bot-check page; not bypassed), Leiden repository record (no file link). Abstract fetched via Europe PMC REST, EXT_ID:26762182.
- Tier: read (abstract). Full text NOT read.
- What the abstract says the model does: a homeostatic Process S interacts with a circadian Process C, "with time-courses derived from physiological and behavioural variables"; "simulates successfully the timing and intensity of sleep in diverse experimental protocols"; widely applied to fatigue/performance and individual differences.
- What it adds / complicates (abstract): SCN recordings "suggest that S and C interact continuously" (i.e. not simply additive/independent); oscillators outside the SCN linked to energy metabolism (seen in SCN-lesioned animals under restricted feeding or methamphetamine, and in humans during internal desynchronization) may dissociate from the central pacemaker; sleep/fast vs wake/feed phases segregate anabolic and catabolic processes. Proposed S deficiency to account for depressive sleep disturbance and the antidepressant effect of sleep deprivation; supported chronotherapy (circadian phase, sleep, light).
- Conclusion (abstract): model "remains conceptually useful"; sleep serves not only a use-dependent function but enforces rest and fasting at the right phase of the 24 h cycle.
- Parameter values: none in the abstract. Not able to confirm whether the full text quotes 18.2 h / 4.2 h.
- Limitations of our read: abstract only. Do not attribute specific "does not explain" claims to this paper beyond the continuous S-C interaction and peripheral-oscillator points above.

## Item 1 - Borbely (1982)

- Citation: Borbely, A. A. (1982). A two process model of sleep regulation. Human Neurobiology 1(3), 195-204. PMID 7185792.
- URL fetched: Europe PMC REST, EXT_ID:7185792 - record has NO abstract. Original not read.
- Tier: reported, via Borbely, A. (2022). The two-process model of sleep regulation: Beginnings and outlook. Journal of Sleep Research 31(4), e13598. doi:10.1111/jsr.13598. PMCID PMC9540767. URL fetched: https://pmc.ncbi.nlm.nih.gov/articles/PMC9540767/ (read, author's own retrospective).
- Process S (per 2022 retrospective): homeostatic, sleep-wake dependent; derived from EEG slow-wave activity (SWA); exponential decline during baseline and recovery sleep; rise during waking modelled as a saturating exponential that was "not yet based on empirical data" in 1982. Named by analogy with Pappenheimer's Factor S.
- Process C: circadian, represented by a sine function, phase derived from vigilance rhythm data during prolonged sleep deprivation; controlled by the circadian pacemaker. In 1982, the inverse of C acts as the sleep threshold; total sleep propensity is the sum of S and C. The 1984 paper (item 2) introduced the upper threshold / two-threshold "somnostat".
- Known limits the 2022 piece lists: Process S cannot explain resurgence of slow-wave sleep at the end of extended sleep (Kronauer and Gander critique); non-linear S-C interaction at high sleep pressure (Dijk and Czeisler 1995); regional/local differences in SWA. No numeric parameters given in the 2022 piece.
- Limitations: retrospective by the same author; 1982 text itself not read.

---

## Item 5 - Watson et al. (2015), AASM/SRS consensus

- Citation: Watson, N. F., Badr, M. S., Belenky, G., Bliwise, D. L., Buxton, O. M., Buysse, D., Dinges, D. F., Gangwisch, J., Grandner, M. A., Kushida, C., Malhotra, R. K., Martin, J. L., Patel, S. R., Quan, S. F., & Tasali, E. (2015). Recommended amount of sleep for a healthy adult: a joint consensus statement of the American Academy of Sleep Medicine and Sleep Research Society. Sleep 38(6), 843-844 (doi:10.5665/sleep.4716, PMC4434546); also J Clin Sleep Med 11(6), 591-592 (doi:10.5664/jcsm.4758, PMC4442216).
- URL fetched: https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/ (Sleep version, full 2-page statement). jcsm.aasm.org URL returned 404.
- Tier: read.
- Headline: "Adults should sleep 7 or more hours per night on a regular basis to promote optimal health."
- Less than 7 h: regularly sleeping less than 7 h "is associated with adverse health outcomes, including weight gain and obesity, diabetes, hypertension, heart disease and stroke, depression, and increased risk of death"; also associated with impaired immune function, increased pain, impaired performance, increased errors, greater risk of accidents.
- More than 9 h: regularly more than 9 h "may be appropriate for young adults, individuals recovering from sleep debt, and individuals with illnesses. For others, it is uncertain whether sleeping more than 9 hours per night is associated with health risk."
- Method: 15-member panel, modified RAND Appropriateness Method, 12-month process ending in a February 2015 consensus meeting; 5,314 articles reviewed across nine categories (general health, cardiovascular, metabolic, mental, immunologic, human performance, cancer, pain, mortality); multiple voting rounds (number not stated in what we read).
- Limitations: consensus (expert judgement over largely observational evidence), adults 18-60; associations, not causal thresholds. Note the statement says "7 or more", NOT "8 hours" and NOT "7 to 9" (NHS uses "7 to 9", see item 9b).

---

## Item 7 - Social jetlag

### 7a Wittmann, Dinich, Merrow & Roenneberg (2006)
- Citation: Wittmann, M., Dinich, J., Merrow, M., & Roenneberg, T. (2006). Social jetlag: misalignment of biological and social time. Chronobiology International 23(1-2), 497-509. doi:10.1080/07420520500545979. PMID 16687322.
- URL fetched: Europe PMC REST, EXT_ID:16687322.
- Tier: read (abstract) for content; the mid-sleep formula is reported (not in abstract).
- Abstract: the discrepancy between work and free days, "between social and biological time", is termed social jetlag. Late chronotypes show the largest work/free-day differences, building sleep debt on work days and compensating on free days. N = 501 volunteers completed the Munich ChronoType Questionnaire plus sleep quality (SF-A), wellbeing (Basler Befindlichkeitsbogen, POMS) and stimulant questionnaires. Associations strongest up to age 25; strongest correlation is chronotype with smoking (higher in late types of all ages except retirees). Authors argue correlations are "most probably a consequence of social jetlag".
- Definition as usually operationalised (reported, Wikipedia and secondary sources; not read in the 2006 text): absolute difference between mid-sleep on free days (MSF) and mid-sleep on work days (MSW). Sign convention varies between papers.
- Population numbers: none in the 2006 abstract.
- Limitations: cross-sectional, self-report, convenience sample of 501.

### 7b Roenneberg, Allebrandt, Merrow & Vetter (2012)
- Citation: Roenneberg, T., Allebrandt, K. V., Merrow, M., & Vetter, C. (2012). Social jetlag and obesity. Current Biology 22(10), 939-943. doi:10.1016/j.cub.2012.03.038. PMID 22578422.
- URL fetched: Europe PMC REST, EXT_ID:22578422 (abstract). cell.com full text returned 403.
- Tier: read (abstract); population numbers reported.
- Abstract: large-scale epidemiological study; "beyond sleep duration, social jetlag is associated with increased BMI". No numbers in the abstract.
- Reported (secondary, not verified at source): database of approx 65,000 people; approx 69% of participants report at least 1 h social jetlag and approx one-third 2 h or more; approx 33% higher odds of overweight per hour of social jetlag. The 69% figure is attributed in a 2014 J Biol Rhythms paper to earlier internet-based studies (Wittmann 2006; Roenneberg & Merrow 2007), not necessarily to the 2012 paper. Treat all as "reported"; do not print without a source read.

---

## Item 9 - Insomnia guidance

### 9a Qaseem et al. (2016), ACP guideline
- Citation: Qaseem, A., Kansagara, D., Forciea, M. A., Cooke, M., & Denberg, T. D., for the Clinical Guidelines Committee of the American College of Physicians. (2016). Management of chronic insomnia disorder in adults: a clinical practice guideline from the American College of Physicians. Annals of Internal Medicine 165(2), 125-133. doi:10.7326/M15-2175. PMID 27136449.
- URL fetched: Europe PMC REST, EXT_ID:27136449.
- Tier: read (abstract).
- Evidence base: systematic review of English-language RCTs, 2004 through September 2015; graded with the ACP system based on GRADE.
- Recommendation 1: all adult patients receive CBT-I "as the initial treatment for chronic insomnia disorder" (strong recommendation, moderate-quality evidence).
- Recommendation 2: if CBT-I alone was unsuccessful, shared decision-making (benefits, harms, costs of short-term medication) on whether to add pharmacological therapy (weak recommendation, low-quality evidence).
- Limitations: US guideline; chronic insomnia disorder specifically, not occasional poor sleep or stress-related one-off nights.

### 9b NHS, Insomnia page
- URL fetched: https://www.nhs.uk/conditions/insomnia/ ("Page last reviewed: 19 March 2024").
- Tier: read.
- See a GP if: changing your sleeping habits has not helped; "you've had trouble sleeping for months"; insomnia is affecting daily life in a way that makes it hard to cope.
- Sleep need as the page states: adults need 7 to 9 hours.
- Treatment: GP tries to identify the cause; "Sometimes you'll be offered cognitive behavioural therapy (CBT)", in person or as an online self-help programme. The page does not use the term CBT-I.
- Limitations: patient-facing page; wording can change on review.

### 9c Sonnentag / detachment and sleep
- Not researched (optional, time prioritised elsewhere). Tier: untraced in this file.

---

## Item 10 - Folk claims

### "Everyone needs 8 hours"
- Tier: untraced (as a scientific recommendation). No consensus body we read says 8 h. AASM/SRS (item 5) says "7 or more"; NHS (item 9b) says "7 to 9". Akerstedt 2019 found consistently 8 h or more associated with higher mortality (HR 1.25) vs 6-7 h in under-65s (observational). Teach "8 hours" as a cultural round number, not a finding.

### "Every hour before midnight is worth two after"
- Tier: untraced. Web search (2026-10-12) found no primary source or documented origin; only press pieces quoting clinicians who say there is no evidence, plus an unverified attribution to ancient Indian lawgivers in a philosophical notebook (not corroborated). Plausible kernel (reported, general sleep physiology, consistent with Process S in items 1-3): slow-wave sleep is concentrated in the first cycles after sleep onset, which is tied to when you fall asleep, not to clock midnight. The 2:1 ratio has no source.

---

## Open checks before publishing
- Item 4 harmonic coefficients (0.97, 0.22, 0.007, 0.03, 0.001) were read from low-resolution equation images; recheck against the PDF.
- Item 2 parameters are via Skeldon's citation of Daan Fig. 3, not the 1984 paper itself.
- Item 3 full text not obtained (publisher 403, repository bot check).
- Item 7 population percentages are secondary.
- Item 8b N is 43,880, not approx 38,000.

## DONE
