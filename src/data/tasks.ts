import type { Difficulty, GapFillTask, PartOfSpeech, SortingWord, WordFamilyTask } from '../domain/types';

type GapSeed = [string, string, string, string, string[], Difficulty];

const gapSeeds: GapSeed[] = [
  ['The ', ' of technology has changed our lives.', 'develop', 'development', ['developing', 'developed', 'development', 'developer'], 'easy'],
  ['She answered the question very ', '.', 'confident', 'confidently', ['confidence', 'confident', 'confidently', 'confide'], 'easy'],
  ['His greatest ', ' is his patience.', 'strong', 'strength', ['strongly', 'strength', 'strengthen', 'strong'], 'easy'],
  ['The room was ', ' lit for the performance.', 'dark', 'darkly', ['darkness', 'darken', 'darkly', 'darker'], 'easy'],
  ['Thank you for your kind ', '.', 'invite', 'invitation', ['inviting', 'invitation', 'invited', 'invite'], 'easy'],
  ['The children played ', ' in the garden.', 'happy', 'happily', ['happiness', 'happily', 'happier', 'happy'], 'easy'],
  ['Her ', ' surprised the whole team.', 'decide', 'decision', ['decisive', 'decision', 'decide', 'decisively'], 'easy'],
  ['This guide contains useful ', '.', 'inform', 'information', ['informative', 'informed', 'information', 'inform'], 'easy'],
  ['He is a very ', ' engineer.', 'create', 'creative', ['creation', 'creatively', 'creative', 'creator'], 'easy'],
  ['Regular exercise improves your ', '.', 'healthy', 'health', ['healthily', 'health', 'healthier', 'healthy'], 'easy'],
  ['The audience listened ', '.', 'careful', 'carefully', ['care', 'careful', 'carefully', 'careless'], 'easy'],
  ['We were amazed by the ', ' of the old city.', 'beautiful', 'beauty', ['beautify', 'beautifully', 'beauty', 'beautiful'], 'easy'],
  ['This chair is surprisingly ', '.', 'comfort', 'comfortable', ['comfortably', 'comfortable', 'comfort', 'discomfort'], 'easy'],
  ['The two pictures are completely ', '.', 'difference', 'different', ['differently', 'difference', 'different', 'differ'], 'easy'],
  ['She completed the task with great ', '.', 'succeed', 'success', ['successful', 'success', 'successfully', 'succeed'], 'easy'],
  ['The teacher explained the rule ', '.', 'clear', 'clearly', ['clarity', 'clearly', 'clearance', 'clear'], 'easy'],
  ['Air ', ' is a serious problem in large cities.', 'pollute', 'pollution', ['polluted', 'polluting', 'pollution', 'pollute'], 'easy'],
  ['Their new product was highly ', '.', 'success', 'successful', ['succeed', 'successfully', 'successful', 'success'], 'easy'],
  ['The company needs an experienced ', '.', 'manage', 'manager', ['management', 'manageable', 'manager', 'manage'], 'medium'],
  ['Please drive ', ' on wet roads.', 'care', 'carefully', ['careful', 'careless', 'carefully', 'care'], 'medium'],
  ['The museum is a popular tourist ', '.', 'attract', 'attraction', ['attractive', 'attraction', 'attractively', 'attract'], 'medium'],
  ['She showed great ', ' during the crisis.', 'brave', 'bravery', ['bravely', 'bravery', 'braver', 'brave'], 'medium'],
  ['The instructions were rather ', '.', 'confuse', 'confusing', ['confused', 'confusion', 'confusing', 'confuse'], 'medium'],
  ['His explanation sounded completely ', '.', 'logic', 'logical', ['logically', 'logical', 'logic', 'illogically'], 'medium'],
  ['The project requires close ', ' between departments.', 'cooperate', 'cooperation', ['cooperative', 'cooperation', 'cooperatively', 'cooperate'], 'medium'],
  ['The medicine is completely ', ' when used correctly.', 'harm', 'harmless', ['harmful', 'harmless', 'harmlessly', 'harm'], 'medium'],
  ['Her performance was truly ', '.', 'impress', 'impressive', ['impression', 'impressively', 'impressive', 'impressed'], 'medium'],
  ['The machine operates ', ' even under pressure.', 'rely', 'reliably', ['reliable', 'reliability', 'reliably', 'rely'], 'medium'],
  ['We admired his ', ' to keep trying.', 'determine', 'determination', ['determined', 'determination', 'determining', 'determine'], 'medium'],
  ['The sudden announcement caused great ', '.', 'excite', 'excitement', ['exciting', 'excitedly', 'excitement', 'excited'], 'medium'],
  ['Please treat this information as ', '.', 'confidence', 'confidential', ['confident', 'confidential', 'confidently', 'confidence'], 'medium'],
  ['The team reacted ', ' to the unexpected change.', 'profession', 'professionally', ['professional', 'professionally', 'profession', 'professionalism'], 'medium'],
  ['The plan is not financially ', '.', 'practice', 'practical', ['practically', 'practice', 'practical', 'impracticality'], 'medium'],
  ['Her speech had a powerful ', ' on the audience.', 'influence', 'influence', ['influential', 'influence', 'influentially', 'influenced'], 'medium'],
  ['There has been a significant ', ' in air quality.', 'improve', 'improvement', ['improved', 'improving', 'improvement', 'improve'], 'medium'],
  ['The witness gave an accurate ', ' of the event.', 'describe', 'description', ['descriptive', 'description', 'described', 'describe'], 'medium'],
  ['The results were statistically ', '.', 'significance', 'significant', ['significantly', 'significance', 'significant', 'signify'], 'hard'],
  ['The policy was introduced to reduce social ', '.', 'equal', 'inequality', ['equality', 'unequal', 'inequality', 'equally'], 'hard'],
  ['His behaviour was entirely ', '.', 'predict', 'unpredictable', ['prediction', 'predictably', 'unpredictable', 'predictive'], 'hard'],
  ['The committee questioned the ', ' of the proposal.', 'feasible', 'feasibility', ['feasibly', 'feasibility', 'feasible', 'infeasible'], 'hard'],
  ['The two systems are functionally ', '.', 'equivalent', 'equivalent', ['equivalence', 'equivalently', 'equivalent', 'equate'], 'hard'],
  ['The evidence was considered ', '.', 'conclude', 'inconclusive', ['conclusion', 'conclusively', 'inconclusive', 'concluding'], 'hard'],
  ['The speaker presented the argument ', '.', 'persuade', 'persuasively', ['persuasive', 'persuasion', 'persuasively', 'persuade'], 'hard'],
  ['The discovery has enormous scientific ', '.', 'significant', 'significance', ['signify', 'significantly', 'significant', 'significance'], 'hard'],
  ['The new evidence may ', ' our understanding of the case.', 'broad', 'broaden', ['broadly', 'breadth', 'broaden', 'broad'], 'hard'],
  ['The decision was widely seen as ', '.', 'justify', 'unjustifiable', ['justification', 'justifiably', 'unjustifiable', 'justify'], 'hard'],
  ['She responded with remarkable ', '.', 'mature', 'maturity', ['maturely', 'maturity', 'immature', 'mature'], 'hard'],
  ['The changes happened almost ', '.', 'notice', 'unnoticeably', ['noticeable', 'noticeably', 'unnoticeably', 'notice'], 'hard'],
  ['We need greater public ', ' of the issue.', 'aware', 'awareness', ['unaware', 'awareness', 'aware', 'awaring'], 'hard'],
  ['The device should be handled with extreme ', '.', 'cautious', 'caution', ['cautiously', 'caution', 'cautious', 'incautious'], 'hard'],
];

