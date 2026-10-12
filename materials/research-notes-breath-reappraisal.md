# Research notes - breath and reappraisal (stress control course)

Compiled 2026-10-12. Tier key: read = number/sentence read on the primary page, PDF or abstract; reported = secondary or search summary only; untraced = could not find a source.
Note: WebFetch returns a model-extracted reading of the page; numbers below are those extracted from the primary page text.

---

## 1. Balban et al. 2023 - structured breathing vs mindfulness

- Citation: Balban, M. Y., Neri, E., Kogon, M. M., Weed, L., Nouriani, B., Jo, B., Holl, G., Zeitzer, J. M., Spiegel, D., & Huberman, A. D. (2023). Brief structured respiration practices enhance mood and reduce physiological arousal. Cell Reports Medicine, 4(1), 100895. doi:10.1016/j.xcrm.2022.100895
- URL fetched: https://pmc.ncbi.nlm.nih.gov/articles/PMC9873947/ (full text, first ~100k of 116k characters read)
- Tier: read (full text)
- Design: remote, randomized controlled trial (NCT05304000, registered retrospectively). Run June to September 2020 during COVID-19. Fully online and unsupervised: pre-recorded instruction videos, daily text reminders. Households randomized together, hence unequal group sizes.
- Sample: 140 consented, 114 invited, 108 enrolled (24 mindfulness, 84 breathwork). Physiology analysis lists 100 (mindfulness 22, breathwork 78). No separate analysed count given for the mood models.
- Groups (randomized / analysed for physiology):
  - Mindfulness meditation (control): 24 / 22
  - Cyclic sighing: 30 / 27
  - Box breathing: 21 / 19
  - Cyclic hyperventilation with retention: 33 / 32
- Dose: 5 minutes per day target, 28 days. Adherence: mindfulness 6.16 +/- 6.62 min/day on 17.71 +/- 9.25 of 28 days; breathwork 5.76 +/- 5.32 min/day on 19.61 +/- 7.73 days. No group differences.
- Protocols as instructed:
  - Cyclic sighing: inhale, then a second shorter inhale to fully fill the lungs, then a slow full exhale; repeat for 5 minutes. Ideally nose inhales, mouth exhale. NO fixed seconds specified; exhale is the long part.
  - Box breathing: equal inhale, hold, exhale, hold, 5 minutes, ideally nasal. Phase length set by a "CO2 tolerance test" (seconds to empty lungs slowly after a maximal inhale): 0-20 s -> 3-4 s per phase; 25-45 s -> 5-6 s per phase; 50-75+ s -> 8-10 s per phase. So the "4-4-4-4" version is only the lowest tier.
  - Cyclic hyperventilation with retention: 3 rounds of 30 deep nasal inhales with passive mouth exhales, then full exhale and 15 s hold on empty lungs.
  - Mindfulness: seated or lying, eyes closed, attention between the eyebrows, no breath control.
- Measures: daily pre and post each session - PANAS positive and negative affect (each 10-50), STAI state anxiety (20-80). Baseline and day 28 - STAI trait anxiety, PROMIS 8a sleep impairment. Wearable: WHOOP strap (wrist PPG + accelerometer) for resting heart rate, respiratory rate, HRV (RMSSD), sleep. Outcome = slope over 28 days.
- Results, positive affect (daily pre-post change, mean +/- SD):
  - Mindfulness 1.22 +/- 2.34 (p = 0.06)
  - Breathwork combined 1.91 +/- 3.38 (p < 0.0001)
  - Cyclic sighing 1.89 +/- 3.76 (p = 0.025)
  - Box breathing 1.84 +/- 3.24 (p = 0.026)
  - Cyclic hyperventilation 1.97 +/- 3.21 (p = 0.003)
  - Mixed-effects model: breathwork > mindfulness, with the gap growing with days of practice. Cyclic sighing was the ONLY single group significantly above mindfulness. Note raw mean change is actually highest for hyperventilation (1.97); the sighing advantage is in the model. Model coefficients are in Figures 2D and 3B, not in the text - not read.
