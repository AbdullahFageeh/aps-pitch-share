# Arabic QA report (draft for native and clinician review)

Scope: `form-aligned/04-content-calendar-8-weeks.csv`, `glossary/glossary.md`, `carousel-culturally-rooted-care.md`, FAQ and card text in `brand/post_v3.py` and `brand/post_v3_new.py`.
Checks: (1) glossary terms, (2) Modern Standard Arabic, (3) punctuation and mixed direction, (4) meaning vs English.
Line numbers refer to the files on `main` before this branch. For the CSV, line = row (row 1 is the header).
**The PNGs were not re-rendered.** Cards changed in `brand/*.py` (carousel slides 1-4, FAQ 1 and 4, Signal guide card 1, digest 1-3, Peer Minds) still show the old text until someone runs the scripts.
No facts or meanings were changed. `glossary/glossary.md` and `glossary.csv` were regenerated from `glossary/build_glossary.py`, not edited by hand.

| File | Line | Issue | Suggested fix | Applied |
|---|---|---|---|---|
| brand/post_v3.py | 74 | FAQ 1 uses the dialect word «ليش» ("why") and «بالذات» (colloquial). English: "Why MDMA-assisted therapy specifically?" | «لماذا يُدرس العلاج بمساعدة MDMA تحديدًا؟» (same wording as calendar row 23) | Yes (script only, PNG not re-rendered) |
| brand/post_v3.py | 74 | FAQ 4 uses the dialect word «ليش». English: "Why train Arab therapists first?" The Arabic dropped "first". | «لماذا ندرّب معالجين عربًا أولًا؟» (same wording as calendar row 14) | Yes (script only, PNG not re-rendered) |
| brand/post_v3.py, carousel-culturally-rooted-care.md | 64 / 6 | Slide 1 asks about «العلاج المتجذّر في الثقافة» ("treatment"). English and the glossary term say "care" (الرعاية المتجذّرة ثقافيًّا). Slide 5 already says «الرعاية». | «ما هي الرعاية المتجذّرة ثقافيًّا؟» | Yes (script only, PNG not re-rendered) |
| brand/post_v3.py, carousel-culturally-rooted-care.md | 65 / 11 | «العلاج النفسي» is the glossary term for psychotherapy. English is "mental health care". | «كثير من خدمات الرعاية النفسية صُمّمت لثقافات أخرى.» | Yes (script only, PNG not re-rendered) |
| carousel-culturally-rooted-care.md, 04 CSV | 32 / 3 | Caption «علاج يفهم من أنت» ("Care that understands who you are"): same care/treatment mismatch. | «رعاية تفهم من أنت.» | Yes |
| carousel-culturally-rooted-care.md | 19 | Straight quotes "العائلة" in Arabic text. The calendar (row 8) uses «». | «العائلة» | Yes |
| brand/post_v3.py | 67 | The English quotes "family"; the Arabic has no quote marks. | «العائلة» (with the existing no-break space) | Yes (script only, PNG not re-rendered) |
| brand/post_v3.py | 113 | Signal guide card 1: the English says the username ends in 2+ digits; the Arabic omits it. | add «، وينتهي برقمين على الأقل» | Yes (script only, PNG not re-rendered). The card may overflow. Check when re-rendering. |
| brand/post_v3_new.py | 96 | A systematic review is called «دراسة منهجية» (study). The English says "review" (مراجعة). | «شملت مراجعة منهجية 30 ورقة بحثية عن 22 برنامجًا جماعيًا.» | Yes (script only, PNG not re-rendered) |
| 04 CSV | 17 | Same «دراسة منهجية» issue in the caption. | «شملت مراجعة منهجية حديثة 30 ورقة…» | Yes |
| brand/post_v3_new.py, 04 CSV | 90 / 9 | Control groups are called «مجموعات المقارنة». The glossary term for control group is «مجموعة الشاهد», and the same file uses it elsewhere. (A true comparison group in row 17 is correctly «مجموعة مقارنة».) | «مجموعات الشاهد» | Yes |
| brand/post_v3_new.py, 04 CSV | 90 / 9 | Row 9 caption says «أعراض الصدمة» ("trauma symptoms") where the English says "PTSD symptoms". | «أعراض اضطراب ما بعد الصدمة» | Yes (CSV). The card text already says «الأعراض». |
| brand/post_v3_new.py, 04 CSV | 101 / 21 | Same: «أعراض الصدمة» for "PTSD symptoms". | «أعراض اضطراب ما بعد الصدمة» | Yes |
| brand/post_v3_new.py, 04 CSV | 83 / 15 | «المراجعة الأخيرة» = "the latest review". English: "a recent review". | «مراجعة حديثة صنّفت اليقين منخفضًا.» | Yes |
| brand/post_v3_new.py, 04 CSV | 127 / 19 | «متجذّر في الثقافة» does not match the glossary «متجذّر ثقافيًّا». | «دعم متجذّر ثقافيًّا لشباب…» | Yes |
| 04 CSV | 12 | «رابطة AMENA-Psy رابطة نفسية…» repeats «رابطة». English: "AMENA-Psy is a US-based psychology association". | «AMENA-Psy رابطة نفسية مقرّها الولايات المتحدة…» | Yes |
| 04 CSV | 2 | «مصطلح القاموس»: the project's list is the glossary (المسرد), not a dictionary. | «مصطلح المسرد» | Yes |
| 04 CSV | 22, 25 | English placeholder «[link-in-bio URL]» inside Arabic captions. The other rows use «[الرابط في الصفحة التعريفية]». | use the Arabic placeholder | Yes |
| glossary/glossary.md (build_glossary.py) | 110 | Definition «دواء تخدير» is ungrammatical. | «دواء للتخدير» | Yes |
| glossary/glossary.md (build_glossary.py) | 82 | Straight quotes "…" in an Arabic definition. | «شخص يعاني الاكتئاب» | Yes |
| brand/post_v3.py, 04 CSV | 74 / 11 | FAQ 2 «هل هذا مخدر للحفلات؟» uses «مخدّر الحفلات», which the glossary lists under Avoid for ketamine and «مخدرات» as a blanket term. It is the visitor's question, so it may be intended. | APS clinician decides. Option: «هل هذه مادة للترفيه في الحفلات؟» | No (meaning/policy call) |
| glossary, all content | various | PTSD is written «اضطراب ما بعد الصدمة» everywhere. The glossary preferred term is «اضطراب الكرب التالي للرضح» [verify]. The glossary lists the used form as an alternative, and the preferred row is not clinician-checked yet. | Decide once and apply to all files | No |
| glossary, all content | various | «MDMA» is used in Latin letters; the glossary preferred form is «إم دي إم إيه (…)». The alternatives list «MDMA», so this is allowed. | Keep, or add a short note to the glossary | No |
| brand/post_v3_new.py, 04 CSV | 101 / 21 | «الانفصال» for "dissociation" is ambiguous in Arabic (it also means separation). No glossary entry. | Add a glossary term (for example «التفارق» or «الأعراض الانفصالية») and use it. Needs a clinician. | No |
| brand/post_v3.py, brand/post_v3_new.py | 112-117, 90-103 | Mixed numerals: the Signal steps use Arabic-Indic digits (٣.), while captions and cards use Western digits (286, 30, 2026). | Pick one numeral style for all Arabic text | No (style decision) |
| brand/post_v3.py vs 04 CSV | 74 vs 14 | Plural: scripts write «معالجين عرب»; the calendar caption writes «معالجين عربًا». Both are accepted MSA. | Use one form everywhere | No (only the FAQ 4 card was aligned to the calendar) |
| 04 CSV | 4 | Sentence «ودرجة منخفضة في معرفتك بالتواصل المسؤول لا تمنع قبولك؛ فهي تساعدنا…» starts with «و» and is heavy. Meaning is correct. | «حصولك على درجة منخفضة في التواصل المسؤول لا يمنع قبولك؛ فهو يساعدنا على تحديد احتياجات التدريب.» | No (style) |
| 04 CSV | 14, 23 | The GATE notes say "card says «ليش»". After this MR the script is fixed, but the PNGs still show it until re-rendered. | Keep the gate until the PNGs are re-rendered, then remove the note | No |
| glossary/glossary.md | all | All glossary rows still have an empty `clinician_checked` and many [verify]. Nothing in the glossary is approved for public use yet. | Clinician review | No |

