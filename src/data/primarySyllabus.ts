// Primary school topics for Grades 1 to 6 (Grade 7 is in grade7Syllabus.ts).
//
// Creative & Technology Studies Grades 1 to 4 follows the CDC "Creative and Technology Studies
// Syllabus Grades 1-4" (2013). The other primary subjects were drafted for Kasukulu and need a
// class teacher's review against the current CDC syllabi before learners rely on them.
import type { SyllabusTopic } from './curriculum.ts';

type Row = [title: string, summary: string, terms: string[]];
type G = 'Grade 1' | 'Grade 2' | 'Grade 3' | 'Grade 4' | 'Grade 5' | 'Grade 6';

function make(grade: G, subject: string, tutorId: string, prefix: string, rows: Row[]): SyllabusTopic[] {
  const n = grade.replace('Grade ', '');
  return rows.map(([title, summary, keyTerms], i) => ({
    id: `p${n}${prefix}-${String(i + 1).padStart(2, '0')}`,
    tutorId,
    grade,
    subject,
    title,
    summary,
    keyTerms,
    starterPrompt: `Please teach me "${title}" for ${grade} ${subject}. Use very simple words and a short example.`,
  }));
}

const CTS = 'Creative & Technology Studies';
const MATH = 'Mathematics';
const ENG = 'English Language';
const SCI = 'Integrated Science';
const SOC = 'Social Studies';
const ZL = 'Zambian Languages';

