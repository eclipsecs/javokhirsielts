/**
 * Content of the Writing Platform: lessons and model answers for Task 1 and Task 2,
 * topic collocations, and linking and grammar for band 7+.
 *
 * In a model answer, [[words]] marks band 8+ language: it is shown highlighted.
 */

export type Para = { role: string; text: string };
export type Model = {
  q: string;
  /** a chart's figures, shown as a table under the question */
  data?: { head: string[]; rows: (string | number)[][]; note?: string };
  /** for maps and processes: what the picture shows, as short lines */
  picture?: { label: string; items: string[] }[];
  paras: Para[];
};
export type Step = { t: string; d: string };
export type Phrase = { p: string; ex: string };

export type Task1Lesson = {
  id: string; name: string; sub: string; hue: number;
  /** a cover for the road: the picture, and the colour of the text written on it */
  cover?: [string, string];
  intro: string; steps: Step[]; language: Phrase[]; traps: string[]; model: Model;
};
export type Task2Lesson = {
  id: string; name: string; sub: string; hue: number;
  cover?: [string, string];
  intro: string; spot: string[]; position: string; steps: Step[]; tips: string[]; model: Model;
};
export type Criterion = { code: string; name: string; what: string; b7: string; b9: string };

/* ================================================================ TASK 1 */

