/*
 * The Task 2 question decoder. It reads a question the way an examiner does:
 * 1. split it into sentences and keep only the instruction (the questions and commands
 *    at the end), so words in the topic statement ("solve", "benefit") can't change the type;
 * 2. cut the instruction into the separate things it asks, and name each one;
 * 3. decide the essay type from those parts together.
 */

export type Kind = 'opinion' | 'discussion' | 'advantages' | 'problem' | 'two-part';
export type Role = 'position' | 'views' | 'balance' | 'causes' | 'problems' | 'effects' | 'solutions' | 'question';
export type Part = { text: string; role: Role };
export type Decoded = {
  /** the topic statement, before the instruction */
  statement: string;
  /** the instruction, as written */
  instruction: string;
  parts: Part[];
  kind?: Kind;
  /** a short warning for questions that need care */
  note?: string;
};

export const ROLE_LABEL: Record<Role, string> = {
  position: 'Give your position',
  views: 'Explain both views, then give yours',
  balance: 'Weigh the advantages against the disadvantages',
  causes: 'Explain the causes or reasons',
  problems: 'Explain the problems',
  effects: 'Explain the effects',
  solutions: 'Suggest solutions',
  question: 'Answer this question directly',
};

// sentences that ask for something: a question, a command, or the stock instruction phrases
const COMMAND = /^(discuss|give|explain|describe|suggest|outline|evaluate|consider|analy[sz]e|state|compare|identify|present|write|say|justify|support)\b/i;
const ASKS = /\b(your (own )?(opinion|view|answer|ideas?)|in your opinion|do you (agree|think|believe)|to what extent)\b/i;
// stock lines that add nothing to the task
const BOILER = /^(give (specific |some |clear )?reasons (for|to support) your (answers?|opinion|view|choice)|(and |you should )?(include|use) (any )?(relevant|specific) examples|use specific reasons|you should write at least|write at least)/i;

const VIEWS = /\b(discuss both|both (of )?(these |the |those )?(views|opinions|sides|points of view|positions|ideas|arguments)|discuss (these|the|those) (two )?(views|opinions|positions|arguments)|consider both)\b/i;
const STRONG_OPINION = /\b(to what extent|(do|would) you agree|agree or disagree|disagree|positive or (a )?negative|negative or (a )?positive|good or (a )?bad|bad or (a )?good|a (good|bad) thing|a (positive|negative) (development|trend|change|thing))\b/i;
const BALANCE = /\b(outweighs?|advantages? and disadvantages?|disadvantages? and advantages?|benefits? and (drawbacks?|disadvantages?|risks?)|pros and cons|advantages?\b.*\b(disadvantages?|drawbacks?)|benefits?\b.*\b(drawbacks?|disadvantages?))\b/i;
const SOLUTIONS = /\b(solutions?|solve[ds]?|measures|what (can|could|should|might) (be done|we do|governments? do|individuals do|people do|society do|schools do|parents do)|how (can|could|should|might|do|would) [^?]*\b(solved?|tackle[ds]?|reduced?|address(ed)?|overcome|improved?|deal|dealt|prevented|prevent|encouraged?|stopped|stop|changed?|controlled|limited|managed|fixed|helped|help|protected|protect|increased?|decreased?|avoid(ed)?|ensure|make)|tackle|deal with|reduce|overcome|prevent|steps|ways (to|of) (solve|reduce|tackle|deal|improve|prevent|address|encourage|help|stop))\b/i;
const CAUSES = /\b(causes?|reasons?|why\b|what (has |have )?(led|leads|lead|contributed|caused|is causing)|factors|explain why|what (is|are) (behind|driving)|account for)\b/i;
const PROBLEMS = /\b(problems?|issues?|difficult(y|ies)|challenges?|dangers?|risks?)\b/i;
const EFFECTS = /\b(effects?|impacts?|consequences?|results?|affect(ed|s)?|influence)\b/i;
const WEAK_OPINION = /\b(do you think|do you believe|in your (opinion|view)|your (own )?(opinion|view)|should\b|ought|is it (right|wrong|fair|unfair|better|worse|necessary|justified|acceptable|possible|important|true|wise|appropriate|reasonable|realistic|a good idea)|are they (right|justified)|which (is|are|do you|one|of these|would)|prefer|more important|most important|better (way|to|than|for)|best way|justif(y|ied)|is this (fair|right|wrong|justified|necessary|reasonable|a good idea)|how far|what is your view|can this be|would it be|is it a good idea)\b/i;