export const PRIMARY_TOPICS: SyllabusTopic[] = [
  /* ===== Creative & Technology Studies (CDC syllabus, Grades 1 to 4) ===== */
  ...make('Grade 1', CTS, 'njovu', 'c', [
    ['Safety and body posture', 'Safety rules in the classroom and playground and sitting and standing the right way.', ['safety', 'posture']],
    ['Hand tools and materials', 'Common tools such as a hammer, knife, axe, adze and saw, and materials like clay, grass, metal, plastic, reeds and wood.', ['hand tools', 'materials']],
    ['Fundamental movement', 'Warm-up activities and moving by walking, running, catching, throwing and dancing.', ['warm up', 'movement']],
    ['ICT devices and computer parts', 'Types of ICT devices such as desktops, laptops, tablets, phones, television and radio, and the parts of a computer.', ['keyboard', 'mouse', 'monitor']],
    ['Switching on and off', 'Switching ICT devices on and off, and opening and closing simple software.', ['switch', 'software']],
    ['Houses and rooms', 'Village and town houses and the rooms in a house.', ['house', 'room']],
    ['Lines, shapes and colouring', 'Drawing zigzag, curved and spiral lines and colouring squares, triangles, rectangles and circles.', ['line', 'shape', 'colour']],
    ['Simple patterns', 'Printing, tracing and tearing shapes to make patterns.', ['pattern', 'trace']],
    ['Listening to sounds', 'Listening to sounds in the environment such as birds, cars, instruments and songs.', ['sound', 'listen']],
    ['Gymnastics, fitness and games', 'Simple rolling, balancing and climbing, and fun games such as sack races and hide and seek.', ['gymnastics', 'fitness']],
    ['Paper crafts and clay modelling', 'Making a paper chain, belt, mask and collage and modelling animals and fruits from clay.', ['collage', 'clay']],
    ['Water, hygiene and light', 'Uses of water, correct use of toilets, pool hygiene and sources of light such as the sun, moon, candle and lamp.', ['hygiene', 'light']],
  ]),
  ...make('Grade 2', CTS, 'njovu', 'c', [
    ['First aid and safety', 'What to do and who to tell when someone is hurt.', ['first aid', 'accident']],
    ['Movement and posture', 'Skipping, bending, hopping and balancing, and correct sitting, standing and lifting.', ['posture', 'balance']],
    ['Measuring with a ruler', 'Using a ruler to measure length, width and height.', ['ruler', 'length']],
    ['Colours and free drawing', 'Primary colours (red, yellow and blue) and drawing animals, people, birds and buildings.', ['primary colours', 'drawing']],
    ['Making patterns', 'Making patterns with cut paper and writing patterns.', ['pattern', 'design']],
    ['Sounds and singing', 'Making sounds in different ways and singing songs about HIV and AIDS, corruption and child abuse.', ['sound', 'song']],
    ['Dance, games and health messages', 'Dancing to traditional and modern music and playing games that carry health messages.', ['dance', 'game']],
    ['Weaving', 'Making simple woven mats, hats and belts.', ['weaving', 'mat']],
    ['Gymnastics and fitness', 'Trunk rolling, tummy rolling, balancing and hanging, and breathing and climbing exercises.', ['rolling', 'fitness']],
    ['The computer desktop and typing', 'Icons on the desktop, double clicking, and writing words with Word and Word Art.', ['icon', 'Word']],
    ['Welcoming visitors', 'Greeting visitors politely with neat looks, eye contact and a kind voice.', ['greeting', 'visitor']],
    ['Food, cooking and light at home', 'Food from plants and animals, cooking equipment, and things that give light at home.', ['food', 'stove', 'torch']],
  ]),
  ...make('Grade 3', CTS, 'njovu', 'c', [
    ['Cutting tools and local materials', 'Saws and hacksaws, and making items from local materials such as clay and grass.', ['saw', 'clay']],
    ['Posture and movement', 'Sit-ups, stretches and bends, and moving by hopping, skipping and controlling objects.', ['posture', 'stretch']],
    ['Drawing life experiences', 'Drawing and colouring pictures of your village, town, bus stop and market.', ['scene', 'colour']],
    ['Safety, health and the environment', 'Tidying shoes and clothes, keeping the class safe, and songs on safety.', ['safety', 'tidy']],
    ['Natural patterns', 'Printing patterns using leaves, potatoes and string.', ['print', 'pattern']],
    ['The mouse, typing and cell phones', 'Dragging with the mouse, typing letters, words and sentences, and dialling, sending and receiving a call.', ['mouse', 'typing', 'cell phone']],
    ['Meals and food preservation', 'Breakfast, lunch, supper and snacks, and drying vegetables, meat and fish to keep them.', ['meal', 'preserve']],
    ['Elements of sound and local instruments', 'Tone, pitch, rhythm and volume, and drums, banjos and silimba.', ['pitch', 'rhythm']],
    ['Gymnastics, fitness and games', 'Landing, simple pyramids, simple isometric exercises, relays and traditional games like chiyenga.', ['pyramid', 'relay']],
    ['Dry cells and the torch', 'Positive and negative terminals and connecting dry cells to light a bulb.', ['dry cell', 'bulb']],
    ['Needlework and knotting', 'Even tacking, long and short tacking, running stitches, and knotting ropes and bags.', ['stitch', 'knot']],
    ['Swimming and business around us', 'Pool hygiene and simple strokes, and the types of business in the community.', ['stroke', 'business']],
  ]),
  ...make('Grade 4', CTS, 'njovu', 'c', [
    ['Safety, dress and health', 'Wearing the right dress for class and sport, songs against drug abuse, and keeping the environment safe.', ['dress', 'health']],
    ['The art program on the computer', 'Opening and closing Paint, the colour box and tool box, and drawing shapes on the computer.', ['Paint', 'tool box']],
    ['Tools and wood', 'Cutting timber with a cross-cut saw, and the uses of wood such as furniture and houses.', ['saw', 'timber']],
    ['Secondary colours and drawing', 'Mixing two primary colours to get orange, green and violet, and drawing cups, fruit, bottles, flowers and pots.', ['secondary colour', 'mix']],
    ['Imaginative composition and lettering', 'Composing pictures from your feelings and designing capital and small letters and posters.', ['composition', 'poster']],
    ['Drawing lines with instruments', 'Constructing straight, horizontal, vertical and centre lines using instruments.', ['line', 'instrument']],
    ['Inserting shapes and opening saved files', 'Inserting and colouring shapes in Word, and finding and opening saved files.', ['shape', 'save', 'file']],
    ['Songs and music composition', 'Traditional and contemporary songs and composing tunes from sounds in nature.', ['song', 'tune']],
    ['Gymnastics, fitness and sports', 'Pyramids, rolls and balances, strength exercises, relays and traditional games.', ['roll', 'relay']],
    ['Papier mache and construction', 'Modelling fruits and plates with papier mache and building houses and wire cars.', ['papier mache', 'model']],
    ['Care of the home and snacks', 'Cleaning and storing household items, cleaning the surroundings, and making simple snacks and preserved food.', ['clean', 'snack']],
    ['Light, designing and business', 'Connecting cells in series and parallel, making an artifact that gives light, and making items to sell.', ['series', 'parallel', 'project']],
    ['Needlework: permanent stitches', 'Backstitch, oversewing and hemming to make a pot holder or a bag.', ['backstitch', 'hemming']],
  ]),
  ...make('Grade 5', CTS, 'njovu', 'c', [
    ['Home Economics: food and hygiene', 'Healthy meals, keeping the kitchen clean and cooking simple food safely.', ['food', 'hygiene']],
    ['Home Economics: needlework', 'Using backstitch and hemming to make a simple article.', ['stitch', 'hem']],
    ['ICT: using a computer', 'Starting a computer, typing in Word, saving and drawing in Paint.', ['Word', 'Paint']],
    ['Art and Design', 'Drawing, colour mixing and making patterns.', ['colour', 'pattern']],
    ['Music and Physical Education', 'Singing songs, keeping rhythm, and playing team games safely.', ['rhythm', 'team']],
    ['Design and Technology', 'Making a simple model from local materials and testing it.', ['design', 'make']],
  ]),
  ...make('Grade 6', CTS, 'njovu', 'c', [
    ['Home Economics: planning meals', 'Planning balanced meals and keeping food safe and fresh.', ['balanced diet', 'storage']],
    ['Home Economics: care of clothes', 'Washing, ironing and mending clothes.', ['mend', 'wash']],
    ['ICT: documents and the internet', 'Typing and saving documents and using the computer and internet safely.', ['document', 'safe']],
    ['Art and Design', 'Drawing from objects, using colour and making posters.', ['poster', 'colour']],
    ['Music and Physical Education', 'Reading simple music, singing in groups, and fitness activities.', ['melody', 'fitness']],
    ['Design and Technology', 'Designing and making a useful product and checking how well it works.', ['product', 'test']],
  ]),

  /* ===== Mathematics ===== */
  ...make('Grade 1', MATH, 'chanda', 'm', [
    ['Counting to 100', 'Counting, reading and writing numbers up to 100.', ['count', 'number']],
    ['Adding and taking away', 'Adding and subtracting small numbers using objects and number lines.', ['add', 'subtract']],
    ['Shapes around us', 'Naming circles, squares, triangles and rectangles in things you see.', ['circle', 'square']],
    ['Comparing sizes', 'Telling longer, shorter, heavier and lighter.', ['long', 'short']],
    ['Money and time', 'Kwacha coins and notes, and days of the week.', ['Kwacha', 'day']],
  ]),
  ...make('Grade 2', MATH, 'chanda', 'm', [
    ['Place value: tens and ones', 'Understanding numbers up to 1000 by tens and ones.', ['tens', 'ones']],
    ['Addition and subtraction', 'Adding and subtracting with carrying and borrowing.', ['carry', 'borrow']],
    ['Multiplication as repeated adding', 'Learning the 2, 5 and 10 times tables.', ['times table', 'repeat']],
    ['Measuring', 'Measuring length with a ruler and telling the time to the hour.', ['ruler', 'o\'clock']],
    ['Fractions: halves and quarters', 'Finding half and a quarter of shapes and sets.', ['half', 'quarter']],
  ]),
  ...make('Grade 3', MATH, 'chanda', 'm', [
    ['Numbers to 10 000', 'Reading, writing and comparing bigger numbers.', ['thousand', 'compare']],
    ['Times tables and division', 'Knowing times tables up to 10 and sharing equally.', ['multiply', 'divide']],
    ['Fractions', 'Comparing and adding simple fractions.', ['numerator', 'denominator']],
    ['Length, mass and capacity', 'Measuring in metres, kilograms and litres.', ['metre', 'litre']],
    ['Perimeter and simple graphs', 'Finding the distance around a shape and reading a pictogram.', ['perimeter', 'pictogram']],
  ]),
  ...make('Grade 4', MATH, 'chanda', 'm', [
    ['Large numbers and rounding', 'Reading numbers to 100 000 and rounding to the nearest ten or hundred.', ['round', 'place value']],
    ['Four operations', 'Adding, subtracting, multiplying and dividing with bigger numbers.', ['product', 'quotient']],
    ['Fractions and decimals', 'Equivalent fractions and writing tenths as decimals.', ['equivalent', 'decimal']],
    ['Money, time and measures', 'Kwacha and ngwee problems and the 24-hour clock.', ['ngwee', 'duration']],
    ['Area and shapes', 'Finding the area of rectangles and naming solid shapes.', ['area', 'cube']],
  ]),
  ...make('Grade 5', MATH, 'chanda', 'm', [
    ['Whole numbers to millions', 'Place value, comparing and ordering large numbers.', ['million', 'order']],
    ['Factors and multiples', 'Finding factors, multiples and prime numbers.', ['factor', 'prime']],
    ['Fractions and decimals', 'Adding and subtracting fractions and decimals.', ['mixed number', 'decimal']],
    ['Percentages and ratio', 'Understanding percentages and simple ratios.', ['percent', 'ratio']],
    ['Angles and perimeter', 'Measuring angles and finding perimeter and area.', ['angle', 'area']],
    ['Data handling', 'Reading bar graphs and finding the mean.', ['graph', 'mean']],
  ]),
  ...make('Grade 6', MATH, 'chanda', 'm', [
    ['Order of operations', 'Using BODMAS to solve number sentences.', ['BODMAS', 'bracket']],
    ['Fractions, decimals and percentages', 'Changing between fractions, decimals and percentages.', ['convert', 'percent']],
    ['Ratio, rate and proportion', 'Sharing in a ratio and solving rate problems.', ['ratio', 'rate']],
    ['Measurement and time', 'Converting units and working with speed, distance and time.', ['convert', 'speed']],
    ['Geometry', 'Angles in triangles, area of triangles and circles.', ['triangle', 'circle']],
    ['Simple algebra', 'Using letters for unknown numbers and solving simple equations.', ['variable', 'equation']],
  ]),

  /* ===== English Language ===== */
  ...make('Grade 1', ENG, 'banda', 'e', [
    ['Letters and sounds', 'Learning the letters of the alphabet and the sounds they make.', ['alphabet', 'sound']],
    ['Reading simple words', 'Blending sounds to read short words and simple sentences.', ['blend', 'word']],
    ['Writing letters and names', 'Writing letters, your name and short words neatly.', ['write', 'name']],
    ['Speaking and listening', 'Greeting, introducing yourself and listening to stories.', ['greet', 'story']],
  ]),
  ...make('Grade 2', ENG, 'banda', 'e', [
    ['Reading short stories', 'Reading short stories and answering simple questions.', ['story', 'question']],
    ['Spelling common words', 'Spelling everyday words and words that sound alike.', ['spell', 'rhyme']],
    ['Writing sentences', 'Using capital letters and full stops in sentences.', ['capital', 'full stop']],
    ['Naming words and doing words', 'Finding nouns and verbs in sentences.', ['noun', 'verb']],
  ]),
  ...make('Grade 3', ENG, 'banda', 'e', [
    ['Reading with understanding', 'Reading a passage and finding the main idea.', ['main idea', 'detail']],
    ['Nouns, pronouns and verbs', 'Using nouns, pronouns and verbs correctly.', ['pronoun', 'tense']],
    ['Describing words', 'Using adjectives to make sentences better.', ['adjective', 'describe']],
    ['Writing a short paragraph', 'Writing three or four sentences about one idea.', ['paragraph', 'topic']],
  ]),
  ...make('Grade 4', ENG, 'banda', 'e', [
    ['Comprehension', 'Answering questions about a short passage.', ['passage', 'answer']],
    ['Tenses', 'Using the past, present and future tenses.', ['past', 'future']],
    ['Opposites and similar words', 'Learning antonyms and synonyms.', ['antonym', 'synonym']],
    ['Writing a letter and a story', 'Writing a short friendly letter and a story.', ['letter', 'story']],
  ]),
  ...make('Grade 5', ENG, 'banda', 'e', [
    ['Reading comprehension', 'Finding facts and meanings in a longer passage.', ['inference', 'meaning']],
    ['Parts of speech', 'Using adverbs, prepositions and conjunctions.', ['adverb', 'conjunction']],
    ['Punctuation and speech marks', 'Using commas, apostrophes and speech marks.', ['comma', 'speech marks']],
    ['Composition and letters', 'Writing stories, descriptions and letters.', ['plan', 'letter']],
  ]),
  ...make('Grade 6', ENG, 'banda', 'e', [
    ['Comprehension and summary', 'Answering questions and writing a short summary.', ['summary', 'key point']],
    ['Grammar revision', 'Using tenses, pronouns and agreement correctly.', ['agreement', 'tense']],
    ['Direct and reported speech', 'Changing what someone said into reported speech.', ['direct', 'reported']],
    ['Writing: letters and compositions', 'Writing formal letters and compositions with a plan.', ['formal', 'composition']],
  ]),

  /* ===== Integrated Science ===== */
  ...make('Grade 1', SCI, 'phiri', 's', [
    ['My body', 'Naming the parts of the body and the five senses.', ['body', 'senses']],
    ['Plants and animals', 'Telling plants from animals and what they need to live.', ['plant', 'animal']],
    ['Keeping clean and healthy', 'Washing hands, brushing teeth and keeping the home clean.', ['wash', 'clean']],
    ['Weather', 'Describing sunny, rainy, windy and cloudy days.', ['weather', 'rain']],
  ]),
  ...make('Grade 2', SCI, 'phiri', 's', [
    ['Living and non-living things', 'Telling living things from non-living things.', ['living', 'non-living']],
    ['Food and healthy eating', 'Different kinds of food and why we need them.', ['food', 'healthy']],
    ['Water', 'Uses of water and keeping it clean and safe.', ['water', 'safe']],
    ['Materials around us', 'Things that are hard, soft, rough and smooth.', ['hard', 'soft']],
  ]),
  ...make('Grade 3', SCI, 'phiri', 's', [
    ['Parts of a plant', 'Roots, stem, leaves and flowers and what each part does.', ['root', 'leaf']],
    ['Animals and their homes', 'Where animals live and what they eat.', ['habitat', 'food chain']],
    ['Health and diseases', 'How diseases like malaria and cholera spread and how to prevent them.', ['malaria', 'prevent']],
    ['Light and sound', 'Where light and sound come from.', ['light', 'sound']],
  ]),
  ...make('Grade 4', SCI, 'phiri', 's', [
    ['The human body', 'The main organs and what they do.', ['heart', 'lungs']],
    ['Soil and plants', 'Types of soil and what plants need to grow.', ['soil', 'grow']],
    ['Matter: solids, liquids and gases', 'Describing solids, liquids and gases.', ['solid', 'liquid', 'gas']],
    ['Simple machines and electricity', 'Levers and wheels, and a simple electric circuit.', ['lever', 'circuit']],
  ]),
  ...make('Grade 5', SCI, 'phiri', 's', [
    ['Plants and photosynthesis', 'How plants make food using sunlight.', ['photosynthesis', 'leaf']],
    ['Food chains and the environment', 'How living things depend on each other.', ['food chain', 'environment']],
    ['The digestive and breathing systems', 'How the body uses food and air.', ['digestion', 'breathing']],
    ['Heat, light and magnets', 'Sources of heat and light and how magnets work.', ['heat', 'magnet']],
    ['The Earth and space', 'The sun, moon, day and night.', ['rotate', 'orbit']],
  ]),
  ...make('Grade 6', SCI, 'phiri', 's', [
    ['Reproduction in plants and animals', 'How plants and animals make new life.', ['flower', 'seed']],
    ['Diseases and HIV and AIDS', 'How diseases spread and how to prevent them.', ['prevent', 'germ']],
    ['Mixtures and changes in materials', 'Mixing, separating and changing materials.', ['mixture', 'filter']],
    ['Electricity and energy', 'Circuits, conductors and sources of energy.', ['conductor', 'energy']],
    ['Conservation of resources', 'Looking after soil, water, forests and wildlife.', ['conserve', 'forest']],
  ]),

  /* ===== Social Studies ===== */
  ...make('Grade 1', SOC, 'makungu', 'o', [
    ['My family and home', 'The people in my family and what we do together.', ['family', 'home']],
    ['My school', 'Rules and helpers at school.', ['rule', 'teacher']],
    ['Our country Zambia', 'The Zambian flag and the name of our country.', ['Zambia', 'flag']],
  ]),
  ...make('Grade 2', SOC, 'makungu', 'o', [
    ['Our community', 'People and places in the community.', ['community', 'clinic']],
    ['Our village and town', 'How villages and towns are different.', ['village', 'town']],
    ['Being a good citizen', 'Being kind, honest and helpful.', ['honest', 'help']],
  ]),
  ...make('Grade 3', SOC, 'makungu', 'o', [
    ['Our district and province', 'Where we live in Zambia.', ['district', 'province']],
    ['Work people do', 'Different jobs and why they matter.', ['job', 'farmer']],
    ['Traditions and culture', 'Traditional ceremonies and customs of Zambia.', ['culture', 'ceremony']],
  ]),
  ...make('Grade 4', SOC, 'makungu', 'o', [
    ['Maps and directions', 'Reading a simple map and finding directions.', ['map', 'compass']],
    ['The history of our area', 'Early people and how life changed.', ['history', 'change']],
    ['Leaders and government', 'Leaders in the community and in Zambia.', ['leader', 'government']],
  ]),
  ...make('Grade 5', SOC, 'makungu', 'o', [
    ['Zambia and its neighbours', 'The countries around Zambia and the map of Africa.', ['border', 'Africa']],
    ['Zambia\'s independence', 'How Zambia became independent in 1964.', ['independence', '1964']],
    ['Resources and economic activities', 'Farming, mining and trading in Zambia.', ['copper', 'farming']],
  ]),
  ...make('Grade 6', SOC, 'makungu', 'o', [
    ['Climate and vegetation', 'The seasons and plants of Zambia.', ['climate', 'vegetation']],
    ['Rights and responsibilities', 'Children\'s rights and what we owe others.', ['rights', 'duty']],
    ['Trade, transport and communication', 'How goods and information move.', ['trade', 'transport']],
  ]),

  /* ===== Zambian Languages ===== */
  ...make('Grade 1', ZL, 'bwalya', 'z', [
    ['Greetings and my name', 'Greeting people and saying your name.', ['greeting', 'name']],
    ['Sounds and letters', 'Letters and sounds in your language.', ['sound', 'letter']],
    ['Reading and writing simple words', 'Reading and writing short words.', ['read', 'write']],
  ]),
  ...make('Grade 2', ZL, 'bwalya', 'z', [
    ['Family and home words', 'Words for family members and things at home.', ['family', 'home']],
    ['Reading short sentences', 'Reading and writing short sentences.', ['sentence', 'read']],
    ['Stories and songs', 'Listening to stories and singing songs.', ['story', 'song']],
  ]),
  ...make('Grade 3', ZL, 'bwalya', 'z', [
    ['Reading and comprehension', 'Reading a short text and answering questions.', ['text', 'question']],
    ['Nouns and verbs', 'Naming words and doing words in your language.', ['noun', 'verb']],
    ['Writing a paragraph', 'Writing a few sentences about one idea.', ['paragraph', 'write']],
  ]),
  ...make('Grade 4', ZL, 'bwalya', 'z', [
    ['Proverbs and riddles', 'Learning proverbs and riddles and what they teach.', ['proverb', 'riddle']],
    ['Grammar basics', 'Singular and plural and simple tenses.', ['plural', 'tense']],
    ['Letters and stories', 'Writing a letter and a short story.', ['letter', 'story']],
  ]),
  ...make('Grade 5', ZL, 'bwalya', 'z', [
    ['Comprehension', 'Reading longer texts and answering questions.', ['comprehension', 'meaning']],
    ['Noun classes and agreement', 'How words agree in your language.', ['noun class', 'agreement']],
    ['Composition', 'Writing a story or a description.', ['plan', 'story']],
  ]),
  ...make('Grade 6', ZL, 'bwalya', 'z', [
    ['Reading and summary', 'Reading and summarising a text.', ['summary', 'text']],
    ['Grammar revision', 'Tenses, sentences and punctuation.', ['tense', 'punctuation']],
    ['Culture and oral literature', 'Traditional stories, songs and customs.', ['oral', 'culture']],
  ]),
];