export const TASK1: Task1Lesson[] = [
  {
    id: 'line', name: 'Line graph', sub: 'Change over time', hue: 212, cover: ['/img/posters/w-line-graph.webp?v=3', '#fff'],
    intro: 'A line graph shows how one or more things change over a period of time. The examiner wants to see that you can spot the big trends, compare the lines, and support what you say with the right figures, not that you can read out every number.',
    steps: [
      { t: 'Introduction', d: 'One sentence that paraphrases the task: what is measured, where, and over which period. Never copy the question word for word.' },
      { t: 'Overview', d: 'Two sentences on the main trends: what rose, what fell, which line was highest. No numbers here. Without an overview you cannot score above band 5 for Task Achievement.' },
      { t: 'Body 1', d: 'The start of the period, or the first group of lines. Give the key figures and compare them.' },
      { t: 'Body 2', d: 'What happened next: the biggest changes, crossing points and the final figures.' },
    ],
    language: [
      { p: 'rose steadily / sharply / dramatically', ex: 'Internet use rose sharply between 2010 and 2015.' },
      { p: 'a gradual decline in', ex: 'There was a gradual decline in the time spent reading.' },
      { p: 'peaked at / reached a peak of', ex: 'The figure peaked at 21 hours in 2020.' },
      { p: 'levelled off / remained stable at', ex: 'Reading levelled off at four hours after 2015.' },
      { p: 'overtook / surpassed', ex: 'Internet use overtook television in around 2013.' },
      { p: 'almost halved / doubled / tripled', ex: 'Television viewing almost halved over the period.' },
    ],
    traps: [
      'Describing every year one by one. Group the data and describe the trend instead.',
      'Giving your opinion or a reason for the change. Task 1 only reports what the graph shows.',
      'Forgetting the units: hours, per cent, millions.',
    ],
    model: {
      q: 'The line graph shows the average number of hours per week that people in one country spent on three leisure activities between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      data: {
        head: ['Hours per week', '2000', '2005', '2010', '2015', '2020'],
        rows: [['Watching television', 18, 17, 15, 12, 10], ['Using the internet', 2, 5, 10, 16, 21], ['Reading', 6, 6, 5, 4, 4]],
      },
      paras: [
        { role: 'Introduction', text: 'The line graph compares how many hours per week people in one country devoted to three leisure activities (watching television, using the internet and reading) over the two decades [[from 2000 to 2020]].' },
        { role: 'Overview', text: 'Overall, internet use [[grew dramatically]] and [[overtook]] television to become the most time-consuming pastime, whereas both television and reading declined. Reading remained the least popular activity [[throughout the period]].' },
        { role: 'Body 1', text: 'In 2000, television [[dominated]] leisure time at 18 hours per week, [[roughly three times]] the figure for reading (6 hours) and nine times that for the internet (just 2 hours). Over the following twenty years, however, television viewing [[fell steadily]], [[almost halving]] to 10 hours by 2020.' },
        { role: 'Body 2', text: 'Internet use [[followed the opposite trajectory]]. After a modest rise to 5 hours in 2005, it doubled to 10 hours in 2010 and continued to climb sharply, [[surpassing]] television in around 2013 before [[reaching a peak of]] 21 hours at the end of the period. Reading, by contrast, changed only [[marginally]], slipping from 6 to 4 hours, with the figure [[levelling off]] after 2015.' },
      ],
    },
  },
  {
    id: 'bar', name: 'Bar chart', sub: 'Compare categories', hue: 198, cover: ['/img/posters/w-bar-chart.webp?v=3', '#fff'],
    intro: 'A bar chart compares categories, sometimes at two or more points in time. Your job is to rank them, find the biggest and smallest, and show what changed. Group similar bars together rather than describing them one at a time.',
    steps: [
      { t: 'Introduction', d: 'Paraphrase what is compared, in which groups and in which years.' },
      { t: 'Overview', d: 'The biggest category, the biggest change, and anything that stayed the same.' },
      { t: 'Body 1', d: 'The first year, or the first group of categories, ranked from highest to lowest with figures.' },
      { t: 'Body 2', d: 'The second year, or the other categories: what rose, what fell, and by how much.' },
    ],
    language: [
      { p: 'by far the most popular', ex: 'University halls were by far the most popular choice.' },
      { p: 'came second / was followed by', ex: 'Shared flats came second at 30%.' },
      { p: 'a mere / only', ex: 'Private studios attracted a mere 5%.' },
      { p: 'fell by a third / rose by ten points', ex: 'The share of students in halls fell by a third.' },
      { p: 'the picture had changed considerably', ex: 'A decade later, the picture had changed considerably.' },
      { p: 'dipped slightly / edged up', ex: 'The proportion living with family dipped slightly.' },
    ],
    traps: [
      'Confusing "per cent" and "percentage points": a rise from 30% to 38% is eight percentage points.',
      'Describing the bars in the order they appear instead of grouping them by size or by trend.',
      'Leaving out the smallest category: it is often a key feature.',
    ],
    model: {
      q: 'The bar chart shows the percentage of students at one university who lived in four types of accommodation in 2010 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      data: {
        head: ['% of students', '2010', '2020'],
        rows: [['University halls', '45%', '30%'], ['Shared rented flat', '30%', '38%'], ['Living with family', '20%', '17%'], ['Private studio', '5%', '15%']],
      },
      paras: [
        { role: 'Introduction', text: 'The bar chart illustrates [[the proportion of]] students at one university who lived in four types of accommodation in 2010 and 2020.' },
        { role: 'Overview', text: 'Overall, university halls [[lost their position]] as the most common choice to shared rented flats, while private studios saw [[the most striking growth]]. Living with family remained [[a minority option]] in both years, attracting no more than a fifth of students.' },
        { role: 'Body 1', text: 'In 2010, almost half of all students (45%) lived in university halls, making this [[by far the most popular arrangement]]. Shared flats came second at 30%, [[followed by]] family homes at 20%, while private studios attracted [[a mere]] 5%.' },
        { role: 'Body 2', text: 'A decade later, [[the picture had changed considerably]]. The share of students in halls [[fell by a third]] to 30%, whereas shared flats rose to 38% and became the leading option. The most dramatic change, however, was in private studios, whose share [[tripled]] to 15%. The proportion living with family, [[by contrast]], [[dipped only slightly]], to 17%.' },
      ],
    },
  },
  {
    id: 'pie', name: 'Pie chart', sub: 'Parts of a whole', hue: 226, cover: ['/img/posters/w-pie-chart.webp?v=3', '#fff'],
    intro: 'A pie chart shows how a whole is divided into parts. Fractions are your best friend here: "a quarter", "just over a third" and "almost half" sound far more natural than a list of percentages.',
    steps: [
      { t: 'Introduction', d: 'Paraphrase what the whole is (spending, energy, time) and the years or groups.' },
      { t: 'Overview', d: 'The largest and smallest segments, and the biggest shift between the charts.' },
      { t: 'Body 1', d: 'The first chart: the main segments, largest first, with fractions and figures.' },
      { t: 'Body 2', d: 'The second chart: compare it with the first, segment by segment.' },
    ],
    language: [
      { p: 'accounted for / made up', ex: 'Food accounted for just over a third of spending.' },
      { p: 'a quarter / a fifth / almost half', ex: 'Housing took up a quarter of the budget.' },
      { p: 'the largest share of', ex: 'Housing made up the largest share of spending in 2020.' },
      { p: 'X and Y respectively', ex: 'Transport and entertainment rose to 17% and 13% respectively.' },
      { p: 'the share devoted to', ex: 'The share devoted to food fell to a fifth.' },
      { p: 'the pattern had shifted markedly', ex: 'By 2020, the pattern had shifted markedly.' },
    ],
    traps: [
      'Writing "the percentage of food": write "the percentage of income spent on food".',
      'Treating two pie charts as two separate essays. Compare them.',
      'Using the same verb every time: vary "accounted for", "made up", "comprised".',
    ],
    model: {
      q: 'The pie charts show how an average household in one country spent its income in 1990 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      data: {
        head: ['Share of spending', '1990', '2020'],
        rows: [['Housing', '25%', '38%'], ['Food', '35%', '20%'], ['Transport', '15%', '17%'], ['Entertainment', '10%', '13%'], ['Other', '15%', '12%']],
      },
      paras: [
        { role: 'Introduction', text: 'The two pie charts compare the way an average household in one country divided its spending among five categories in 1990 and 2020.' },
        { role: 'Overview', text: 'Overall, housing [[replaced food as the largest expense]] over the thirty-year period, while the remaining categories changed [[comparatively little]], with transport and entertainment gaining slightly in importance.' },
        { role: 'Body 1', text: 'In 1990, food [[accounted for the biggest share]] of household spending, at [[just over a third]] (35%). Housing was the second-largest item, at [[a quarter of the budget]], followed by transport and other expenses, at 15% each. Entertainment [[made up the smallest portion]], at only 10%.' },
        { role: 'Body 2', text: 'By 2020, [[the pattern had shifted markedly]]. Spending on housing climbed to 38%, making it the dominant expense, whereas [[the share devoted to]] food fell to a fifth (20%). Transport and entertainment both [[edged up]], to 17% and 13% [[respectively]], while other expenses dropped slightly to 12%, becoming the smallest category. [[In other words]], households in 2020 spent almost twice as much of their income on housing as on food.' },
      ],
    },
  },
  {
    id: 'table', name: 'Table', sub: 'Lots of numbers', hue: 240, cover: ['/img/posters/w-table.webp?v=3', '#fff'],
    intro: 'A table gives you many numbers and no picture, so selecting is the real skill. Look for the highest and lowest values, the biggest changes and any exceptions, and leave the rest out.',
    steps: [
      { t: 'Introduction', d: 'Paraphrase every column the table measures, with its units.' },
      { t: 'Overview', d: 'The general trend across the rows, plus the most notable row.' },
      { t: 'Body 1', d: 'The leaders: the largest values and how they changed.' },
      { t: 'Body 2', d: 'The rest, including any exception and the second measure (here, length of stay).' },
    ],
    language: [
      { p: 'every city saw an increase', ex: 'Every city attracted more visitors in 2023 than in 2015.' },
      { p: 'soared by / rose only marginally', ex: "Istanbul's figure soared by over 8 million." },
      { p: 'edged past / overtook', ex: 'Istanbul edged past London as the most visited city.' },
      { p: 'by far the fewest', ex: 'Samarkand received by far the fewest tourists.' },
      { p: 'in relative terms', ex: 'It was the sharpest rise in relative terms.' },
      { p: 'as for', ex: 'As for length of stay, visitors spent seven nights in Tokyo.' },
    ],
    traps: [
      'Trying to mention every cell. Select the figures that prove your overview.',
      'Ignoring one of the columns: the examiner checks that you covered every measure.',
      'Mixing up "the number of" (countable) and "the amount of" (uncountable).',
    ],
    model: {
      q: 'The table shows the number of international tourists visiting five cities in 2015 and 2023, and the average length of their stay in 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      data: {
        head: ['City', 'Tourists 2015 (millions)', 'Tourists 2023 (millions)', 'Average stay 2023 (nights)'],
        rows: [['London', 18.6, 19.2, 6], ['Dubai', 14.2, 17.2, 4], ['Istanbul', 12.0, 20.2, 5], ['Tokyo', 9.0, 14.5, 7], ['Samarkand', 0.8, 2.4, 3]],
        note: 'Figures made up for practice.',
      },
      paras: [
        { role: 'Introduction', text: 'The table compares the number of international visitors, in millions, to five cities in 2015 and 2023, [[together with]] the average number of nights tourists stayed in 2023.' },
        { role: 'Overview', text: 'Overall, every city attracted more visitors in 2023 than in 2015, with Istanbul [[recording the greatest increase]] and overtaking London as the most visited destination. Visitors to Tokyo [[tended to]] stay the longest.' },
        { role: 'Body 1', text: 'In 2015, London was [[the leading destination]] with 18.6 million arrivals, ahead of Dubai (14.2 million) and Istanbul (12 million). By 2023, however, Istanbul\'s figure [[had soared]] by over 8 million to 20.2 million, [[edging past]] London, whose total [[rose only marginally]] to 19.2 million. Dubai and Tokyo also saw solid growth, to 17.2 million and 14.5 million respectively.' },
        { role: 'Body 2', text: 'Although Samarkand received [[by far the fewest]] tourists, its visitor numbers tripled from 0.8 million to 2.4 million, the sharpest rise [[in relative terms]]. [[As for]] length of stay, tourists spent an average of seven nights in Tokyo and six in London, [[compared with]] only three in Samarkand, the shortest stay of the five.' },
      ],
    },
  },
  {
    id: 'map', name: 'Map', sub: 'Then and now', hue: 186, cover: ['/img/posters/w-map.webp?v=3', '#fff'],
    intro: 'Map tasks show how a place changed. There are no numbers, so the marks come from accurate language of place (north of, alongside, in the centre) and of change, mostly in the passive: was built, has been replaced, was extended.',
    steps: [
      { t: 'Introduction', d: 'Paraphrase the place and the two dates.' },
      { t: 'Overview', d: 'The general direction of change: more developed, more residential, better transport.' },
      { t: 'Body 1', d: 'The first map: what was where.' },
      { t: 'Body 2', d: 'The second map: what was added, removed, extended or replaced.' },
    ],
    language: [
      { p: 'has been replaced by / has made way for', ex: 'The farmland has made way for a housing estate.' },
      { p: 'was constructed / has been built', ex: 'A new bridge has been built across the river.' },
      { p: 'was extended / expanded', ex: 'The school has been extended to twice its size.' },
      { p: 'was cleared to make room for', ex: 'Part of the forest was cleared to make room for a supermarket.' },
      { p: 'to the north of / along / in the centre', ex: 'A cycle path runs along the southern riverbank.' },
      { p: 'transformed from … into …', ex: 'The village has been transformed from a rural settlement into a suburb.' },
    ],
    traps: [
      'Using active verbs ("they built a bridge"). Who did it is unknown: use the passive.',
      'Mixing tenses. Use the past for the old map and the present perfect for "today".',
      'Forgetting directions. Say where each change happened.',
    ],
    model: {
      q: 'The maps show the village of Riverside in 2000 and today. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      picture: [
        { label: 'Riverside in 2000', items: ['Farmland north of the river', 'A few houses along the main road, which runs east to west', 'A small school in the centre', 'A large forest on the eastern edge'] },
        { label: 'Riverside today', items: ['A housing estate where the farmland was', 'A bridge across the river', 'The school, twice as large', 'A cycle path along the southern riverbank', 'A supermarket and car park where part of the forest was'] },
      ],
      paras: [
        { role: 'Introduction', text: 'The two maps illustrate the changes that took place in the village of Riverside between 2000 and the present day.' },
        { role: 'Overview', text: 'Overall, the village [[has been transformed from]] a quiet rural settlement [[into]] a more developed residential area, with much of its farmland and woodland replaced by housing and services, and with [[improved transport links]].' },
        { role: 'Body 1', text: 'In 2000, the area [[north of the river]] consisted entirely of farmland, while the village itself lay to the south, where [[a handful of]] houses [[lined]] the main road running from east to west. A small school stood [[in the centre]], and a large forest covered the eastern edge of the village.' },
        { role: 'Body 2', text: 'Today, the farmland [[has made way for]] a housing estate, which is now connected to the village by a new bridge across the river. The school [[has been extended]] to roughly twice its original size, and a cycle path [[has been built]] along the southern riverbank. The most significant change, however, is in the east, where part of the forest [[has been cleared to make room for]] a supermarket and its car park.' },
      ],
    },
  },
  {
    id: 'process', name: 'Process', sub: 'Step by step', hue: 170, cover: ['/img/posters/w-process.webp?v=3', '#fff'],
    intro: 'A process diagram shows how something is made or how something works, stage by stage. Count the stages, say where it starts and ends, and use sequencing words and the passive to walk the reader through it.',
    steps: [
      { t: 'Introduction', d: 'Paraphrase what the process produces or does.' },
      { t: 'Overview', d: 'How many stages, where it begins and ends, and whether it is a cycle.' },
      { t: 'Body 1', d: 'The first half of the stages, in order.' },
      { t: 'Body 2', d: 'The second half, to the end product.' },
    ],
    language: [
      { p: 'to begin with / first of all', ex: 'To begin with, used bottles are collected.' },
      { p: 'once / after being', ex: 'Once clean, the bottles are crushed.' },
      { p: 'are then / subsequently', ex: 'The bottles are subsequently filled with drinks.' },
      { p: 'known as', ex: 'They are crushed into small fragments, known as cullet.' },
      { p: 'before being', ex: 'They are sorted by colour before being washed.' },
      { p: 'the process starts once more', ex: 'Finally, the bottles are returned and the process starts once more.' },
    ],
    traps: [
      'Writing "Firstly, secondly, thirdly" for every stage. Vary the sequencers.',
      'Using the active voice: a process is about what is done, not who does it.',
      'Skipping a stage. Every arrow on the diagram should appear in your answer.',
    ],
    model: {
      q: 'The diagram shows how glass bottles are recycled. Summarise the information by selecting and reporting the main features.',
      picture: [
        { label: 'The stages', items: ['Used bottles collected from bottle banks', 'Taken by lorry to a recycling plant', 'Sorted by colour: clear, green, brown', 'Washed', 'Crushed into small pieces (cullet)', 'Melted in a furnace at 1,500°C', 'Moulded into new bottles', 'Filled and delivered to shops, then back to bottle banks'] },
      ],
      paras: [
        { role: 'Introduction', text: 'The diagram illustrates [[the process by which]] used glass bottles are recycled to make new ones.' },
        { role: 'Overview', text: 'Overall, the process [[is cyclical and consists of]] eight stages, beginning with the collection of used bottles and ending with new bottles being delivered to shops, from where the cycle begins again.' },
        { role: 'Body 1', text: '[[To begin with]], used bottles are collected from special bottle banks and transported by lorry to a recycling plant. There, they are sorted [[according to]] their colour (clear, green or brown) [[before being washed]] thoroughly to remove labels and any remaining dirt.' },
        { role: 'Body 2', text: '[[Once clean]], the bottles are crushed into small fragments, [[known as]] cullet, which are then melted in a furnace at a temperature of around 1,500°C. The molten glass is poured into moulds to form new bottles, which are [[subsequently]] filled with drinks and delivered to shops. Finally, once consumers have used the bottles, they are returned to bottle banks and [[the process starts once more]].' },
      ],
    },
  },
];