- Negative affect change: mindfulness -1.62 +/- 1.91; breathwork -0.98 +/- 1.39; sighing -1.48 +/- 1.69; box -0.83 +/- 1.09; hyperventilation -0.62 +/- 1.14. All within-group p < 0.0001; NO between-group differences (mindfulness numerically largest).
- State anxiety change: mindfulness -3.95 +/- 4.16; breathwork -3.03 +/- 3.83; sighing -3.85 +/- 4.88; box -3.75 +/- 2.83; hyperventilation -1.81 +/- 2.97. All within-group p < 0.0001; NO between-group differences. Trait anxiety did not change.
- Physiology: resting respiratory rate fell more in breathwork than mindfulness (p < 0.05); cyclic sighing alone differed from mindfulness (p < 0.05). Change in respiratory rate correlated with change in positive affect, r = -0.24, p < 0.05. Magnitude of respiratory rate change in breaths/min not extracted from text (figure only). NO significant changes in HRV or resting heart rate in any group or between groups. No sleep changes.
- Teaching point: the "breathing beats meditation" headline rests on positive affect only; anxiety and negative affect improved equally in all arms, including meditation.
- Quote: "The remote nature of the study limited the monitoring" (limitations section).
- Authors' limitations: remote design limited monitoring of daily adherence; small per-group samples limit power to compare breathwork groups with each other; 4 weeks only, no follow-up; originally exploratory, not pre-registered as a clinical trial.

---

## 4. Jamieson, Mendes, Blackstock & Schmader 2010 - reappraising arousal on the GRE

- Citation: Jamieson, J. P., Mendes, W. B., Blackstock, E., & Schmader, T. (2010). Turning the knots in your stomach into bows: Reappraising arousal improves performance on the GRE. Journal of Experimental Social Psychology, 46(1), 208-212.
- URL fetched: https://dash.harvard.edu/server/api/core/bitstreams/7312037c-5a0d-6bd4-e053-0100007fdf3b/content (author manuscript PDF on Harvard DASH, 14 pages, full text read; landing page https://dash.harvard.edu/handle/1/4214916)
- Tier: read (full text, author manuscript - page numbers may differ from the typeset version)
- Sample: 60 students (31 male, 29 female) planning to take the GRE within 3 months were recruited. Only 28 (57% male) took the real GRE in the window and returned; the analyses (df = 26) are on these 28, implying about 14 per condition (related-samples t has df 13 for reappraisal group). Footnote: about 50% attrition; non-takers had lower GPAs and practiced less, but takers did not differ by condition.
- Design: two lab visits on consecutive days (control-day saliva T0, then practice GRE with saliva T1 baseline and T2 after manipulation); follow-up visit 1-3 months later with the official ETS score report.
- Manipulation gist: both groups were told the study examines arousal and performance. Reappraisal group additionally told that research suggests arousal does not hurt and can even help test performance, so they should not be concerned if anxious, and if anxious "simply remind yourself that your arousal could be helping you do well." Controls got no such message.
- Practice GRE math: reappraisal M = 738.57 (SD 66.43) vs control M = 683.57 (SD 104.63), F(1,26) = 4.35, p = .047, d = .82. Verbal: no difference, F < 1. Appraisal x Section interaction only marginal, F(1,26) = 3.30, p = .081, d = .71.
- Salivary alpha-amylase (sAA, sympathetic marker), T2 minus T1: reappraisal M = 24.86 (SD 37.58) vs control M = -10.66 (SD 35.66), t(26) = 2.57, p = .016, d = 1.01. Within reappraisal group increase from baseline t(13) = 2.49, p = .027. Controls no significant change. Among reappraisal participants, sAA increase correlated with math score r = .57, p = .033. Teaching point: reappraisal did NOT calm the body; arousal went UP and performance improved.
- Real GRE math (ETS report, 1-3 months later): reappraisal M = 770.00 (SD 63.64) vs control M = 705.71 (SD 93.37), F(1,26) = 6.85, p = .015, d = 1.03. Interaction F(1,26) = 5.20, p = .031. Verbal: no effect, F < 1. Effects held with SAT, GPA, coursework and study-time covariates.
- Follow-up self-report: reappraisal participants said arousal helped more (t(26) = 2.53, p = .018), worried less about anxiety (p = .102, not significant), felt less unsure of themselves (t(25) = 2.46, p = .022).
- Quote: "your arousal could be helping you do well" (manipulation script).
- Authors' limitations: the naturalistic follow-up "makes it difficult to isolate mechanisms" - the effect might come from more study time (approach orientation) or from reinterpreting arousal on test day; future research should specify mechanisms. Not stated by authors but worth teaching: final N = 28, about 14 per group, after 50% attrition; verbal showed nothing.

