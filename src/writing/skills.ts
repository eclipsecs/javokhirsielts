/* Writing Platform: the Task 2 skill lessons (one page each, opened from the Task 2 page).
 * Every model is written for the same question, so students see how the pieces fit one essay.
 * "[[words]]" is highlighted as band 8+ language. */
import type { Fix, Phrase, Step } from './data';

export type Skill = {
  id: string;
  name: string;
  sub: string;
  /** a 3D icon in /img/icons/wr ("wr/skill-…"), or an emoji code from /img/emoji */
  icon: string;
  intro: string;
  formula: Step[];
  /** the model, taken apart by role */
  model: { role: string; text: string }[];
  modelNote?: string;
  /** show the model's word count (it is one continuous piece of writing) */
  count?: boolean;
  lang: Phrase[];
  langTitle?: string;
  upgrades: Fix[];
  traps: string[];
};

export const SKILL_Q = 'Some people believe that university education should be free for everyone. To what extent do you agree or disagree?';

export const SKILLS: Skill[] = [
  {
    id: 'introduction',
    count: true,
    name: 'The introduction',
    sub: 'Two sentences that win the examiner',
    icon: 'wr/skill-introduction',
    intro: 'The introduction has one job: show the examiner that you have understood the question and tell them your answer. Two or three sentences, about 40–50 words. Anything longer steals time from the body paragraphs, where the marks are.',
    formula: [
      { t: 'Sentence 1 · Paraphrase', d: 'Restate the topic in your own words. Change the structure, not just single words, and keep every part of the meaning.' },
      { t: 'Sentence 2 · Thesis', d: 'Give your answer to the exact question asked, and preview your two or three reasons.' },
      { t: 'Optional · Outline', d: 'Only if the thesis does not already preview the body: "This essay will first examine…, before arguing that…"' },
    ],
    model: [
      { role: 'Paraphrase', text: 'It is sometimes argued that [[tertiary education should be funded entirely by the state]].' },
      { role: 'Thesis', text: 'While [[I accept that this would strain public finances]], I largely agree, because it [[widens access for talented students from poorer families]] and [[benefits the economy as a whole]].' },
    ],
    modelNote: 'The examiner already knows the position (largely agree), the concession (cost) and the two body ideas.',
    lang: [
      { p: 'Paraphrasing the topic', ex: 'It is sometimes argued that… · Many people are of the view that… · There is a widespread belief that…' },
      { p: 'Full agreement', ex: 'I wholeheartedly agree with this view, since… and…' },
      { p: 'Partial agreement', ex: 'While I accept that…, I largely agree / disagree, because…' },
      { p: 'Disagreement', ex: 'I firmly reject this idea, as it overlooks… and…' },
      { p: 'Discussion essays', ex: 'Although there are valid arguments on both sides, I side with those who believe… because…' },
      { p: 'Two-part questions', ex: 'This trend is largely driven by…, and in my view it is, on balance, a positive development.' },
    ],
    langTitle: 'Thesis formulas',
    upgrades: [
      { wrong: 'Nowadays, education is a very important topic in the modern world.', right: 'It is sometimes argued that tertiary education should be funded entirely by the state.', why: 'Begin with the topic itself. A general opening sentence earns nothing and wastes 15 words.' },
      { wrong: 'Some people believe that university education should be free for everyone.', right: 'Many people are of the view that no one should have to pay to attend university.', why: 'Copying the question is not counted. Change the structure as well as the words.' },
      { wrong: 'In this essay I will discuss both sides of this issue.', right: 'While this would be costly, I largely agree, because it widens access and strengthens the economy.', why: 'An opinion question needs your opinion in the introduction, not a promise to discuss.' },
    ],
    traps: [
      'Copying whole phrases from the question. The examiner does not count them towards your word total or your vocabulary.',
      'A memorised opening ("In this day and age, … is a hotly debated issue"). Examiners recognise it at once.',
      'No clear position. If the reader cannot answer "What does this writer think?" after the introduction, Task Response suffers.',
      'Giving reasons in detail. Name them in the thesis; develop them in the body.',
    ],
  },
  {
    id: 'paragraph',
    count: true,
    name: 'A fully developed paragraph',
    sub: 'One idea, explained until it convinces',
    icon: 'wr/skill-paragraph',
    intro: 'Band 6 essays list ideas; band 8 essays develop them. A fully developed body paragraph takes one idea and pushes it until the reader is convinced: what it is, why it is true, what it leads to, and a real example. Aim for 80–100 words and five or six sentences.',
    formula: [
      { t: 'Topic sentence', d: 'One clear claim that answers the question. The rest of the paragraph proves this sentence and nothing else.' },
      { t: 'Explain', d: 'Why is it true? Give the reason or the mechanism behind the claim.' },
      { t: 'Extend', d: 'Go one step further: what is the consequence? Who is affected, and how much? This is the step band 6 writers skip.' },
      { t: 'Example', d: 'A specific, believable example: a country, a policy, a type of person, a result.' },
      { t: 'Link back', d: 'One sentence that ties the paragraph to your position on the question.' },
    ],
    model: [
      { role: 'Topic sentence', text: 'The most [[compelling argument]] for free university education is that it [[gives talented students from low-income families a genuine chance]] to study.' },
      { role: 'Explain', text: 'When fees cost thousands of dollars a year, many bright teenagers [[rule out university altogether]], fearing [[decades of debt]].' },
      { role: 'Extend', text: 'As a result, places at top universities [[go disproportionately to wealthier students]], and inequality [[passes from one generation to the next]].' },
      { role: 'Example', text: 'In Germany, [[where public universities have charged no tuition fees since 2014]], a degree is [[a realistic option for students from every background]], not a privilege of the wealthy.' },
      { role: 'Link back', text: 'Free higher education, therefore, [[rewards ability rather than wealth]].' },
    ],
    modelNote: 'One idea, five steps. Notice that the Extend sentence is where the argument becomes convincing.',
    lang: [
      { p: 'Topic sentences', ex: 'The most compelling argument for… is that… · A further reason why… is that… · Perhaps the strongest case against… is…' },
      { p: 'Explaining', ex: 'This is because… · The reason for this is that… · When…, …' },
      { p: 'Extending', ex: 'As a result,… · This, in turn, means that… · Over time, this leads to… · The consequence is that…' },
      { p: 'Exemplifying', ex: 'For instance,… · A clear example of this is… · This can be seen in…' },
      { p: 'Linking back', ex: 'Therefore,… · For this reason,… · This is precisely why…' },
    ],
    langTitle: 'Language for each step',
    upgrades: [
      { wrong: 'Free university is good. It helps poor students. Also it is good for the economy. And students are happier.', right: 'The most compelling argument for free university education is that it gives talented students from low-income families a genuine chance to study.', why: 'Three undeveloped ideas score lower than one developed idea. Choose one and push it.' },
      { wrong: 'This is because it is expensive.', right: 'When tuition fees run into thousands of dollars a year, many bright teenagers rule out university altogether.', why: 'Explain the mechanism: who, how much, what they do as a result.' },
      { wrong: 'So free education is a good idea.', right: 'Free higher education, therefore, rewards ability rather than wealth.', why: 'The link sentence adds a final insight and connects to your position.' },
    ],
    traps: [
      'Listing two or three ideas in one paragraph. Each idea gets a paragraph of its own.',
      'Stopping after the explanation. Without the extension, the paragraph stays at band 6 for Task Response.',
      'An example that is just another general claim ("For example, many people agree").',
      'A topic sentence that does not answer the question, so the paragraph drifts away from it.',
    ],
  },
  {
    id: 'examples',
    name: 'Examples that convince',
    sub: 'Specific, believable, short',
    icon: 'wr/skill-examples',
    intro: 'An example turns a claim into something the reader can picture. It does not need to be a real statistic: examiners do not check facts. It needs to be specific, believable and directly relevant. One strong example per body paragraph is enough.',
    formula: [
      { t: 'Choose the type', d: 'A country or city, a policy, a type of person, a common situation, or your own experience. Pick whichever proves the claim most clearly.' },
      { t: 'Make it specific', d: 'Name the place, the group, the result. "Many countries" is not an example; "Germany" is.' },
      { t: 'Keep it short', d: 'One or two sentences. The example supports the argument; it is not a story.' },
      { t: 'Connect it', d: 'Say what the example shows, so the reader does not have to work it out.' },
    ],
    model: [
      { role: 'Country or policy', text: 'In Germany, [[where public universities have charged no tuition fees since 2014]], cost is rarely the reason a capable student decides not to apply.' },
      { role: 'Type of person', text: 'A gifted student from a rural village, [[whose parents earn a modest income]], may never apply to university if the fees equal several years of family wages.' },
      { role: 'Common situation', text: 'Graduates who [[begin their careers with large loans]] often delay buying a home or starting a family, simply to [[keep up with repayments]].' },
      { role: 'Personal experience', text: 'Several of my own classmates, [[despite excellent grades]], chose to start work at eighteen because their families could not afford tuition.' },
    ],
    modelNote: 'Four kinds of example for the same claim. In an essay you would use only one.',
    lang: [
      { p: 'Introducing', ex: 'For instance,… · For example,… · To illustrate,… · A case in point is…' },
      { p: 'Mid-sentence', ex: '…, such as…, … · …, including… · …, particularly…' },
      { p: 'Showing the point', ex: 'This clearly shows that… · This illustrates how… · This suggests that…' },
      { p: 'Hypothetical', ex: 'Imagine a student who… · If a talented teenager…, they would…' },
    ],
    langTitle: 'Introducing examples',
    upgrades: [
      { wrong: 'For example, many people cannot pay for university.', right: 'A gifted student from a rural village may never apply if the fees equal several years of family wages.', why: '"Many people" is not an example. Give a person or a place the reader can picture.' },
      { wrong: 'For example, 87.3% of students in my country hate tuition fees.', right: 'In many countries where fees have risen sharply, applications from poorer students have fallen.', why: 'An invented precise statistic sounds false. A believable general trend is safer.' },
      { wrong: 'For example, my friend Ali, who is 19 and lives in Tashkent with his parents and two sisters, wanted to…', right: 'Several of my classmates, despite excellent grades, chose to start work at eighteen because of the cost.', why: 'Keep personal examples short and relevant; detail that proves nothing wastes words.' },
    ],
    traps: [
      'Examples that are general claims in disguise ("for example, it is very useful").',
      'Invented statistics with decimal points. They make the writing look less credible, not more.',
      'Long stories. One or two sentences is enough.',
      'Using "for example" for something that is not an example, such as a new reason.',
    ],
  },
  {
    id: 'concession',
    name: 'Concession',
    sub: 'Admit the other side, then win',
    icon: 'wr/skill-concession',
    intro: 'A concession admits that the opposing view has some truth, then shows why your position still stands. It makes you sound fair and mature, which examiners reward under Task Response. It can be a single clause in your thesis or a full paragraph.',
    formula: [
      { t: 'Admit', d: 'State the strongest point against your view, fairly and briefly.' },
      { t: 'Limit', d: 'Show how far it is true: only in some cases, only in the short term, only for some people.' },
      { t: 'Return', d: 'Come back to your position and say why it is still stronger.' },
    ],
    model: [
      { role: 'In the thesis', text: '[[While I accept that]] free tuition would place a heavy burden on public finances, I largely agree with the proposal.' },
      { role: 'Admit', text: 'It is true that [[abolishing fees would cost governments a great deal]], and this money might otherwise be spent on hospitals or schools.' },
      { role: 'Limit', text: 'However, [[this cost is not as great as it first appears]], since graduates typically earn higher salaries and therefore [[pay more in tax over their working lives]].' },
      { role: 'Return', text: '[[On balance]], free university education is better seen as [[a long-term investment]] than as an expense.' },
    ],
    lang: [
      { p: 'One-clause concession', ex: 'While / Although / Even though it is true that…, … · Despite the fact that…, …' },
      { p: 'Admitting', ex: 'It is true that… · Admittedly,… · Granted,… · There is some truth in the claim that…' },
      { p: 'Limiting', ex: 'However,… · Nevertheless,… · That said,… · This is only true to a certain extent, as…' },
      { p: 'Returning', ex: 'On balance,… · Even so,… · Overall, the advantages of… still outweigh…' },
    ],
    langTitle: 'Concession language',
    upgrades: [
      { wrong: 'Some people say it costs a lot. But I disagree.', right: 'Admittedly, abolishing fees would cost governments a great deal. Nevertheless, graduates repay much of this through higher taxes.', why: 'Do not just dismiss the other side; answer it with a reason.' },
      { wrong: 'Although it is expensive, but it is a good idea.', right: 'Although it is expensive, it is a good idea.', why: 'Although and but never go together in one sentence.' },
      { wrong: 'It is true that it is expensive and this is a very big problem for every country.', right: 'It is true that it would be costly, but this cost is not as great as it first appears.', why: 'A concession that grows too strong weakens your own position. Admit, then limit.' },
    ],
    traps: [
      'Conceding so strongly that your own position no longer sounds convincing.',
      '"Although…, but…": a grammar error examiners see constantly.',
      'Changing your position halfway: the concession must end with a return to your view.',
      'Conceding a weak or irrelevant point. Concede the strongest argument against you; that is what makes it persuasive.',
    ],
  },
  {
    id: 'rebuttal',
    name: 'The rebuttal paragraph',
    sub: 'Present the opposing view, then dismantle it',
    icon: 'wr/skill-rebuttal',
    intro: 'A rebuttal goes further than a concession. You give the opposing argument a full, fair hearing, then show exactly why it fails. In an opinion essay, a rebuttal paragraph as your third body paragraph is one of the clearest signs of band 8+ argument.',
    formula: [
      { t: 'Present the opposing view', d: 'State it as its supporters would, at its strongest. A weak version is easy to defeat and convinces no one.' },
      { t: 'Give its reason', d: 'One sentence on why people hold this view.' },
      { t: 'Turn', d: 'However, this argument… overlooks / ignores / exaggerates…' },
      { t: 'Dismantle', d: 'Your counter-argument, with a reason and, ideally, an example.' },
      { t: 'Conclude', d: 'A sentence that shows your position is still the stronger one.' },
    ],
    model: [
      { role: 'Opposing view', text: '[[Opponents of free tuition argue]] that it is unfair to ask all taxpayers to fund degrees that mainly benefit the graduates themselves.' },
      { role: 'Its reason', text: 'In their view, those who will earn higher salaries [[should bear the cost of their own education]].' },
      { role: 'Turn', text: 'However, [[this argument overlooks]] the wider value that graduates create for society.' },
      { role: 'Dismantle', text: 'Doctors, engineers and teachers [[serve the entire community]], and a more educated workforce attracts investment and raises productivity for everyone. Moreover, graduates already [[repay their education many times over]] through the higher taxes they pay throughout their careers.' },
      { role: 'Conclude', text: 'The claim that only students benefit from university is, therefore, [[difficult to sustain]].' },
    ],
    modelNote: 'In a three-body-paragraph opinion essay, this is Body 3: two paragraphs for your side, then this one.',
    lang: [
      { p: 'Presenting the other side', ex: 'Opponents of… argue that… · Critics claim that… · It is often argued that…' },
      { p: 'Turning', ex: 'However, this argument overlooks… · This view fails to take into account… · This reasoning is flawed, because…' },
      { p: 'Dismantling', ex: 'In reality,… · In fact,… · What this ignores is that…' },
      { p: 'Concluding', ex: 'This argument is therefore difficult to sustain. · The claim does not stand up to scrutiny.' },
    ],
    langTitle: 'Rebuttal language',
    upgrades: [
      { wrong: 'Some people think it is unfair, but they are wrong.', right: 'Opponents argue that it is unfair to ask all taxpayers to pay. However, this overlooks the value graduates create for society.', why: 'Saying "they are wrong" proves nothing. Explain what their argument misses.' },
      { wrong: 'Some people say free university is bad because people are lazy.', right: 'Critics claim that free places would attract students with little commitment to their studies.', why: 'Present the opposing view at its strongest and in neutral language.' },
      { wrong: 'On the other hand, there are some disadvantages, such as cost.', right: 'However, this argument exaggerates the cost, since graduates repay much of it through higher taxes.', why: 'A rebuttal answers the objection; it does not simply list it.' },
    ],
    traps: [
      'Presenting the opposing view and forgetting to answer it. The paragraph then argues against you.',
      'A weak, exaggerated version of the other side (a "straw man"). It convinces no one.',
      'Spending more words on the opposing view than on your answer to it. Aim for about 40:60.',
      'Putting the rebuttal first. Build your own case before you answer the other side.',
    ],
  },
  {
    id: 'conclusion',
    count: true,
    name: 'The conclusion',
    sub: 'Close with your answer, nothing new',
    icon: 'wr/skill-conclusion',
    intro: 'The conclusion repeats your answer and sums up why, in new words. Two sentences, 30–45 words. It must match the position in your introduction exactly. A missing conclusion costs marks for Coherence and Cohesion; a new idea in the conclusion costs marks for Task Response.',
    formula: [
      { t: 'Sentence 1 · Restate your position', d: '"In conclusion," then your answer to the question, paraphrased from your thesis.' },
      { t: 'Sentence 2 · Summarise the reasons', d: 'Your main reasons in a few words each, or a final thought that follows directly from them.' },
    ],
    model: [
      { role: 'Restate', text: 'In conclusion, [[although making university free would be costly]], I firmly believe that the benefits [[far outweigh the expense]].' },
      { role: 'Summarise', text: 'By [[opening higher education to talent rather than wealth]] and [[building a more skilled workforce]], it would ultimately [[repay its cost many times over]].' },
    ],
    modelNote: 'Same position as the introduction (largely agree, despite cost), with no new argument.',
    lang: [
      { p: 'Opening', ex: 'In conclusion,… · To conclude,… · To sum up,… (not "In a nutshell" or "All in all": too informal)' },
      { p: 'Restating', ex: 'I firmly believe that… · I remain convinced that… · It is clear that…' },
      { p: 'With a concession', ex: 'Although…, I believe that… · While…, the benefits of… far outweigh…' },
      { p: 'Summarising', ex: 'By… and…, it would… · Given…, … · Since… and…, …' },
    ],
    langTitle: 'Conclusion language',
    upgrades: [
      { wrong: 'In conclusion, there are advantages and disadvantages of free university.', right: 'In conclusion, although free tuition would be costly, I firmly believe its benefits far outweigh the expense.', why: 'An opinion question needs your answer in the conclusion, not a summary of the debate.' },
      { wrong: 'In conclusion, free university is good. Also, it can reduce crime in society.', right: 'In conclusion, I firmly believe free university education is worth its cost, because it rewards talent and strengthens the economy.', why: 'Never introduce a new idea in the conclusion; there is no space to develop it.' },
      { wrong: 'In conclusion, I strongly disagree with free education.', right: 'In conclusion, although…, I firmly believe that the benefits far outweigh the expense.', why: 'If the introduction agreed, the conclusion must agree. A changed position caps Task Response.' },
    ],
    traps: [
      'A new argument or example in the conclusion.',
      'A position that differs from the introduction.',
      'Copying the introduction word for word. Paraphrase it.',
      'Running out of time and leaving no conclusion. Plan to start it by minute 35.',
    ],
  },
  {
    id: 'emphasis',
    name: 'Grammar for emphasis',
    sub: 'Cleft sentences, inversion, fronting',
    icon: 'wr/skill-emphasis',
    intro: 'Band 8+ writers control where the weight of a sentence falls. Emphatic structures put your key idea in the spotlight and show the grammatical range examiners look for. Use two or three in an essay, at the points that matter most. More than that sounds forced.',
    formula: [
      { t: 'It-cleft', d: 'It is… that… · Spotlights one element: It is access, not cost, that should guide this decision.' },
      { t: 'What-cleft', d: 'What… is… · Builds up to the key point: What poorer students need most is the chance to apply.' },
      { t: 'Negative inversion', d: 'Not only… but also · Rarely · Never · Only by…, then auxiliary + subject.' },
      { t: 'Fronting', d: 'Move a word or phrase to the start: Particularly important is…' },
      { t: 'Intensifiers', d: 'by far · far / considerably more · the very · precisely · nothing less than' },
    ],
    model: [
      { role: 'It-cleft', text: '[[It is talent, not family income, that]] should decide who goes to university.' },
      { role: 'What-cleft', text: '[[What many bright students lack is]] not ability but the money to pay for their studies.' },
      { role: 'Not only… but also', text: '[[Not only would free tuition widen access]], [[but it would also]] strengthen the national economy.' },
      { role: 'Only by…', text: '[[Only by removing financial barriers can]] governments ensure genuine equality of opportunity.' },
      { role: 'Rarely / Never', text: '[[Rarely does a single policy]] offer such clear benefits to both individuals and society.' },
      { role: 'Fronting', text: '[[Particularly striking is]] the effect on students from rural areas.' },
      { role: 'Intensifiers', text: 'This is [[by far the most effective]] way to reward ability, and it is [[precisely why]] I support the proposal.' },
    ],
    lang: [
      { p: 'It is… that…', ex: 'It is + the emphasised element + that/who + the rest. It was the 2014 reform that changed this.' },
      { p: 'What… is/was…', ex: 'What + clause + is + the key idea. What matters most is…' },
      { p: 'Not only + inversion', ex: 'Not only does/would/can + subject + verb…, but… also… (inversion in the first half only)' },
      { p: 'Only by / Only when / Only if', ex: 'Only by + -ing + can/will + subject + verb… · Only when…, will…' },
      { p: 'Rarely / Seldom / Never', ex: 'Rarely / Seldom / Never + auxiliary + subject + verb…' },
      { p: 'Under no circumstances', ex: 'Under no circumstances should + subject + verb… (strong, formal)' },
    ],
    langTitle: 'The patterns',
    upgrades: [
      { wrong: 'Not only free tuition helps poor students, but also it helps the economy.', right: 'Not only does free tuition help poorer students, but it also helps the economy.', why: 'After a fronted Not only, invert: Not only + does + subject. Also goes after the subject in the second half.' },
      { wrong: 'Only by removing fees governments can ensure equality.', right: 'Only by removing fees can governments ensure equality.', why: 'Only by… at the start needs inversion: can + subject.' },
      { wrong: 'Talent is very very important for university.', right: 'It is talent, above all, that should decide who goes to university.', why: 'Repeating "very" adds no emphasis. Use structure instead.' },
      { wrong: 'It is that money which is the problem.', right: 'It is money that is the problem. / What is really the problem is money.', why: 'It-cleft: It is + the focus + that + the rest. No extra "that" before the focus.' },
    ],
    traps: [
      'Forgetting the inversion after Not only, Only by, Rarely and Never at the start of a sentence.',
      'Overusing these structures. Two or three per essay, where your argument needs weight.',
      'Using inversion in informal or awkward places, so it sounds memorised.',
      'Emphasis with "very very", capital letters or exclamation marks. None belong in academic writing.',
    ],
  },
];