/* ================================================================ TASK 2 */

export const TASK2: Task2Lesson[] = [
  {
    id: 'opinion', name: 'Opinion', sub: 'Agree or disagree', hue: 214, cover: ['/img/posters/w-opinion.webp?v=3', '#fff'],
    intro: 'An opinion essay asks how far you agree with a statement. Band 7+ needs a clear position from the first paragraph to the last. Sitting on the fence ("there are good points on both sides") is the most common reason for a low Task Response score.',
    spot: ['To what extent do you agree or disagree?', 'Do you agree or disagree?', 'Is this a positive or negative development?'],
    position: 'Choose a side, or "largely agree", and state it in the introduction. Every body paragraph then supports it, and the third answers the other side and shows why it is weaker.',
    steps: [
      { t: 'Introduction', d: 'Paraphrase the statement, then give your position in one clear sentence.' },
      { t: 'Body 1', d: 'Your strongest reason, explained and supported with an example.' },
      { t: 'Body 2', d: 'Your second reason, with a different kind of support.' },
      { t: 'Body 3 · Rebuttal', d: 'The opposing view in fairness, then why it does not change your mind.' },
      { t: 'Conclusion', d: 'Restate your position in new words and sum up your two reasons. No new ideas.' },
    ],
    tips: [
      'Put your position in the introduction and repeat it in the conclusion, in the same direction.',
      'One idea per paragraph, explained fully, beats three ideas listed.',
      'Use real-world examples, but never invent statistics.',
    ],
    model: {
      q: 'Some people believe that university education should be free for all students. To what extent do you agree or disagree?',
      paras: [
        { role: 'Introduction', text: 'In many countries, the cost of a degree has risen so sharply that higher education is increasingly seen as [[a privilege of the wealthy]]. Some argue that universities should therefore charge no fees at all. I [[largely agree]] with this view, as free tuition widens opportunity and benefits society as a whole, although I accept that it must be funded responsibly.' },
        { role: 'Body 1', text: '[[The most compelling argument]] for free university education is that it allows talent, [[rather than]] family income, to determine who succeeds. When fees are high, bright students from low-income households are often [[deterred from]] applying, not because they lack ability but because they fear years of debt. Abolishing tuition removes this barrier and creates [[a genuinely level playing field]]. Germany, for instance, abolished tuition fees at its public universities in 2014 and has kept higher education open to students from all backgrounds.' },
        { role: 'Body 2', text: 'Free higher education also [[pays for itself in the long run]]. Graduates typically earn more, and therefore pay more tax, over their working lives than non-graduates. A better-educated workforce also attracts investment, drives innovation and reduces dependence on welfare. [[Seen in this light]], public spending on universities is less a cost than [[an investment in the nation\'s future prosperity]].' },
        { role: 'Body 3 · Rebuttal', text: 'Critics argue that free tuition [[places an unfair burden on]] taxpayers, many of whom never attended university themselves. This concern is understandable, [[yet it overlooks the fact that]] society as a whole benefits from the doctors, engineers and teachers that universities produce. Moreover, the cost can be controlled by linking free places to academic performance or to degrees [[in areas of national need]], ensuring that public money is spent wisely.' },
        { role: 'Conclusion', text: 'In conclusion, I firmly believe that university education should be free, since doing so rewards ability rather than wealth and strengthens the economy. [[Provided that]] the system is carefully managed, the advantages [[clearly outweigh]] the costs.' },
      ],
    },
  },
  {
    id: 'discussion', name: 'Discussion', sub: 'Both views + yours', hue: 200, cover: ['/img/posters/w-discussion.webp?v=3', '#fff'],
    intro: 'A discussion essay gives two opposing views. You must explain both fairly and then give your own opinion. Many candidates forget the opinion, or hide it in the last sentence: band 7+ needs it stated clearly in the introduction too.',
    spot: ['Discuss both views and give your own opinion.', 'Some people think…, while others believe…'],
    position: 'Say in the introduction which view you support. Body 1 explains the view you disagree with, Body 2 the view you hold, and Body 3 gives your own reasoning and answers the first view.',
    steps: [
      { t: 'Introduction', d: 'Paraphrase both views and state which one you support.' },
      { t: 'Body 1', d: 'The first view, explained fairly as other people see it.' },
      { t: 'Body 2', d: 'The second view, explained just as fully.' },
      { t: 'Body 3 · Your view', d: 'Why you side with one view, and why the other view\'s main argument is weaker.' },
      { t: 'Conclusion', d: 'Both views in one sentence, then your opinion again.' },
    ],
    tips: [
      'Use "Those who…argue that…" and "Supporters of…claim…" to show these are not yet your views.',
      'Give both views equal space: a one-line paragraph for the other side looks unbalanced.',
      'Your opinion can agree with one side, or take a balanced middle position, but it must be clear.',
    ],
    model: {
      q: 'Some people think that children should begin learning a foreign language at primary school, while others believe it is better to start at secondary school. Discuss both views and give your own opinion.',
      paras: [
        { role: 'Introduction', text: 'There is [[ongoing debate]] about the ideal age at which children should start learning a foreign language. While some argue that it is more effective to wait until secondary school, I believe that the benefits of an early start are [[considerably greater]].' },
        { role: 'Body 1', text: '[[Those in favour of]] a later start argue that older children are [[better equipped to]] learn a language systematically. By the age of eleven or twelve, students have [[a firm grasp of]] their mother tongue and can understand grammatical concepts, which allows them to make faster progress in a shorter time. Furthermore, delaying foreign language study frees up time in the primary curriculum for essential skills such as literacy and numeracy, which [[form the foundation of]] all later learning.' },
        { role: 'Body 2', text: 'On the other hand, there are strong reasons to introduce languages earlier. Young children are naturally uninhibited and tend to imitate sounds without self-consciousness, so they often develop more [[native-like pronunciation]] than teenagers. Learning a language from an early age also gives them more years of exposure, and [[it is this cumulative practice]], rather than intensive study later on, [[that leads to genuine fluency]].' },
        { role: 'Body 3 · Your view', text: 'In my view, the argument that early language learning takes time away from core subjects is [[unconvincing]]. Learning a second language trains children to notice patterns, switch between ways of thinking and concentrate for longer, so it can [[enhance rather than hinder]] their other studies. [[Provided that]] lessons are short, playful and taught by qualified teachers, primary school pupils can enjoy a foreign language [[without any sacrifice to]] their other subjects.' },
        { role: 'Conclusion', text: 'In conclusion, although older students can learn grammar more efficiently, I am convinced that starting at primary school is the better option, as it gives children more time, better pronunciation and [[broader cognitive benefits]].' },
      ],
    },
  },
  {
    id: 'advantages', name: 'Advantages', sub: 'Outweigh or not', hue: 230, cover: ['/img/posters/w-advantages.webp?v=3', '#fff'],
    intro: 'This essay asks about the advantages and disadvantages of a trend. Read the question carefully: "Do the advantages outweigh the disadvantages?" needs a judgement, while "Discuss the advantages and disadvantages" needs both sides only.',
    spot: ['Do the advantages outweigh the disadvantages?', 'What are the advantages and disadvantages?', 'Is this a positive or negative development?'],
    position: 'If the question asks which outweighs, say so in the introduction. Spend two paragraphs on the stronger side, and the third on the weaker side, showing why it matters less.',
    steps: [
      { t: 'Introduction', d: 'Paraphrase the trend and give your judgement: the advantages outweigh, or not.' },
      { t: 'Body 1', d: 'The first advantage (or disadvantage, if that is the stronger side).' },
      { t: 'Body 2', d: 'A second advantage of a different kind: for society, the economy, the environment.' },
      { t: 'Body 3 · Weaker side', d: 'The other side, admitted honestly, then why it is outweighed or can be solved.' },
      { t: 'Conclusion', d: 'Your judgement again, with the main reason.' },
    ],
    tips: [
      'Start Body 3 with a concession: "Admittedly…" or "It is true that…".',
      'Show impact: say who benefits and how, not just that something is "good".',
      'Avoid listing five advantages in one paragraph. Develop two.',
    ],
    model: {
      q: 'Nowadays, more and more people work from home rather than in an office. Do the advantages of this development outweigh the disadvantages?',
      paras: [
        { role: 'Introduction', text: 'With the spread of fast internet and video-conferencing tools, working from home has become [[common practice]] in many professions. Although this trend has some drawbacks, I believe that its advantages are [[far more significant]].' },
        { role: 'Body 1', text: 'The most obvious benefit of remote work is the time and money it saves. Without a daily commute, employees can [[reclaim an hour or more]] each day, which they can devote to rest, exercise or their families. Parents, for example, can be at home when their children return from school. This improved [[work–life balance]] tends to make staff healthier and more motivated, which [[in turn]] boosts their productivity.' },
        { role: 'Body 2', text: 'Remote working also benefits employers and society more widely. Companies can [[cut the cost of]] renting large offices and recruit talented people [[regardless of]] where they live, which widens the pool of candidates considerably. Meanwhile, fewer cars on the road during rush hour means less [[traffic congestion]] and lower [[carbon emissions]], a significant gain at a time when cities are struggling with pollution.' },
        { role: 'Body 3 · Weaker side', text: '[[Admittedly]], working from home can leave employees feeling isolated, and it may [[blur the line between]] their professional and personal lives. Collaboration can also suffer when colleagues never meet face to face. However, these problems can [[largely be solved]] by hybrid arrangements, in which staff spend one or two days a week in the office, and by setting clear limits on working hours, so that employees can [[switch off]] at the end of the day.' },
        { role: 'Conclusion', text: 'In conclusion, while remote work [[poses some challenges]] for communication and wellbeing, these can be managed effectively. Overall, the savings in time, money and environmental harm make this [[a largely positive development]].' },
      ],
    },
  },
  {
    id: 'problem', name: 'Problem–solution', sub: 'Causes and fixes', hue: 190, cover: ['/img/posters/w-problem.webp?v=3', '#fff'],
    intro: 'This essay asks you to explain a problem and propose solutions. The best answers link each solution to a cause, so the reader can see why it would work. Vague solutions ("the government should do something") score low.',
    spot: ['What are the causes of this problem, and what measures could be taken?', 'What problems does this cause? How can they be solved?'],
    position: 'There is no opinion to give, but you still need a clear thesis: name the main causes and the main solutions in the introduction.',
    steps: [
      { t: 'Introduction', d: 'Paraphrase the problem and name the causes and solutions you will discuss.' },
      { t: 'Body 1', d: 'The first cause, explained with an example.' },
      { t: 'Body 2', d: 'The second cause.' },
      { t: 'Body 3 · Solutions', d: 'Practical measures, each one matched to a cause, with who should act.' },
      { t: 'Conclusion', d: 'The causes and solutions in one or two sentences.' },
    ],
    tips: [
      'Answer exactly what is asked: "causes" and "problems" are different questions.',
      'Make solutions specific: who should do what, and how it helps.',
      'A real example of a solution that worked elsewhere is strong support.',
    ],
    model: {
      q: 'In many cities, traffic congestion is becoming a serious problem. What are the causes of this problem, and what measures could be taken to solve it?',
      paras: [
        { role: 'Introduction', text: 'Traffic congestion has become [[a daily frustration]] for residents of cities around the world. This essay will argue that the problem [[stems mainly from]] rising car ownership and poor urban planning, and that it can be tackled by investing in public transport and discouraging unnecessary car use.' },
        { role: 'Body 1', text: '[[The primary cause]] of congestion is [[the sheer number of]] private vehicles. As incomes rise, more families can afford a car, which is often regarded as [[a symbol of status]] as well as a convenience. In many fast-growing cities, the number of cars has risen far faster than new roads can be built. Since most cars carry only one or two passengers, roads quickly become overloaded, particularly during rush hours.' },
        { role: 'Body 2', text: 'A second cause is inadequate planning. In many cities, homes, offices and schools are located far apart, forcing people to travel long distances every day. Where public transport is unreliable or overcrowded, residents [[have little choice but to]] drive, which further [[adds to the gridlock]].' },
        { role: 'Body 3 · Solutions', text: 'The most effective solution is to make public transport [[a genuinely attractive alternative]]. Governments should invest in frequent, affordable metro and bus services, along with dedicated bus lanes so that public transport is faster than driving. [[At the same time]], measures such as [[congestion charges]] in city centres, as introduced in London and Stockholm, can discourage non-essential car journeys and fund further improvements. Encouraging companies to offer [[flexible working hours]] would also spread journeys more evenly across the day.' },
        { role: 'Conclusion', text: 'In conclusion, congestion is caused largely by growing car ownership and poorly planned cities. A combination of better public transport and [[financial disincentives]] for drivers offers the most realistic way to [[free up urban roads]].' },
      ],
    },
  },
  {
    id: 'two-part', name: 'Two-part question', sub: 'Answer both', hue: 222, cover: ['/img/posters/w-two-part.webp?v=3', '#fff'],
    intro: 'A two-part question asks two direct questions, often "why" and "is it positive or negative". You must answer both, and answer them fully. Ignoring or underdeveloping one part caps Task Response at band 5 or 6.',
    spot: ['Why is this the case? Is this a positive or negative development?', 'What are the reasons? What can be done?'],
    position: 'Answer both questions briefly in the introduction, so the examiner knows your answers from the start. Then give each question its own paragraph or two.',
    steps: [
      { t: 'Introduction', d: 'Paraphrase the situation, then a short answer to each question.' },
      { t: 'Body 1', d: 'Question one, fully answered with reasons and examples.' },
      { t: 'Body 2', d: 'Question two: your answer and main reason.' },
      { t: 'Body 3 · Rebuttal', d: 'The opposite answer to question two, and why yours is stronger.' },
      { t: 'Conclusion', d: 'Both answers again, briefly.' },
    ],
    tips: [
      'Underline both questions before you plan, and tick each one off as you write.',
      'Use the question\'s key words in your topic sentences so the examiner sees each answer.',
      'Keep the answers in the same order as the questions.',
    ],
    model: {
      q: 'Many people today spend a lot of time on social media. Why is this the case? Is this a positive or negative development?',
      paras: [
        { role: 'Introduction', text: 'Social media platforms now [[occupy several hours]] of many people\'s day. This is largely because they are designed to be addictive and satisfy our need for connection; however, I believe that the overall effect of this trend is more negative than positive.' },
        { role: 'Body 1', text: 'The main reason people spend so much time on social media is that the platforms are [[deliberately engineered]] to hold their attention. Endless scrolling, notifications and personalised recommendations keep users returning, often without their noticing how long they have been online. In addition, social media [[meets a genuine human need]]: it allows people to stay in touch with friends, follow the news and share their lives instantly.' },
        { role: 'Body 2', text: 'Nevertheless, excessive use has [[serious drawbacks]]. Spending hours each day on these platforms reduces the time available for sleep, study and face-to-face relationships. Moreover, constant comparison with the carefully edited lives of others can [[damage self-esteem]], particularly among teenagers, and has been linked to [[rising levels of anxiety]].' },
        { role: 'Body 3 · Rebuttal', text: 'Supporters argue that social media has [[democratised information]] and given ordinary people a voice. [[While this is true]], the same platforms also spread misinformation [[at an alarming speed]], and the benefits of staying connected can be enjoyed in far less time than most users actually spend online. [[In other words]], the problem lies not with social media itself but with the excessive amount of time people devote to it.' },
        { role: 'Conclusion', text: 'In conclusion, people spend a great deal of time on social media because it is both addictive by design and socially rewarding. However, since this habit harms people\'s wellbeing and productivity, I consider it [[a largely negative development]].' },
      ],
    },
  },
];

