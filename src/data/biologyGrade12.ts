// Grade 12 Biology, built from the CDC "Biology Syllabus Grades 10-12" (2013). Grade 12 still follows
// this syllabus, while Forms 1 to 4 follow the newer competence-based syllabus.
import type { SyllabusTopic } from './curriculum.ts';

type Row = [unit: string, title: string, summary: string, terms: string[]];

const ROWS: Row[] = [
  ['12.1 Asexual reproduction', 'Asexual and sexual reproduction', 'Compare reproduction with one parent and with two parents, and why each matters to living things.', ['asexual', 'sexual', 'offspring']],
  ['12.1 Asexual reproduction', 'Vegetative propagation', 'How plants reproduce from roots, stems and leaves, and how farmers use this.', ['cutting', 'tuber', 'runner']],
  ['12.2 Sexual reproduction in flowering plants', 'Parts of a flower and their functions', 'Identify the parts of a flower and say what each part does.', ['sepal', 'stamen', 'carpel']],
  ['12.2 Sexual reproduction in flowering plants', 'Pollination and fertilisation', 'Self and cross pollination, how flowers are adapted for insects and wind, and how fertilisation happens.', ['pollination', 'fertilisation', 'pollen tube']],
  ['12.2 Sexual reproduction in flowering plants', 'Seed and fruit formation and dispersal', 'How seeds and fruits form and the ways they are spread.', ['seed', 'fruit', 'dispersal']],
  ['12.3 Reproduction in animals', 'Human reproductive systems', 'The male and female reproductive organs and what each part does.', ['testis', 'ovary', 'uterus']],
  ['12.3 Reproduction in animals', 'Menstrual cycle, fertilisation and pregnancy', 'The menstrual cycle, how fertilisation happens, and how the baby develops and is born.', ['ovulation', 'placenta', 'birth']],
  ['12.3 Reproduction in animals', 'Health risks and sexually transmitted infections', 'Causes and prevention of STIs including HIV, and health risks in pregnancy.', ['STI', 'HIV', 'prevention']],
  ['12.3 Reproduction in animals', 'Birth control and family planning', 'Methods of birth control and the benefits of family planning.', ['contraception', 'family planning']],
  ['12.4 Genetics', 'Variation', 'Continuous and discontinuous variation and what causes it.', ['variation', 'environment', 'genes']],
  ['12.4 Genetics', 'Cell division: mitosis and meiosis', 'The stages of mitosis and meiosis and why each is important.', ['mitosis', 'meiosis', 'chromosome']],
  ['12.4 Genetics', 'Inheritance and monohybrid crosses', 'Genes, alleles, dominant and recessive traits, and working out crosses with Punnett squares.', ['allele', 'genotype', 'Punnett square']],
  ['12.4 Genetics', 'Mutation', 'What mutations are, what causes them and their effects and uses.', ['mutation', 'radiation']],
  ['12.5 Classification of plants and animals', 'Classification and keys', 'Grouping plants and animals, naming them, and using a simple key to identify them.', ['kingdom', 'key', 'vertebrate']],
  ['12.6 The soil', 'Soil: types, fertility and erosion', 'Soil composition, soil types, how to keep soil fertile and how to stop soil erosion.', ['humus', 'fertility', 'erosion']],
  ['12.7 Ecology', 'Ecological terms and feeding relationships', 'Habitat, community and ecosystem, and food chains, food webs and pyramids of numbers, biomass and energy.', ['food chain', 'food web', 'pyramid']],
  ['12.7 Ecology', 'Populations', 'What affects the size of a population and how to read population data.', ['population', 'growth', 'limiting factor']],
  ['12.7 Ecology', 'Carbon and nitrogen cycles', 'How carbon and nitrogen move between living things and the environment.', ['carbon cycle', 'nitrogen fixation']],
  ['12.7 Ecology', 'Ecosystems, pollution and conservation', 'Key habitats, the effects of pollution, and how to conserve and reuse resources.', ['pollution', 'conservation', 'recycle']],
  ['12.7 Ecology', 'Biodiversity', 'The variety of life, why it matters and how people affect it.', ['biodiversity', 'extinction']],
];

export const BIOLOGY_GRADE12_TOPICS: SyllabusTopic[] = ROWS.map(([unit, title, summary, terms], i) => ({
  id: `bio13-g12-${String(i + 1).padStart(2, '0')}`,
  tutorId: 'mwansa',
  grade: 'Grade 12',
  subject: 'Biology',
  title,
  summary,
  keyTerms: [unit, ...terms],
  starterPrompt: `Teach me "${title}" from the Grade 12 Biology syllabus. Start simply and give me an example.`,
}));