---

## 5. Jamieson, Nock & Mendes 2012 - reappraising arousal in the Trier Social Stress Test

- Citation: Jamieson, J. P., Nock, M. K., & Mendes, W. B. (2012). Mind over matter: Reappraising arousal improves cardiovascular and cognitive responses to stress. Journal of Experimental Psychology: General, 141(3), 417-422. doi:10.1037/a0025719 (online 2011-09-26)
- URL fetched: https://pmc.ncbi.nlm.nih.gov/articles/PMC3410434/ (author manuscript, full text)
- Tier: read (full text)
- Sample: 50 recruited (25 male, 25 female), 1 withdrew, 49 analysed; mean age 21.88. Per-condition n not reported in text. 2 colourblind participants skipped the Stroop, so 47 for attentional bias.
- Conditions (3): (a) reappraisal - told increased arousal is not harmful, stress responses evolved to help us cope, arousal aids performance; (b) ignore-external-cues control - told to look at an "X" to the left of the evaluators (attention redirection, not feeling suppression); (c) no-instruction control.
- Design: Trier Social Stress Test - 5-minute videotaped speech to two evaluators, then 5-minute mental arithmetic (count back by 7 from 996). Evaluators gave negative non-verbal feedback throughout (furrowed brow, crossed arms, frowning).
- Cardiovascular results:
  - Total peripheral resistance (TPR) reactivity LOWER in reappraisal. Omnibus F(2,46) = 4.40, p = .018. vs no-instruction F(1,47) = 7.83, p = .007, d = .81; vs ignore F(1,47) = 4.82, p = .033, d = .63.
  - Cardiac output (CO) reactivity HIGHER in reappraisal. Omnibus F(2,46) = 3.97, p = .026. vs no-instruction F(1,47) = 6.86, p = .012, d = .76; vs ignore F(1,47) = 4.62, p = .037, d = .62.
  - Pre-ejection period (sympathetic activation): no condition effect, F(2,46) = 1.42, p = .252. So arousal was equal across groups; the PATTERN differed (challenge-like: more blood pumped, less vascular constriction).
  - Group means for CO and TPR are only in figures - not read.
- Attentional bias (emotional Stroop, threat-word interference): omnibus F(2,44) = 3.44, p = .040. Reappraisal less biased than ignore, F(1,45) = 6.75, p = .013, d = .77; vs no-instruction marginal, F(1,45) = 3.88, p = .055, d = .58. No speed-accuracy tradeoff. Physiology and bias associated, beta = -.282, p = .036.
- Self-report: resource appraisals higher in reappraisal (M = 5.88 vs 5.11 no-instruction, p = .044; vs 5.00 ignore, p = .022). NO effects on subjective stress, demands, positive or negative affect (all F < 1). Teaching point: people did not FEEL less stressed; their bodies and attention responded differently.
- Quote: "caution must be exercised when making conclusions regarding the causality" (limitations, about physiology-bias link).
- Authors' limitations: direction of the physiology-attention link is unclear (either could drive the other, or a third variable); comparisons with other, including clinical, studies need caution; further work needed. Not stated by authors: about 16 per condition, single student sample.

---

## 2. The claim "one physiological sigh resets stress / calms you in one breath"

### 2a. Where the claim comes from
- Source A: Stanford Medicine Insights news item, "Cyclic sighing can help breathe away anxiety", by Hadley Leggett, 2023-02-09.
  - URL fetched: https://med.stanford.edu/news/insights/2023/02/cyclic-sighing-can-help-breathe-away-anxiety.html
  - Tier: read
  - The page says "After one or two of these deep sighs, you may already feel calmer" - this is the writer's narration, NOT a quoted Spiegel claim and NOT a study finding. Spiegel's own recommendation in the piece is to repeat the sighs for about five minutes for the full effect. Calls it a "preliminary study"; people with moderate to severe psychiatric conditions not included. States N = 111 (paper reports 108 enrolled; 111 is the press figure).