/* ================================================================ MARKING */

const CC: Criterion = { code: 'CC', name: 'Coherence and Cohesion', what: 'How clearly your ideas are organised and connected: paragraphs, order, linking words and referencing.', b7: 'Logical order with clear progression; a clear central topic in each paragraph; linking words used well, with only occasional over- or under-use.', b9: 'Cohesion is so natural that it attracts no attention; paragraphing is skilful throughout.' };
const LR: Criterion = { code: 'LR', name: 'Lexical Resource', what: 'The range and accuracy of your vocabulary: collocations, less common words, spelling and word formation.', b7: 'Enough range to be flexible and precise; some less common words and collocations, with an awareness of style; occasional errors.', b9: 'A wide range used naturally and precisely; errors are extremely rare, such as a slip.' };
const GRA: Criterion = { code: 'GRA', name: 'Grammatical Range and Accuracy', what: 'The variety of your sentence structures and how accurately you use them.', b7: 'A variety of complex structures; frequent error-free sentences; good control, with a few errors that do not affect meaning.', b9: 'A wide range of structures used with full flexibility and accuracy; rare minor slips only.' };

export const MARK1: Criterion[] = [
  { code: 'TA', name: 'Task Achievement', what: 'Whether you report the key features accurately, give a clear overview and support it with the right figures, in at least 150 words.', b7: 'All requirements covered; a clear overview of the main trends or differences; key features presented and highlighted, though they could be extended.', b9: 'Fully satisfies all requirements; a fully developed response with every key feature clearly selected and illustrated.' },
  CC, LR, GRA,
];
export const MARK2: Criterion[] = [
  { code: 'TR', name: 'Task Response', what: 'Whether you answer every part of the question with a clear position, and develop your ideas with explanation and examples, in at least 250 words.', b7: 'Every part of the task addressed; a clear position throughout; main ideas extended and supported, though some may over-generalise.', b9: 'Every part fully addressed; a fully developed position; ideas relevant, fully extended and well supported.' },
  CC, LR, GRA,
];

