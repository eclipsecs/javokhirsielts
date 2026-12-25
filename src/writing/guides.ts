/* Writing Platform: the Task 1 and Task 2 method pages (the lessons themselves live in data.ts) */
import type { Fix, Phrase, Step } from './data';

export type Card = { name: string; words: string; ex: string; note?: string };

/* ------------------------------------------------------------------ Task 1 */

export const PLAN1: Step[] = [
  { t: '0–3 min · Read like an examiner', d: 'What is measured, in which units, over what period? Circle the time frame: it decides your tense.' },
  { t: '3–5 min · Find the big picture', d: 'Pick two or three key features for the overview: the overall trend, the highest and lowest, the one exception.' },
  { t: '5–17 min · Write in four paragraphs', d: 'One-sentence introduction, a two-sentence overview, then two body paragraphs that group the data, not list it.' },
  { t: '17–20 min · Check the numbers', d: 'Every figure must match the chart. Check units, tense, articles and that you have at least 150 words.' },
];

export const PARAPHRASE: Phrase[] = [
  { p: 'The graph shows…', ex: 'The line graph illustrates / compares / gives information about…' },
  { p: 'the number of people', ex: 'how many people · the figure for people' },
  { p: 'the percentage of households', ex: 'the proportion / the share of households' },
  { p: 'the amount of money spent on food', ex: 'spending on food · expenditure on food' },
  { p: 'from 1990 to 2020', ex: 'over a thirty-year period · between 1990 and 2020' },
  { p: 'in three countries', ex: 'in the UK, France and Spain (name them)' },
  { p: 'in different age groups', ex: 'across five age brackets' },
];

export const OVERVIEWS: Phrase[] = [
  { p: 'Trends', ex: 'Overall, car ownership rose significantly over the period, while the use of public transport declined.' },
  { p: 'Ranking', ex: 'Overall, rent was by far the largest expense, whereas leisure accounted for the smallest share.' },
  { p: 'A change of leader', ex: 'Overall, solar power overtook coal to become the main source of energy by the end of the period.' },
  { p: 'Process', ex: 'Overall, the process consists of six stages, beginning with the harvesting of the beans and ending with packaging.' },
  { p: 'Map', ex: 'Overall, the village was transformed from a largely rural area into a busy residential district.' },
];

export const CHANGE: Card[] = [
  { name: 'Going up', words: 'rise · increase · climb · grow · surge · soar · rocket', ex: 'Online sales soared from 5% to 30% of all retail.', note: 'Surge, soar and rocket mean a sudden, very large rise. Save them for one.' },
  { name: 'Going down', words: 'fall · decline · drop · decrease · dip · plunge · plummet', ex: 'Newspaper sales plummeted after 2008.', note: 'Dip is small and temporary; plunge and plummet are dramatic.' },
  { name: 'Stability and turning points', words: 'remain stable · level off · plateau · peak at · bottom out · fluctuate', ex: 'Unemployment peaked at 12% in 2010 before levelling off.', note: 'Peak at + the number. Not "reach a peak of the highest".' },
  { name: 'How much, how fast', words: 'dramatically · sharply · significantly · considerably · steadily · gradually · slightly · marginally', ex: 'The figure rose steadily, then sharply after 2015.', note: 'Match the word to the size of the change. A 2% rise is never "dramatic".' },
  { name: 'Two sentence patterns', words: 'X rose sharply ⇄ There was a sharp rise in X ⇄ X saw a sharp rise', ex: 'Tourism saw a sharp rise, while there was a slight fall in business travel.', note: 'Switching between the verb and the noun pattern is an easy grammar-range win.' },
  { name: 'Comparing', words: 'twice as many as · three times higher than · compared with · whereas · outnumber · the figure for', ex: 'Women outnumbered men in higher education, at 58% compared with 42%.', note: 'Comparisons belong in every Task 1. A list of numbers without them caps Task Achievement.' },
];

export const TENSES: Phrase[] = [
  { p: 'Past dates (1990–2020)', ex: 'Past simple: Sales rose to 2 million in 2005.' },
  { p: 'Future dates (2030, 2050)', ex: 'Prediction: Sales are expected / projected to reach 5 million by 2040.' },
  { p: 'Up to now (2000 to now)', ex: 'Present perfect: Sales have doubled since 2000.' },
  { p: 'No time given', ex: 'Present simple: Men earn more than women in every sector.' },
  { p: 'A process', ex: 'Present passive: The leaves are dried and then crushed.' },
  { p: 'A map, then and now', ex: 'Past passive and present perfect: A car park was built; the forest has been cleared.' },
];

export const UPGRADE1: Fix[] = [
  { wrong: 'The graph shows the information about tourists.', right: 'The line graph compares the number of tourists visiting three countries between 1990 and 2020.', why: 'Name the visual, what it measures, where and when. "The information about" says nothing.' },
  { wrong: 'Car was 40% and bus was 20%.', right: 'Cars accounted for 40% of journeys, twice the figure for buses.', why: 'Accounted for, plus a comparison, turns two numbers into analysis.' },
  { wrong: 'It went up and down.', right: 'The figure fluctuated between 30 and 40 units before levelling off.', why: 'Precise verbs and the range of values.' },
  { wrong: 'The percentage of people using the internet increased from 20% to 80%.', right: 'Internet use quadrupled, rising from a fifth of the population to four in five.', why: 'Multiplication and fractions show control of numbers, not just copying them.' },
  { wrong: 'In conclusion, cars are the most popular.', right: 'Overall, cars remained by far the most popular mode of transport, while cycling saw the most dramatic growth.', why: 'Task 1 needs an overview, not a conclusion. Two features, no numbers.' },
];