- Source B: Andrew Huberman podcast appearances (Huberman Lab; Jocko Podcast) popularised "one to three" physiological sighs as the fastest real-time way to calm down.
  - URL seen: https://www.bgr.com/science/stanford-neuroscientist-reveals-a-simple-way-to-stop-stress/ (search summary only, not opened) attributes "one to three" repetitions to Huberman on Jocko Willink's podcast. Other summaries say 1-2.
  - Tier: reported (podcast transcript not read; exact count varies across secondary sources).
- Verdict: the "one breath resets stress" form is untraced to any controlled study. The only RCT (Balban 2023, item 1) tested 5 minutes per day for 28 days and measured pre-post change within a 5-minute session, not the effect of a single sigh. The Stanford press line is narration. Tier for the single-sigh efficacy claim: untraced.

### 2b. What Balban 2023 actually shows (see item 1)
- 5 minutes of cyclic sighing per day, 28 days, remote and unsupervised. Positive affect rose more over days than with mindfulness in a mixed-effects model; anxiety and negative affect fell equally in all groups including mindfulness; resting respiratory rate fell more than mindfulness; no HRV or resting heart rate change. Tier: read.

### 2c. Li et al. 2016 - the sigh circuit in rodents
- Citation: Li, P., Janczewski, W. A., Yackle, K., Kam, K., Pagliardini, S., Krasnow, M. A., & Feldman, J. L. (2016). The peptidergic control circuit for sighing. Nature, 530(7590), 293-297. doi:10.1038/nature16964
- URL fetched: https://pmc.ncbi.nlm.nih.gov/articles/PMC4852886 (author manuscript)
- Tier: read (full text via extraction)
- Species: rats (anaesthetised and awake) and mice (wild type, Nmbr and Grpr knockouts, neonatal brainstem slices). No humans.
- Circuit: neuromedin B (Nmb) and gastrin-releasing peptide (Grp) neurons in the retrotrapezoid nucleus / parafacial respiratory group (RTN/pFRG) project to the preBotzinger Complex, where about 200 neurons carry the receptors.
- Baseline rates: sighs occur from several per hour in humans to dozens per hour in rodents; wild-type mice 40 +/- 11 per hour; anaesthetised rats 44 +/- 10 per hour; control rats (ablation study) 24 +/- 1 per hour.
- Blocking: NMBR antagonist in preBotC cut sighing about 50% (transient); GRPR antagonist about 50%; both together severely reduced or eliminated sighing. Nmbr knockout mice 29 +/- 10 per hour; Grpr knockout 22 +/- 9 per hour. Ablating receptor neurons cut sighing about 80% at 3 days and about 95% at 5 days, with normal breathing largely preserved.
- Function: sighs "may preserve lung integrity by reinflating collapsed alveoli" - stated as a classical hypothesis, not tested here.
- Emotion: paper notes sighing increases with emotional and physiological stress, and the circuit may integrate emotional input - not tested. The paper does NOT show sighs reduce stress; it says future work could investigate psychological benefits.
- Quote: "sighing increases in response to emotional and physiological stresses"
- Limitations (as relevant): rodent only; emotional input is speculation.
- Teaching point: Li 2016 explains WHERE sighs are generated in rodent brainstem. It is often cited as if it proved a sigh calms people; it does not. In fact it frames sighing as something stress produces.

---

## 3. Slow-paced breathing physiology