/* ================================================================ VOCABULARY */

export type Theme = { id: string; name: string; items: { c: string; m: string; ex: string }[] };

export const VOCAB: Theme[] = [
  { id: 'education', name: 'Education', items: [
    { c: 'acquire knowledge', m: 'gain knowledge through study or experience', ex: 'Students acquire knowledge more effectively when they apply it to real problems.' },
    { c: 'rote learning', m: 'memorising without understanding', ex: 'Rote learning may help pupils pass exams, but it rarely develops independent thought.' },
    { c: 'a well-rounded education', m: 'one that develops many skills, not only academic ones', ex: 'A well-rounded education includes art, music and sport as well as academic subjects.' },
    { c: 'tuition fees', m: 'money paid for teaching at a university or college', ex: 'Rising tuition fees deter many talented students from applying to university.' },
    { c: 'foster critical thinking', m: 'encourage people to analyse and question', ex: 'Debate classes foster critical thinking by making students defend their views.' },
    { c: 'academic performance', m: 'how well a student does in their studies', ex: 'Poor sleep can seriously affect academic performance.' },
    { c: 'lifelong learning', m: 'continuing to learn throughout adult life', ex: 'In a fast-changing economy, lifelong learning is no longer optional.' },
    { c: 'bridge the gap', m: 'reduce the difference between two groups', ex: 'Free online courses can help bridge the gap between rich and poor students.' },
  ] },
  { id: 'technology', name: 'Technology', items: [
    { c: 'technological advances', m: 'new developments in technology', ex: 'Technological advances have transformed the way we communicate.' },
    { c: 'become reliant on', m: 'depend on something too much', ex: 'Many people have become reliant on their phones for even simple calculations.' },
    { c: 'automate routine jobs', m: 'make machines do repetitive work', ex: 'As companies automate routine jobs, workers will need to retrain.' },
    { c: 'a double-edged sword', m: 'something with both good and bad effects', ex: 'Social media is a double-edged sword: it connects people but also spreads misinformation.' },
    { c: 'invade privacy', m: 'intrude into people\'s private lives', ex: 'Facial recognition cameras may invade the privacy of ordinary citizens.' },
    { c: 'digital literacy', m: 'the ability to use and judge digital information', ex: 'Schools should teach digital literacy so that pupils can judge what they read online.' },
    { c: 'screen time', m: 'time spent looking at screens', ex: 'Many doctors advise parents to limit their children\'s screen time.' },
    { c: 'the digital divide', m: 'the gap between those with and without technology', ex: 'The digital divide leaves rural communities at a serious disadvantage.' },
  ] },
  { id: 'environment', name: 'Environment', items: [
    { c: 'carbon emissions', m: 'carbon dioxide released into the air', ex: 'Aviation is a major source of carbon emissions.' },
    { c: 'renewable energy sources', m: 'energy that does not run out, such as solar or wind', ex: 'Governments should invest more heavily in renewable energy sources.' },
    { c: 'pose a threat to', m: 'be a danger to', ex: 'Plastic waste poses a serious threat to marine life.' },
    { c: 'deplete natural resources', m: 'use them up', ex: 'Overconsumption is rapidly depleting the planet\'s natural resources.' },
    { c: 'take drastic measures', m: 'act strongly and quickly', ex: 'Unless we take drastic measures now, the damage may become irreversible.' },
    { c: 'an environmentally friendly alternative', m: 'an option that harms nature less', ex: 'Cycling is an environmentally friendly alternative to driving.' },
    { c: 'raise awareness', m: 'make people know and care about something', ex: 'Campaigns in schools can raise awareness of the need to recycle.' },
    { c: 'irreversible damage', m: 'harm that cannot be undone', ex: 'Deforestation causes irreversible damage to ecosystems.' },
  ] },
  { id: 'health', name: 'Health', items: [
    { c: 'a sedentary lifestyle', m: 'a life with very little physical activity', ex: 'A sedentary lifestyle increases the risk of heart disease.' },
    { c: 'a balanced diet', m: 'food of the right kinds in the right amounts', ex: 'A balanced diet should include plenty of fruit and vegetables.' },
    { c: 'preventive measures', m: 'actions that stop illness before it starts', ex: 'Preventive measures such as vaccination cost far less than treatment.' },
    { c: 'life expectancy', m: 'how long people are expected to live', ex: 'Life expectancy has risen steadily thanks to medical advances.' },
    { c: 'put a strain on', m: 'create pressure on', ex: 'An ageing population puts considerable strain on the healthcare system.' },
    { c: 'mental wellbeing', m: 'psychological health', ex: 'Regular exercise benefits mental wellbeing as well as physical health.' },
    { c: 'junk food', m: 'unhealthy food high in fat, salt or sugar', ex: 'Taxing junk food could encourage healthier eating habits.' },
    { c: 'access to healthcare', m: 'the ability to get medical treatment', ex: 'Access to healthcare should not depend on a person\'s income.' },
  ] },
  { id: 'work', name: 'Work', items: [
    { c: 'job satisfaction', m: 'how much people enjoy their work', ex: 'Many people value job satisfaction more highly than a large salary.' },
    { c: 'work–life balance', m: 'a healthy split between work and personal life', ex: 'Flexible hours help employees maintain a healthy work–life balance.' },
    { c: 'career prospects', m: 'chances of success in a career', ex: 'A degree in engineering offers excellent career prospects.' },
    { c: 'job security', m: 'confidence that you will keep your job', ex: 'In the gig economy, job security has become increasingly rare.' },
    { c: 'climb the career ladder', m: 'get promoted to higher positions', ex: 'Ambitious graduates often move abroad to climb the career ladder faster.' },
    { c: 'a skilled workforce', m: 'workers with useful training', ex: 'A skilled workforce attracts foreign investment.' },
    { c: 'the unemployment rate', m: 'the percentage of people without work', ex: 'The government aims to reduce the unemployment rate among young people.' },
    { c: 'burn out', m: 'become exhausted from overwork', ex: 'Employees who regularly work excessive hours are likely to burn out.' },
  ] },
  { id: 'crime', name: 'Crime', items: [
    { c: 'commit a crime', m: 'do something illegal', ex: 'Teenagers with nothing to do may be more tempted to commit crimes.' },
    { c: 'act as a deterrent', m: 'discourage people from doing something', ex: 'Many argue that long prison sentences act as a deterrent to crime.' },
    { c: 'reoffend', m: 'commit a crime again after punishment', ex: 'Education programmes in prison make inmates less likely to reoffend.' },
    { c: 'rehabilitate offenders', m: 'help criminals return to normal life', ex: 'The aim of prison should be to rehabilitate offenders, not simply to punish them.' },
    { c: 'impose a harsher penalty', m: 'give a more severe punishment', ex: 'Some people want the courts to impose harsher penalties for dangerous driving.' },
    { c: 'the root causes of crime', m: 'the deep reasons behind it', ex: 'Poverty and lack of education are often seen as the root causes of crime.' },
    { c: 'law-abiding citizens', m: 'people who obey the law', ex: 'Most law-abiding citizens support a visible police presence.' },
    { c: 'juvenile delinquency', m: 'crime committed by young people', ex: 'Youth clubs can help prevent juvenile delinquency.' },
  ] },
  { id: 'government', name: 'Government', items: [
    { c: 'allocate funds', m: 'decide to spend money on something', ex: 'The government should allocate more funds to public transport.' },
    { c: 'public spending', m: 'money spent by the government', ex: 'Cuts in public spending often hit the poorest hardest.' },
    { c: 'implement a policy', m: 'put a plan into action', ex: 'It is far easier to announce a policy than to implement it.' },
    { c: 'social inequality', m: 'unfair differences between groups in society', ex: 'Free education is one of the best tools for reducing social inequality.' },
    { c: 'a safety net', m: 'support for people in difficulty', ex: 'The welfare system provides a safety net for those who lose their jobs.' },
    { c: 'raise taxes', m: 'increase taxes', ex: 'Governments may have to raise taxes to fund pensions.' },
    { c: 'civic responsibility', m: 'duties people have to their community', ex: 'Volunteering teaches young people a sense of civic responsibility.' },
    { c: 'an ageing population', m: 'a population with a growing share of old people', ex: 'An ageing population poses challenges for many developed countries.' },
  ] },
  { id: 'globalisation', name: 'Globalisation', items: [
    { c: 'cultural identity', m: 'the sense of belonging to a culture', ex: 'Globalisation may weaken people\'s sense of cultural identity.' },
    { c: 'preserve traditions', m: 'keep old customs alive', ex: 'Local festivals help communities preserve their traditions.' },
    { c: 'multinational corporations', m: 'companies that operate in many countries', ex: 'Multinational corporations create jobs but can drive small businesses out of the market.' },
    { c: 'cultural exchange', m: 'sharing ideas and customs between cultures', ex: 'International student programmes encourage cultural exchange.' },
    { c: 'the global economy', m: 'the world\'s economies seen as one system', ex: 'The global economy has become more interconnected than ever.' },
    { c: 'a melting pot', m: 'a place where many cultures mix', ex: 'Large cities such as London have become a melting pot of cultures.' },
    { c: 'mass tourism', m: 'tourism by very large numbers of people', ex: 'Mass tourism can damage historic sites.' },
    { c: 'cultural homogenisation', m: 'cultures becoming the same', ex: 'Some fear that globalisation will lead to cultural homogenisation.' },
  ] },
];