export const gapFillTasks: GapFillTask[] = gapSeeds.map((seed, index) => ({
  id: `gap-${String(index + 1).padStart(3, '0')}`,
  before: seed[0], after: seed[1], baseWord: seed[2], correctAnswer: seed[3], options: seed[4],
  difficulty: seed[5], explanation: `Здесь нужна форма «${seed[3]}».`,
}));

type FamilySeed = [string[], [string, string, string][], Difficulty];
const familySeeds: FamilySeed[] = [
  [['success', 'successful', 'successfully', 'succeed'], [['She is a very ', ' singer.', 'successful'], ['They completed the task ', '.', 'successfully'], ['I hope you will ', '.', 'succeed']], 'easy'],
  [['beauty', 'beautiful', 'beautifully', 'beautify'], [['The garden looks ', '.', 'beautiful'], ['She sings ', '.', 'beautifully'], ['They plan to ', ' the square.', 'beautify']], 'easy'],
  [['care', 'careful', 'carefully', 'careless'], [['Be ', ' with that glass.', 'careful'], ['He checked the figures ', '.', 'carefully'], ['A ', ' mistake caused the problem.', 'careless']], 'easy'],
  [['create', 'creative', 'creatively', 'creation'], [['The team found a ', ' solution.', 'creative'], ['Children expressed themselves ', '.', 'creatively'], ['The sculpture is her latest ', '.', 'creation']], 'easy'],
  [['decide', 'decision', 'decisive', 'decisively'], [['We must ', ' today.', 'decide'], ['It was a difficult ', '.', 'decision'], ['She acted ', ' in the emergency.', 'decisively']], 'easy'],
  [['happy', 'happiness', 'happily', 'unhappy'], [['Money cannot guarantee ', '.', 'happiness'], ['The children played ', '.', 'happily'], ['He felt ', ' about the result.', 'unhappy']], 'easy'],
  [['use', 'useful', 'usefully', 'useless'], [['This map is very ', '.', 'useful'], ['The old tool is completely ', '.', 'useless'], ['They spent the time ', '.', 'usefully']], 'easy'],
  [['inform', 'information', 'informative', 'informatively'], [['Please ', ' us of any changes.', 'inform'], ['The website contains useful ', '.', 'information'], ['The guide is clear and ', '.', 'informative']], 'easy'],
  [['comfort', 'comfortable', 'comfortably', 'uncomfortable'], [['This sofa is extremely ', '.', 'comfortable'], ['We sat ', ' by the fire.', 'comfortably'], ['The question made him feel ', '.', 'uncomfortable']], 'medium'],
  [['rely', 'reliable', 'reliably', 'reliability'], [['You can ', ' on her.', 'rely'], ['We need a ', ' supplier.', 'reliable'], ['The engine runs ', '.', 'reliably']], 'medium'],
  [['attract', 'attraction', 'attractive', 'attractively'], [['Bright colours ', ' attention.', 'attract'], ['The castle is a major tourist ', '.', 'attraction'], ['The room was ', ' decorated.', 'attractively']], 'medium'],
  [['impress', 'impression', 'impressive', 'impressively'], [['Her results will ', ' the judges.', 'impress'], ['He made a strong first ', '.', 'impression'], ['The team performed ', '.', 'impressively']], 'medium'],
  [['respond', 'response', 'responsive', 'responsively'], [['Please ', ' by Friday.', 'respond'], ['We received a positive ', '.', 'response'], ['The system reacts ', ' to user input.', 'responsively']], 'medium'],
  [['compete', 'competition', 'competitive', 'competitively'], [['Several teams will ', ' in the final.', 'compete'], ['The market is highly ', '.', 'competitive'], ['The match was played ', '.', 'competitively']], 'medium'],
  [['apply', 'application', 'applicable', 'applicant'], [['You can ', ' online.', 'apply'], ['Please complete the ', '.', 'application'], ['This rule is not ', ' here.', 'applicable']], 'medium'],
  [['analyse', 'analysis', 'analytical', 'analytically'], [['Scientists will ', ' the samples.', 'analyse'], ['The report provides a detailed ', '.', 'analysis'], ['She approached the problem ', '.', 'analytically']], 'hard'],
  [['persuade', 'persuasion', 'persuasive', 'persuasively'], [['Can you ', ' them to stay?', 'persuade'], ['He presented a ', ' argument.', 'persuasive'], ['She spoke calmly and ', '.', 'persuasively']], 'hard'],
  [['signify', 'significance', 'significant', 'significantly'], [['The results are statistically ', '.', 'significant'], ['Costs have fallen ', '.', 'significantly'], ['The symbol may ', ' change.', 'signify']], 'hard'],
  [['justify', 'justification', 'justifiable', 'justifiably'], [['How can you ', ' that decision?', 'justify'], ['There is no legal ', ' for the action.', 'justification'], ['She was ', ' proud of her work.', 'justifiably']], 'hard'],
  [['predict', 'prediction', 'predictable', 'predictably'], [['Experts cannot ', ' the outcome.', 'predict'], ['His reaction was completely ', '.', 'predictable'], ['The prices rose ', ' in winter.', 'predictably']], 'hard'],
];