### 3a. Russo, Santarelli & O'Rourke 2017
- Citation: Russo, M. A., Santarelli, D. M., & O'Rourke, D. (2017). The physiological effects of slow breathing in the healthy human. Breathe, 13(4), 298-309. doi:10.1183/20734735.009817
- URL fetched: https://pmc.ncbi.nlm.nih.gov/articles/PMC5709795/ (first ~100k of 128k characters read)
- Tier: read (narrative review, not systematic; no study count given)
- Definition: slow breathing = 4 to 10 breaths/min (0.07-0.16 Hz); typical resting rate 10 to 20 breaths/min.
- Resonance: HRV and respiratory sinus arrhythmia (RSA) peak near 6 breaths/min (0.1 Hz), a cardiorespiratory resonance; resonant frequency varies between individuals.
- Baroreflex: in healthy men, paced breathing at 6/min enhanced baroreflex influence on heart rate and blood pressure; tendency to higher baroreflex sensitivity and HRV amplitude with 1:1 inhale:exhale at about 0.1 Hz.
- Vagal: one study at 8/min reported increased vagal activity and a parasympathetic shift; a sustained shift may need prolonged practice (a 3-month study cited). Sympathetic power did not change significantly in another study. Authors frame the goal as sympathovagal balance, not suppression of the sympathetic system.
- Blood pressure: several studies report lower mean BP during slow breathing, with larger BP and HR oscillations. Slow breathing at about 6/min reduced chemoreflex response to high CO2 and low O2.
- Teaching point: note the review found the 1:1 ratio, not a long exhale, at the HRV peak - the "exhale longer" rule is not what this source supports.
- Quote: "there is a dire need for further research into the area."
- Authors' limitations: most data are from short single sessions in controlled settings; little recording during sustained practice; RSA mechanism (baroreflex vs central) unresolved due to inconsistent methods, heterogeneous populations, confounders and difficulty establishing cause; their "6-10 breaths/min optimised" recommendation is their interpretation, speculative claims italicised in their summary table.

### 3b. Zaccaro et al. 2018
- Citation: Zaccaro, A., Piarulli, A., Laurino, M., Garbella, E., Menicucci, D., Neri, B., & Gemignani, A. (2018). How breath-control can change your life: A systematic review on psycho-physiological correlates of slow breathing. Frontiers in Human Neuroscience, 12, 353. doi:10.3389/fnhum.2018.00353
- URL fetched: https://pmc.ncbi.nlm.nih.gov/articles/PMC6137615/ (first ~100k of 159k characters read)
- Tier: read
- Search: 2,461 abstracts, 158 full texts checked, 15 studies included. Slow breathing defined as under 10 breaths/min.
- Findings: increased HRV and RSA; EEG higher alpha and lower theta power; self-reported more comfort, relaxation and pleasantness, and less anxiety, depression and anger (as extracted from the page; other items may exist in the unread remainder). No meta-analysis - heterogeneity made pooling infeasible.
- Quote: "the lack in scientific literature of a standardized methodology"
- Authors' limitations: no standardised methodology across studies; heterogeneous techniques and participants prevented pooling; only one fMRI study. The extraction also said no included study was longitudinal or an RCT - VERIFY before using; not confirmed on the page by me directly.