/* ================================================================ LINKING AND GRAMMAR */

export type LinkGroup = { name: string; words: string; ex: string; note?: string };
export const LINKS: LinkGroup[] = [
  { name: 'Adding an idea', words: 'Furthermore · Moreover · In addition · Not only… but also', ex: 'Remote work saves time. Moreover, it reduces traffic congestion.', note: 'Use these to add a point of equal weight, not to start every sentence.' },
  { name: 'Contrast', words: 'However · Nevertheless · Whereas · While · On the other hand', ex: 'Internet use rose sharply, whereas reading declined.', note: '"However" starts a sentence and takes a comma. "Whereas" joins two clauses in one sentence.' },
  { name: 'Concession', words: 'Admittedly · Although · Even though · Despite / In spite of', ex: 'Despite the high cost, free tuition pays for itself in the long run.', note: '"Despite" is followed by a noun or -ing form, never by a full clause.' },
  { name: 'Cause and effect', words: 'As a result · Consequently · Therefore · owing to · This leads to', ex: 'Fees have risen sharply. As a result, fewer poorer students apply.', note: '"Owing to" and "due to" take a noun: owing to rising fees.' },
  { name: 'Giving examples', words: 'For instance · For example · such as · A case in point is', ex: 'A case in point is Germany, which abolished tuition fees in 2014.', note: '"Such as" introduces examples inside a sentence: cities such as London.' },
  { name: 'Clarifying', words: 'In other words · That is to say · To put it simply', ex: 'In other words, the problem lies in how long people spend online.' },
  { name: 'Concluding', words: 'In conclusion · To sum up · Overall', ex: 'In conclusion, the advantages clearly outweigh the drawbacks.', note: '"Overall" begins a Task 1 overview. Avoid "In a nutshell" and "All in all": they are too informal.' },
];