const sentences = (q: string) =>
  q.replace(/\s+/g, ' ').trim().match(/[^.?!]+[.?!]*["”']?/g)?.map(s => s.trim()).filter(Boolean) ?? [];

const isInstruction = (s: string) => /\?\s*["”']?$/.test(s) || COMMAND.test(s) || ASKS.test(s) || BOILER.test(s);

/** cut one instruction sentence into the separate questions inside it ("Why is this and is it positive?") */
const clauses = (s: string) =>
  s.split(/,?\s+(?:and|or|but)\s+(?=(?:why|what|how|is|are|do|does|did|should|would|will|can|could|which|who|where|to what extent|give|suggest|explain|discuss)\b)/i)
    .map(c => c.trim()).filter(Boolean);

function roleOf(c: string): Role {
  if (VIEWS.test(c)) return 'views';
  if (STRONG_OPINION.test(c)) return 'position';
  if (BALANCE.test(c)) return 'balance';
  if (SOLUTIONS.test(c)) return 'solutions';
  if (CAUSES.test(c)) return 'causes';
  if (PROBLEMS.test(c)) return 'problems';
  if (EFFECTS.test(c)) return 'effects';
  if (WEAK_OPINION.test(c)) return 'position';
  return 'question';
}

export function decode(q: string): Decoded {
  const all = sentences(q);
  // the instruction runs from the first asking sentence that is followed only by asking sentences
  let start = all.length;
  for (let i = all.length - 1; i >= 0 && isInstruction(all[i]); i--) start = i;
  // a question with no statement at all (only questions): everything is instruction
  const statement = all.slice(0, start).join(' ');
  const instr = all.slice(start);
  const parts: Part[] = [];
  for (const s of instr) {
    if (BOILER.test(s)) continue;
    for (const c of clauses(s)) parts.push({ text: c, role: roleOf(c) });
  }
  const out: Decoded = { statement, instruction: instr.join(' '), parts };
  if (!parts.length) return out;

  const roles = new Set(parts.map(p => p.role));
  const only = (...r: Role[]) => [...roles].every(x => r.includes(x));
  // "Give your own opinion" after "Discuss both views" belongs to the discussion
  if (roles.has('views')) return { ...out, kind: 'discussion' };
  if (roles.has('balance') && only('balance', 'position')) return { ...out, kind: 'advantages' };
  if (roles.has('solutions') && only('solutions', 'causes', 'problems', 'effects')) {
    return { ...out, kind: 'problem', note: roles.has('effects') && !roles.has('causes') && !roles.has('problems') ? 'This one asks for effects and solutions: explain the effects in place of causes.' : undefined };
  }
  const asked = parts.filter(p => !(p.role === 'position' && /^(give|state|include|support)\b/i.test(p.text) && parts.length > 1));
  if (asked.length === 1) {
    if (asked[0].role === 'position') return { ...out, kind: 'opinion' };
    if (asked[0].role === 'balance') return { ...out, kind: 'advantages' };
    return { ...out, kind: 'two-part', note: 'Only one direct question here: answer it fully, with two well-developed reasons, as you would each half of a two-part question.' };
  }
  const needsView = asked.some(p => p.role === 'position' || p.role === 'balance');
  return {
    ...out,
    kind: 'two-part',
    note: needsView ? 'One of these questions asks for your opinion: state it clearly in the introduction and in that paragraph.' : undefined,
  };
}