### 3c. Laborde et al. 2022 (optional)
- Citation: Laborde, S., Allen, M. S., Borges, U., Dosseville, F., Hosang, T. J., Iskra, M., Mosley, E., Salvotti, C., Spolverato, L., Zammit, N., & Javelle, F. (2022). Effects of voluntary slow breathing on heart rate and heart rate variability: A systematic review and a meta-analysis. Neuroscience & Biobehavioral Reviews, 138, 104711. doi:10.1016/j.neubiorev.2022.104711
- URL: search-result abstract summaries only (repository record https://eprints.bournemouth.ac.uk/38169/ not opened)
- Tier: reported (abstract via search summary)
- 1,842 abstracts screened, 223 studies included (172 during-session, 16 immediately after one session, 49 after multi-session intervention). Vagally-mediated HRV increased during, immediately after one session, and after multi-session interventions.
- Pooled effect sizes NOT read. A secondary site (Physio-pedia) gives Hedges g about 0.14 to 0.32 for after-session effects - untraced to the paper; do not use without reading the full text.

---

## 6. Gross - cognitive reappraisal vs expressive suppression

### 6a. Gross & John 2003
- Citation: Gross, J. J., & John, O. P. (2003). Individual differences in two emotion regulation processes: Implications for affect, relationships, and well-being. Journal of Personality and Social Psychology, 85(2), 348-362. doi:10.1037/0022-3514.85.2.348 (PMID 12916575)
- URL fetched: https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=12916575&rettype=abstract&retmode=text (PubMed abstract)
- Tier: read (abstract)
- Five studies. Study 1 built the measures of habitual reappraisal and suppression (the Emotion Regulation Questionnaire, ERQ). Study 3: reappraisers experience and express more positive and less negative emotion; suppressors express less positive emotion yet experience MORE negative emotion. Study 4: reappraisal linked to better, suppression to worse interpersonal functioning. Study 5: reappraisal related positively, suppression negatively, to well-being.
- Design note (mine): correlational individual-difference studies; habitual use, not a manipulated intervention. Sample sizes not in abstract - not read.
- Quote: "suppressors experience and express lesser positive emotion, yet experience greater negative emotion"
- Limitations: not in abstract; not read.

### 6b. Gross 2002
- Citation: Gross, J. J. (2002). Emotion regulation: Affective, cognitive, and social consequences. Psychophysiology, 39(3), 281-291. doi:10.1017/s0048577201393198 (PMID 12212647)
- URL fetched: same E-utilities endpoint, id=12212647 (PubMed abstract)
- Tier: read (abstract; narrative review)
- Reappraisal acts early (changing how a situation is construed); suppression acts late (inhibiting outward signs of feeling). Reappraisal decreases emotion experience and expression, with no impact on memory. Suppression decreases expression but fails to decrease experience, impairs memory, and increases physiological responding for suppressors and their social partners. Reappraisal is "often more effective than suppression".
- Teaching link: the Jamieson studies are an arousal-specific form of reappraisal - they re-label the body's response rather than the situation.

---

## 7. Ego depletion - the claim and the multilab replication

### 7a. Baumeister et al. 1998 (original claim)
- Citation: Baumeister, R. F., Bratslavsky, E., Muraven, M., & Tice, D. M. (1998). Ego depletion: Is the active self a limited resource? Journal of Personality and Social Psychology, 74(5), 1252-1265. doi:10.1037/0022-3514.74.5.1252 (PMID 9599441)
- URL fetched: https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=9599441&rettype=abstract&retmode=text
- Tier: read (abstract)
- Four experiments. Exp 1: people who forced themselves to eat radishes instead of tempting chocolates quit faster on unsolvable puzzles. Exp 2: a meaningful personal choice reduced persistence similarly. Exp 3: suppressing emotion reduced later anagram performance. Exp 4: a high self-regulation task made people more passive. Claim: volition draws on a common, limited resource. Sample sizes not in abstract - not read.
- Teaching link: note Exp 3 - "suppressing emotion" was one of the depleting tasks, tying ego depletion to the Gross suppression story.

### 7b. Hagger et al. 2016 Registered Replication Report
- Citation: Hagger, M. S., Chatzisarantis, N. L. D., Alberts, H., Anggono, C. O., Batailler, C., Birt, A. R., ... Zwienenberg, M. (2016). A multilab preregistered replication of the ego-depletion effect. Perspectives on Psychological Science, 11(4), 546-573. doi:10.1177/1745691616652873 (PMID 27474142)
- URL fetched: https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=27474142&rettype=abstract&retmode=text
- Tier: read (abstract)
- 23 laboratories (k = 23), total N = 2,141, standardised sequential-task protocol based on Sripada et al. Meta-analytic effect d = 0.04, 95% CI [-0.07, 0.15] - small, CI includes zero.
- Context from abstract: an earlier meta-analysis found a medium-sized effect, but later meta-analyses questioned its size and existence and identified possible bias. (Hagger et al. 2010 earlier meta-analysis d of about 0.62 - reported only, not read here.)
- Quote: "the size of the ego-depletion effect was small with 95% confidence intervals"
- Limitations: not in abstract. Widely discussed caveat (reported, not read): the RRR tested one protocol (a letter-crossing task then a reaction-time task), so defenders argue the specific manipulation may have been weak.

---

## 8. Power poses - teach the disagreement

### 8a. Carney, Cuddy & Yap 2010 (original claims)
- Citation: Carney, D. R., Cuddy, A. J. C., & Yap, A. J. (2010). Power posing: Brief nonverbal displays affect neuroendocrine levels and risk tolerance. Psychological Science, 21(10), 1363-1368. doi:10.1177/0956797610383437 (PMID 20855902)
- URL fetched: https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=20855902&rettype=abstract&retmode=text
- Tier: read (abstract). N = 42 read in Ranehill 2015 and Carney 2016 statement (see below).
- Claims: high-power posers had elevated testosterone, decreased cortisol, more feelings of power and more risk tolerance; low-power posers the opposite. Two 1-minute poses.
- Quote: "embody power and instantly become more powerful" (abstract).

### 8b. Ranehill et al. 2015 (replication)
- Citation: Ranehill, E., Dreber, A., Johannesson, M., Leiberg, S., Sul, S., & Weber, R. A. (2015). Assessing the robustness of power posing: No effect on hormones and risk tolerance in a large sample of men and women. Psychological Science, 26(5), 653-656. doi:10.1177/0956797614553946
- URL fetched: https://www.zne.uzh.ch/dam/jcr:e5fc4c3c-d50e-4aa9-96ab-4389e426d20d/Psychological%20Science-2015-Ranehill-0956797614553946.pdf (full text)
- Tier: read (full text)
- N = 200 (98 women, 102 men); experimenter blind to condition (computer instructions); more than 95% power to detect Carney's effect size. Poses held 3 min each (vs 1 min originally); saliva about 17 min after; added loss-domain risk and willingness to compete. Collected 100, then decided on another 100.
- Results: felt power replicated - mean difference 0.245 on a 4-point scale, 95% CI [0.044, 0.446], t(193) = 2.399, p = .017, d = 0.344. Risk (gain domain) no effect, t(198) = -1.245, p = .215, d = -0.176. Testosterone no effect, t(196) = -1.405, p = .162, d = -0.200. Cortisol no effect, t(196) = -1.101, p = .272, d = -0.157. Neither added behavioural task differed.
- Quote: "power posing affected self-reported feelings of power; however, this did not yield behavioral effects."
- Authors' limitations: protocol differences (longer poses, computer instructions, non-social filler task, no deception cover story) might have omitted a necessary condition; reanalysis restricted to comfortable participants did not change results; "more research is needed to identify the precise conditions".

### 8c. Dana Carney's 2016 statement
- Citation: Carney, D. R. (2016). My position on "Power Poses". Statement posted on her UC Berkeley Haas faculty page (PDF metadata date 2016-10-02).
- URL fetched: https://faculty.haas.berkeley.edu/dana_carney/pdf_My%20position%20on%20power%20poses.pdf
- Tier: read (full text)
- Key points: "I do not believe that 'power pose' effects are real." Since early 2015 evidence mounting; her lab does no research on embodied power-pose effects; she regrets the 2015 summary paper encouraging moderator work she now considers a waste of time and resources.
- Admitted facts about the 2010 study: the data are real; sample size tiny; effects small and "barely there in many cases"; final N = 42 after 5 exclusions; subjects run in chunks (about 25, then 10, then 7, then 5) with the effect checked along the way; for risk-taking the smaller of two p-values (likelihood ratio .05 vs Pearson .052) was reported; a testosterone outlier was held out of hormone analyses only; the self-report DV was p-hacked by choosing among many power questions; experimenters knew the hypothesis; winners of the risk task got an extra $2, so a testosterone rise could be a winning effect; gender not handled properly for testosterone.
- Quote: "The evidence against the existence of power poses is undeniable."

### 8d. Cuddy, Schultz & Fosse 2018 (p-curve response)
- Citation: Cuddy, A. J. C., Schultz, S. J., & Fosse, N. E. (2018). P-curving a more comprehensive body of research on postural feedback reveals clear evidential value for power-posing effects: Reply to Simmons and Simonsohn (2017). Psychological Science, 29(4), 656-666. doi:10.1177/0956797617746749 (PMID 29498906; PubMed has no abstract)
- URLs: https://datacolada.org/66 (fetched - critics' blog, secondary); journal page not opened.
- Tier: reported (via Data Colada and search snippets; paper text not read)
- CSF p-curved 55 studies and claimed evidential value overall, with particularly robust evidential value for effects on emotional and affective states, including felt power. Simmons & Simonsohn (2017) had earlier found no evidential value on 34 studies (which excluded felt power).
- Data Colada response (read on their page): they accept a p-curve of feelings-of-power effects shows evidential value (their own earlier analysis agreed), but decline to treat it as confirming the power-posing hypothesis; they judge CSF's overall analysis invalid (study and test selection rules, four outlier p-values).
- Credé 2019 Meta-Psychology commentary (reported, not read): most included studies did not compare against a neutral pose; any felt-power effect may come mainly from contractive poses making people feel worse rather than expansive poses helping.
- Teaching summary: the hormone and risk claims did not replicate and the first author disowned them; a small felt-power effect is the surviving, still-debated piece.

---

## 9. Stress beliefs - Keller 2012 and Crum 2013

### 9a. Keller et al. 2012
- Citation: Keller, A., Litzelman, K., Wisk, L. E., Maddox, T., Cheng, E. R., Creswell, P. D., & Witt, W. P. (2012). Does the perception that stress affects health matter? The association with health and mortality. Health Psychology, 31(5), 677-684. doi:10.1037/a0026743 (PMID 22201278, PMCID PMC3374921)
- URLs fetched: PubMed abstract via https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=22201278&rettype=abstract&retmode=text and full text https://pmc.ncbi.nlm.nih.gov/articles/PMC3374921/
- Tier: read (abstract and full text)
- Data source: 1998 US National Health Interview Survey linked to National Death Index mortality through 2006-12-31 (about 9 years). Unweighted n = 28,753, representing about 186 million US adults. 2,960 (10.3%) died.
- Measures (paraphrased): amount of stress in past 12 months (a lot / moderate / relatively little / almost none); how much stress affected health in past 12 months (a lot / some / hardly any / none).
- 33.7% perceived stress affected their health a lot or to some extent.
- Headline: those reporting a lot of stress AND that stress affected their health a lot had a 43% increased risk of premature death, HR = 1.43, 95% CI [1.2, 1.7] (full text 1.20-1.71), vs a reference of almost no stress and hardly any or no perceived health effect. People with a lot of stress who did NOT perceive health effects: HR = 0.83 (95% CI 0.6-1.1), not significant.
- Covariates: sociodemographics, smoking, physical activity, chronic conditions, insurance, usual source of care, attempts to reduce stress.
- Design: OBSERVATIONAL (cross-sectional survey exposure, prospective mortality linkage). Not an experiment; beliefs were not manipulated.
- Important fragility: adjusting additionally for self-rated health reduced the interaction HR to 1.18, borderline (p = 0.076) - read in full text. Teach this: the 43% headline shrinks when you control for how sick people already felt.
- Quote: "While this study is unable to establish a causal relationship" (discussion).
- Authors' limitations: cross-sectional, temporal order unknown, differing reference periods; chronic-condition flag may miss prior illness; single self-report, possible misclassification; neuroticism not examined; reverse causality possible (poor health raises both stress and perceived harm); causality not established.

### 9b. Crum, Salovey & Achor 2013
- Citation: Crum, A. J., Salovey, P., & Achor, S. (2013). Rethinking stress: The role of mindsets in determining the stress response. Journal of Personality and Social Psychology, 104(4), 716-733. doi:10.1037/a0031201 (PMID 23437923)
- URL fetched: https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=23437923&rettype=abstract&retmode=text
- Tier: read (abstract)
- Three studies. Study 1: 8-item Stress Mindset Measure (SMM), enhancing vs debilitating beliefs. Study 2: short multimedia film clips framing stress as enhancing vs debilitating shifted stress mindsets. Study 3: a stress-is-enhancing mindset associated with moderate cortisol reactivity and high desire for feedback under stress. Sample sizes and effect sizes not in abstract - not read.
- Quote: "stress mindset is a distinct and meaningful variable in determining the stress response"
- Limitations: not read (abstract only).

---

## Open items / not read
- Balban 2023: mixed-effects coefficients and breaths/min drop are figure-only; not read.
- Zaccaro 2018: claim that no included study was longitudinal or RCT needs a direct check.
- Laborde 2022: pooled effect sizes not read (reported only).
- Cuddy, Schultz & Fosse 2018: paper text not read; tier reported.
- Huberman podcast "one to three sighs": transcript not read; tier reported. Single-sigh efficacy: untraced to any study.
- Gross & John 2003, Baumeister 1998, Crum 2013: sample sizes not read (abstracts only).

## DONE