export type Structure = { name: string; pattern: string; ex: string; use: string };
export const GRAMMAR: Structure[] = [
  { name: 'Relative clauses', pattern: 'noun + which / who / whose / where …', ex: 'Germany, which abolished fees in 2014, is a useful example.', use: 'Add information without starting a new sentence. Commas mark extra, non-essential information.' },
  { name: 'Conditionals', pattern: 'If + past, would + verb · Unless … · Provided that …', ex: 'Provided that the system is well managed, free tuition can work.', use: 'Discuss results and conditions. "Provided that" and "Unless" are a step above plain "if".' },
  { name: 'The passive', pattern: 'be + past participle', ex: 'The bottles are sorted by colour before being washed.', use: 'Essential for processes and maps, and for sounding objective: "It is often argued that…".' },
  { name: 'Participle clauses', pattern: '-ing / -ed clause + main clause', ex: 'Seen in this light, education is an investment rather than a cost.', use: 'Join two ideas concisely. Check the subject of both parts is the same.' },
  { name: 'Cleft sentences', pattern: 'It is … that … · What … is …', ex: 'It is this cumulative practice that leads to genuine fluency.', use: 'Emphasise the key point of a paragraph.' },
  { name: 'Inversion', pattern: 'Not only + auxiliary + subject … · Only by … can …', ex: 'Not only does remote work save time, but it also cuts emissions.', use: 'Use once in an essay for emphasis. More than that sounds forced.' },
  { name: 'Hedging', pattern: 'may · tend to · is likely to · arguably', ex: 'Long working hours are likely to harm productivity.', use: 'Avoid over-generalising ("all young people…"), which Task Response penalises.' },
  { name: 'Nominalisation', pattern: 'verb or adjective → noun phrase', ex: 'The rise in car ownership has led to the growth of congestion.', use: 'Turn actions into nouns to sound academic and pack more meaning into a sentence.' },
];