export const TRAPS1 = [
  'No overview. It is the single biggest reason for a Task Achievement score of 5.',
  'Giving reasons or opinions. Describe what the chart shows, never why.',
  'Reporting every number. Select and group the key features.',
  'Copying the question in the introduction. Paraphrase it.',
  '"The number of" with uncountable nouns. It is the amount of water, the number of cars.',
  'Under 150 words. You lose marks automatically.',
];

/* ------------------------------------------------------------------ Task 2 */

export const PLAN2: Step[] = [
  { t: '0–5 min · Decode the question', d: 'Which essay type? How many parts must you answer? What is your position? Underline the instruction words.' },
  { t: '5–10 min · Plan three ideas', d: 'Three body paragraphs, each with one main idea and one specific example. Write your thesis sentence now.' },
  { t: '10–35 min · Write five paragraphs', d: 'Introduction (2–3 sentences), three body paragraphs of 80–100 words, and a conclusion that restates your position.' },
  { t: '35–40 min · Check', d: 'Is your position the same from start to finish? Is every part answered? Check articles, plurals, agreement and 250+ words.' },
];

export const THESIS: Phrase[] = [
  { p: 'Opinion: full agreement', ex: 'I strongly agree that…, because it… and…' },
  { p: 'Opinion: partial', ex: 'Although this view has some merit, I believe… largely because…' },
  { p: 'Discussion', ex: 'While some argue that…, I side with those who believe… since…' },
  { p: 'Advantages', ex: 'In my view, the benefits of… far outweigh its drawbacks, chiefly because…' },
  { p: 'Problem–solution', ex: 'This essay argues that… stems mainly from… and that the most effective response is…' },
  { p: 'Two-part question', ex: 'I believe this trend is driven mainly by…, and that it is, on balance, a positive development.' },
];

/** a body paragraph, taken apart: shown like a model answer */
export const PEEL = [
  { role: 'Point', text: 'The most compelling argument for remote work is that it [[boosts productivity]].' },
  { role: 'Explain', text: 'Without long commutes and constant office interruptions, employees can [[devote their full attention]] to demanding tasks, and they often [[work more flexible hours]] that suit their concentration.' },
  { role: 'Example', text: 'Many software companies that [[switched to remote work]] during the pandemic, for instance, reported that projects were completed faster than before.' },
  { role: 'Link', text: 'For this reason, remote work can [[benefit employers]] just as much as their staff.' },
];

export const ANGLES: Card[] = [
  { name: 'Economy', words: 'Who pays? Who earns? Jobs, costs, growth, taxes.', ex: 'Tourism creates jobs but inflates property prices for locals.' },
  { name: 'Society', words: 'Families, communities, equality, culture.', ex: 'Online shopping weakens the social life of high streets.' },
  { name: 'Health', words: 'Physical and mental well-being, healthcare costs.', ex: 'Long screen time is linked to poor sleep in teenagers.' },
  { name: 'Environment', words: 'Pollution, resources, climate, wildlife.', ex: 'Fast fashion produces vast amounts of textile waste.' },
  { name: 'Education', words: 'Skills, opportunities, the next generation.', ex: 'Free university education widens access for poorer students.' },
  { name: 'Technology', words: 'Speed, convenience, automation, dependence.', ex: 'Automation removes routine jobs but creates technical ones.' },
  { name: 'Government', words: 'Laws, funding, responsibility, public services.', ex: 'Taxes on sugary drinks can change eating habits.' },
  { name: 'The individual', words: 'Freedom, choice, personal responsibility.', ex: 'People should be free to choose risky hobbies.' },
];

export const UPGRADE2: Fix[] = [
  { wrong: 'Nowadays, technology is very important for people.', right: 'Technology now shapes almost every aspect of daily life, from how we work to how we form relationships.', why: 'Replace an empty opener with a specific, arguable statement.' },
  { wrong: 'In my opinion, I think that it is good.', right: 'I firmly believe that this development is largely positive.', why: '"In my opinion, I think" says the same thing twice; "good" is too vague.' },
  { wrong: 'Government should do something about pollution.', right: 'Governments should impose stricter emission limits on heavy industry and invest in public transport.', why: 'Name the action. Vague solutions score low for Task Response.' },
  { wrong: 'For example, a lot of people get sick.', right: 'In cities with heavy traffic, for instance, asthma rates among children are noticeably higher.', why: 'An example must be specific enough to picture.' },
  { wrong: 'In conclusion, there are good and bad sides.', right: 'In conclusion, while remote work poses real challenges, its benefits for productivity and well-being are, on balance, more significant.', why: 'The conclusion repeats your position, not the fact that a debate exists.' },
];

export const TRAPS2 = [
  'Not answering every part of the question. Task Response is capped at 5 or 6.',
  'A position that is unclear or changes halfway through the essay.',
  'Memorised openings such as "This is a highly debatable issue in the contemporary world". Examiners discount them.',
  'Listing three ideas in one paragraph instead of developing one.',
  'Overgeneralising: "everyone", "always", "nobody". Use most, often, many.',
  'Starting every sentence with Firstly, Moreover, Furthermore. Linkers should feel natural, not mechanical.',
  'Answering a similar question you practised instead of the one on the paper.',
];

export const SAMPLES = [
  'Some people believe that university education should be free for everyone. To what extent do you agree or disagree?',
  'Some people think children should start school at a very early age, while others believe they should begin at seven. Discuss both views and give your own opinion.',
  'More and more people are working from home. Do the advantages of this outweigh the disadvantages?',
  'Traffic congestion is becoming a serious problem in many cities. What are the causes, and what measures can be taken to solve it?',
  'Many people now prefer to shop online rather than in stores. Why is this? Is it a positive or negative development?',
];