Checked and found fine: platform names (واتساب، تيليجرام، سيجنال، ديسكورد), «التكامل» / «حلقة التكامل» / «الميسِّر», the volunteer role names and the count of 9 areas, the privacy card claims vs the English, the disclaimer line, and use of `<bdi>` and no-break spaces around Latin words.

## Decisions by Abdullah (2026-11-16)

| Item | Decision | What was done |
|---|---|---|
| FAQ 1 question | Option A: «لماذا العلاج بمساعدة MDMA؟» (2 lines, clears the eye graphic) | Script, card and calendar row 8 updated. «تحديدًا» was dropped, so the Arabic is slightly broader than the English "specifically"; APS can restore it. |
| FAQ 2 «مخدر للحفلات» | Leave for the APS clinician | Wording kept. [verify] note added to calendar row 4. |
| PTSD term | Keep «اضطراب ما بعد الصدمة» | No change. The glossary's preferred «اضطراب الكرب التالي للرضح» stays [verify] for the clinician. |
| «الانفصال» for dissociation | Leave for the APS clinician | Wording kept. [verify] note added to calendar row 7. |
| Numerals | Western digits | Signal step numbers on the Signal cards (brand/post_v3.py, guides/build_signal.py) changed from Arabic-Indic to Western. Markdown files that still use Arabic-Indic list numbers (Discord kit, onboarding, primer, guides/signal-guide.md) were not changed. |