export type Fix = { wrong: string; right: string; why: string };
export const ERRORS: Fix[] = [
  { wrong: 'In nowadays, people use phones a lot.', right: 'Nowadays, people use their phones a great deal.', why: '"Nowadays" never takes "in". "A lot" is informal.' },
  { wrong: 'The most of people agree.', right: 'Most people agree.', why: 'Use "most people", or "most of the people" for a specific group.' },
  { wrong: 'They gave me many advices and informations.', right: 'They gave me a lot of advice and information.', why: 'Advice, information, research, knowledge and equipment are uncountable.' },
  { wrong: 'Scientists made a research on this.', right: 'Scientists conducted research into this.', why: 'We do or conduct research, into or on a topic.' },
  { wrong: 'Despite it is expensive, many people buy it.', right: 'Although it is expensive, many people buy it.', why: '"Despite" needs a noun: despite the high price.' },
  { wrong: 'This problem effects young people.', right: 'This problem affects young people.', why: '"Affect" is the verb; "effect" is usually the noun.' },
  { wrong: 'People should be more responsible about environment.', right: 'People should take more responsibility for the environment.', why: '"The environment" needs "the". Responsible for, not about.' },
  { wrong: 'The number of tourists increased from 2015 to 2023 year.', right: 'The number of tourists increased between 2015 and 2023.', why: 'Do not add "year" after a date. "Between… and…" is more natural.' },
  { wrong: 'I think that this is good thing.', right: 'I believe this is a positive development.', why: 'Singular countable nouns need an article. Be more precise than "good".' },
  { wrong: 'Firstly, … Secondly, … Thirdly, … Fourthly, …', right: 'The main reason… A second factor… Finally, …', why: 'Mechanical linking caps Coherence and Cohesion at band 6.' },
];

/* ================================================================ HOME */

export const CHECKLIST = [
  { e: 'wr/pencil', t: 'Answer every part', d: 'Underline each question before you plan' },
  { e: 'wr/compass', t: 'Take a clear position', d: 'In the introduction and the conclusion' },
  { e: 'wr/scales', t: 'One idea per paragraph', d: 'Explain it, then support it' },
  { e: 'wr/pie', t: 'Write a Task 1 overview', d: 'No overview, no band 6+' },
  { e: 'wr/hourglass', t: 'Leave five minutes', d: 'To check articles, plurals and spelling' },
  { e: 'wr/clock', t: 'Task 2 first', d: 'It is worth twice as many marks' },
];