export const wordFamilyTasks: WordFamilyTask[] = familySeeds.map((seed, index) => ({
  id: `family-${String(index + 1).padStart(3, '0')}`,
  forms: seed[0], difficulty: seed[2],
  sentences: seed[1].map((sentence, sentenceIndex) => ({
    id: `family-${String(index + 1).padStart(3, '0')}-s${sentenceIndex + 1}`,
    before: sentence[0], after: sentence[1], correctAnswer: sentence[2],
  })),
}));

const sortingSeeds: Record<PartOfSpeech, string[]> = {
  noun: ['happiness', 'teacher', 'information', 'decision', 'creation', 'strength', 'beauty', 'success', 'movement', 'friendship', 'knowledge', 'development', 'pollution', 'freedom', 'arrival', 'performance', 'difference', 'ability', 'childhood', 'permission'],
  verb: ['teach', 'decide', 'create', 'develop', 'inform', 'strengthen', 'beautify', 'succeed', 'move', 'befriend', 'know', 'pollute', 'free', 'arrive', 'perform', 'differ', 'enable', 'permit', 'encourage', 'improve'],
  adjective: ['happy', 'useful', 'creative', 'careful', 'successful', 'beautiful', 'strong', 'different', 'comfortable', 'reliable', 'attractive', 'informative', 'powerful', 'friendly', 'healthy', 'dangerous', 'responsible', 'possible', 'natural', 'confident'],
  adverb: ['happily', 'usefully', 'creatively', 'carefully', 'successfully', 'beautifully', 'strongly', 'differently', 'comfortably', 'reliably', 'attractively', 'clearly', 'powerfully', 'politely', 'healthily', 'dangerously', 'responsibly', 'possibly', 'naturally', 'confidently'],
};

export const sortingWords: SortingWord[] = (Object.entries(sortingSeeds) as [PartOfSpeech, string[]][]).flatMap(([partOfSpeech, words]) =>
  words.map((word, index) => ({
    id: `sort-${partOfSpeech}-${String(index + 1).padStart(2, '0')}`,
    word, partOfSpeech, difficulty: index < 8 ? 'easy' : index < 15 ? 'medium' : 'hard',
  })),
);
