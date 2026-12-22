// Extra school subjects: Religious Education 2044 and 2046, Geometrical and Mechanical Drawing,
// Home Economics, Fashion and Fabrics, Design and Technology, Physical Education, Music,
// Woodwork, Metalwork, French and Chinese.
//
// NOTE: these lists were drafted for Kasukulu and need a subject teacher's review against the
// current ECZ / CDC syllabus before learners rely on them.
import type { FormTopic, FormName } from './formTypes.ts';

type Row = [unit: string, title: string, summary: string, points: string[]];

function build(prefix: string, form: FormName, rows: Row[]): FormTopic[] {
  const n = form.replace('Form ', '');
  return rows.map(([unit, title, summary, keyPoints], i) => ({
    id: `${prefix}-f${n}-${String(i + 1).padStart(2, '0')}`,
    form,
    unit,
    title,
    summary,
    keyPoints,
  }));
}

/* ---------- Religious Education 2044 (life themes) ---------- */
export const RE_2044_TOPICS: FormTopic[] = [
  ...build('re44', 'Form 3', [
    ['1. Living in a Changing Society', 'Change in Zambia since Independence', 'How life in Zambia has changed since Independence and what Christians, African tradition and the Bible say about change.', ['Changes in family and village life', 'The present situation and African tradition', 'Biblical teaching on change']],
    ['1. Living in a Changing Society', 'Work and stewardship', 'Why people work, the difference between paid and communal work, and how God wants us to look after what we are given.', ['Salaried work and communal work', 'Stewardship of time and talents', 'The Bible on work and rest']],
    ['1. Living in a Changing Society', 'Leisure and constructive use of time', 'How to use free time in a way that builds the person and the community.', ['Traditional and modern leisure', 'Dangers of idleness and bad company', 'Rest in the Bible']],
    ['2. Order and Freedom in Society', 'Justice and law in society', 'What justice means in Zambia, in African tradition and in the Bible.', ['Traditional ways of settling disputes', 'Courts and the law today', 'Prophets and justice']],
    ['2. Order and Freedom in Society', 'Leadership and loyalty', 'The qualities of a good leader and why loyalty matters.', ['Traditional chiefs and modern leaders', 'Servant leadership in the Bible', 'Loyalty and obedience']],
    ['2. Order and Freedom in Society', 'True worship and social justice', 'Why the prophets taught that worship without justice is empty.', ['Amos and Isaiah on worship', 'Care for the poor', 'Churches and justice today']],
  ]),
  ...build('re44', 'Form 4', [
    ['3. Life', 'Happiness and success', 'What a happy and successful life means to Zambians, in tradition and in the Bible.', ['Traditional ideas of a good life', 'The Christian view of success', 'Wisdom writings']],
    ['3. Life', 'Death and life after death', 'Beliefs about death, the ancestors and the Christian hope of resurrection.', ['Burial customs and ancestors', 'Christian teaching on resurrection', 'Comforting the bereaved']],
    ['4. Man and Woman', 'Family and marriage', 'The meaning of family, marriage and faithfulness in African custom and in the Bible.', ['Traditional marriage customs', 'Christian marriage', 'Faithfulness and its challenges']],
    ['4. Man and Woman', 'Initiation and the roles of women and men', 'Initiation ceremonies, the roles of women and men, and respect between them.', ['Purpose of initiation', 'Equality and respect', 'Biblical teaching on men and women']],
    ['5. Faith and Love', 'The search for God', 'How people in Africa have searched for God and how the Bible answers that search.', ['Traditional belief in God', 'Turning away from God', 'Christian faith']],
    ['5. Faith and Love', 'Christian love and public life', 'How Christians show love in the community and take part in public life in Zambia.', ['Love of neighbour', 'Christians and politics', 'Service to the nation']],
  ]),
];

/* ---------- Religious Education 2046 (Luke, Acts and Christian behaviour) ---------- */
export const RE_2046_TOPICS: FormTopic[] = [
  ...build('re46', 'Form 3', [
    ['Part 1. Themes from the Gospel of Luke', 'Birth and infancy of John and Jesus', 'The announcements, births and childhood of John the Baptist and Jesus in Luke 1 and 2.', ['The angel and Zechariah and Mary', 'The birth of Jesus and the shepherds', 'Values we learn and how to apply them in Zambia']],
    ['Part 1. Themes from the Gospel of Luke', 'John the Baptist, the baptism and the temptation of Jesus', 'John\'s preaching, the baptism of Jesus and his temptation in the wilderness.', ['John\'s message of repentance', 'Baptism of Jesus', 'The three temptations']],
    ['Part 1. Themes from the Gospel of Luke', 'Miracles of Jesus', 'Healing miracles, nature miracles and the casting out of evil spirits.', ['Set miracle passages', 'What each miracle teaches', 'Faith and healing today']],
    ['Part 1. Themes from the Gospel of Luke', 'The Kingdom of God', 'What Jesus taught about the Kingdom of God, mainly through parables.', ['Parables of the Kingdom', 'The cost of following Jesus', 'Living by Kingdom values']],
    ['Part 1. Themes from the Gospel of Luke', 'Jesus\' attitudes to people', 'How Jesus treated the poor, women, children, sinners and outsiders.', ['Compassion and forgiveness', 'The Good Samaritan', 'Respect for all in Zambia']],
    ['Part 1. Themes from the Gospel of Luke', 'Prayer and judgement', 'Jesus\' teaching on prayer, on watchfulness and on judgement.', ['The Lord\'s Prayer', 'Persistence in prayer', 'Preparing for judgement']],
  ]),
  ...build('re46', 'Form 4', [
    ['Part 1. Themes from the Gospel of Luke', 'Suffering, the Last Supper and the crucifixion', 'The last week of Jesus: the Last Supper, trial, crucifixion and burial.', ['The Last Supper and Holy Communion', 'Trial and crucifixion', 'Suffering and forgiveness']],
    ['Part 1. Themes from the Gospel of Luke', 'The resurrection and ascension', 'The empty tomb, the appearances of the risen Jesus and his ascension.', ['Emmaus road', 'Meaning of the resurrection', 'Hope for Christians']],
    ['Part 2. Christian witness and behaviour', 'Pentecost and the early Church', 'The coming of the Holy Spirit and the growth of the early Church in Acts.', ['Pentecost', 'Sharing and community life', 'Peter and the first converts']],
    ['Part 2. Christian witness and behaviour', 'Mission, persecution and resolving conflict', 'How the Gospel spread across cultures, how Christians suffered and how the Church settled disputes.', ['Philip and Paul as missionaries', 'Persecution of Christians', 'The Council of Jerusalem']],
    ['Part 2. Christian witness and behaviour', 'Christian attitudes to work, money and leadership', 'How Christians should think about work, leisure, money, possessions and leadership.', ['Work and leisure', 'Money and possessions', 'Leaders as servants']],
    ['Part 2. Christian witness and behaviour', 'Marriage, sex and family life', 'Christian teaching on sex, marriage and the relationship between parents and children.', ['Marriage and faithfulness', 'Responsible behaviour', 'Duties of parents and children']],
  ]),
];

/* ---------- Geometrical and Mechanical Drawing ---------- */
export const GMD_TOPICS: FormTopic[] = [
  ...build('gmd', 'Form 3', [
    ['1. Drawing basics', 'Drawing instruments and lines', 'Using drawing tools correctly and drawing the standard types of line.', ['Set squares, compass and scale rule', 'Types and thickness of lines', 'Lettering and title blocks']],
    ['1. Drawing basics', 'Scales', 'Drawing to reduce, enlarge or keep the real size.', ['Reducing and enlarging scales', 'Plain scales', 'Reading a scale']],
    ['2. Plane geometry', 'Constructing lines, angles and polygons', 'Constructing bisectors, perpendiculars, angles, triangles and regular polygons.', ['Bisecting lines and angles', 'Regular polygons', 'Triangles from given sides']],
    ['2. Plane geometry', 'Circles, tangents and arcs', 'Drawing circles, tangents, and joining lines with arcs.', ['Tangent to a circle', 'Blending arcs', 'Inscribed and circumscribed circles']],
    ['2. Plane geometry', 'Loci', 'Tracing the path of a point that moves by a rule.', ['Locus of a point on a link', 'Cam and cycloid paths', 'Helix']],
    ['3. Solid geometry', 'Orthographic projection', 'Showing an object in front, side and plan views.', ['First angle projection', 'Third angle projection', 'Choosing the best views']],
    ['3. Solid geometry', 'Pictorial drawing', 'Drawing objects so they look three-dimensional.', ['Isometric drawing', 'Oblique drawing', 'Isometric circles']],
  ]),
  ...build('gmd', 'Form 4', [
    ['3. Solid geometry', 'Auxiliary views', 'Drawing a view of a slanted surface to show its true shape.', ['Auxiliary plans', 'Auxiliary elevations', 'True lengths']],
    ['3. Solid geometry', 'Sections and sectional views', 'Cutting an object to show the inside.', ['Cutting planes', 'Hatching rules', 'Full and half sections']],
    ['4. Development and intersection', 'Development of surfaces', 'Opening out solids into flat patterns.', ['Prisms and cylinders', 'Pyramids and cones', 'Truncated solids']],
    ['4. Development and intersection', 'Intersection of solids', 'Finding the line where two solids meet.', ['Cylinder meeting a cylinder', 'Prism meeting a prism', 'Curves of intersection']],
    ['5. Mechanical drawing', 'Fasteners and joints', 'Drawing screws, bolts, nuts, rivets and welded joints.', ['Screw thread forms', 'Bolt and nut proportions', 'Rivet and weld symbols']],
    ['5. Mechanical drawing', 'Assembly and detail drawings', 'Drawing the parts of a machine and how they fit together.', ['Parts list', 'Dimensioning', 'Tolerances and fits']],
    ['5. Mechanical drawing', 'Machine elements and engineering curves', 'Drawing gears, cams, pulleys and conic sections.', ['Gear teeth', 'Cam profiles', 'Ellipse, parabola and hyperbola']],
  ]),
];

/* ---------- Home Economics ---------- */
export const HOME_ECONOMICS_TOPICS: FormTopic[] = [
  ...build('hec', 'Form 1', [
    ['1. Food and nutrition', 'Nutrients and food groups', 'The main nutrients, where they come from and what they do for the body.', ['Carbohydrates, proteins and fats', 'Vitamins and minerals', 'The food groups in Zambia']],
    ['1. Food and nutrition', 'Kitchen safety and hygiene', 'Staying safe and clean when working with food.', ['Personal hygiene', 'Safe use of equipment', 'Storing food safely']],
    ['2. Home management', 'Caring for the home', 'Cleaning, tidying and caring for rooms and household items.', ['Cleaning methods', 'Waste disposal', 'Household safety']],
  ]),
  ...build('hec', 'Form 2', [
    ['1. Food and nutrition', 'Planning balanced meals', 'Planning meals that give the body what it needs at low cost.', ['Meals for different ages', 'Using local foods', 'Budgeting for food']],
    ['1. Food and nutrition', 'Cooking methods', 'Boiling, frying, baking, steaming and roasting.', ['Choosing a method', 'Keeping nutrients', 'Safe cooking']],
    ['2. Home management', 'Family resources and money', 'Managing the time, money and skills of a family.', ['Making a simple budget', 'Saving', 'Shopping wisely']],
  ]),
  ...build('hec', 'Form 3', [
    ['1. Food and nutrition', 'Food preservation', 'Keeping food safe and fresh for longer.', ['Drying, salting and smoking', 'Bottling and freezing', 'Causes of food spoilage']],
    ['1. Food and nutrition', 'Special diets and nutrition problems', 'Diets for illness and the causes of malnutrition.', ['Malnutrition in Zambia', 'Diets for diabetes and HIV', 'Feeding babies and the elderly']],
    ['2. Home and family', 'Child care and family health', 'Caring for babies and children and keeping a family healthy.', ['Stages of child growth', 'Common illnesses', 'First aid at home']],
  ]),
  ...build('hec', 'Form 4', [
    ['1. Food and nutrition', 'Food laws and consumer education', 'Reading labels and knowing your rights as a buyer.', ['Food labels', 'Food standards', 'Consumer rights']],
    ['2. Home and family', 'Housing and household equipment', 'Choosing, using and caring for a house and its equipment.', ['Choosing a house', 'Furniture and fittings', 'Care of equipment']],
    ['2. Home and family', 'Home enterprise and entrepreneurship', 'Using home skills to earn an income.', ['Choosing a product', 'Costing and pricing', 'Keeping simple records']],
  ]),
];

/* ---------- Fashion and Fabrics ---------- */
export const FASHION_TOPICS: FormTopic[] = [
  ...build('fab', 'Form 3', [
    ['1. Fibres and fabrics', 'Textile fibres', 'Natural and man-made fibres and what they are like.', ['Cotton, wool and silk', 'Nylon and polyester', 'Choosing a fibre for a purpose']],
    ['1. Fibres and fabrics', 'Fabric making and finishing', 'How fabrics are woven, knitted and finished.', ['Weaving and knitting', 'Dyeing and printing', 'Finishes']],
    ['2. Clothing construction', 'Tools, equipment and the sewing machine', 'Using hand and machine sewing tools safely.', ['Parts of the sewing machine', 'Basic stitches', 'Taking measurements']],
    ['2. Clothing construction', 'Patterns and making a simple garment', 'Using patterns and making a simple item.', ['Reading a pattern', 'Cutting out', 'Seams and hems']],
  ]),
  ...build('fab', 'Form 4', [
    ['2. Clothing construction', 'Fashion design and garment construction', 'Designing and sewing a complete garment.', ['Design principles', 'Fitting and altering', 'Finishing']],
    ['3. Care of clothes', 'Laundry and care of clothes', 'Washing, drying, ironing and mending clothes.', ['Care labels', 'Stain removal', 'Mending']],
    ['4. Fashion in business', 'Fashion, textile crafts and enterprise', 'Using fashion and fabric skills to earn money.', ['Chitenge and traditional fashion', 'Costing a garment', 'Selling and marketing']],
  ]),
];

/* ---------- Design and Technology ---------- */
export const DESIGN_TECH_TOPICS: FormTopic[] = [
  ...build('dnt', 'Form 1', [
    ['1. Design process', 'Identifying needs and making a design brief', 'Finding a need and writing a clear design brief.', ['Needs and wants', 'Writing a brief', 'Research']],
    ['1. Design process', 'Sketching and simple drawings', 'Showing ideas through sketches.', ['Freehand sketches', 'Simple labelled drawings', 'Choosing the best idea']],
    ['2. Materials and tools', 'Materials and their properties', 'The properties of wood, metal, plastics and others.', ['Hardness and strength', 'Choosing materials', 'Safety']],
  ]),
  ...build('dnt', 'Form 2', [
    ['1. Design process', 'Making and testing a product', 'Making a simple product and checking whether it works.', ['Planning the steps', 'Making', 'Testing and improving']],
    ['2. Materials and tools', 'Hand tools and workshop safety', 'Using hand tools correctly and safely.', ['Measuring and marking tools', 'Cutting and shaping tools', 'Workshop rules']],
    ['3. Structures and energy', 'Simple structures and mechanisms', 'How frames, levers and gears work.', ['Strong shapes', 'Levers and pulleys', 'Gears']],
  ]),
  ...build('dnt', 'Form 3', [
    ['1. Design process', 'Design projects and portfolios', 'Planning a project and keeping a design portfolio.', ['Design folder', 'Working drawings', 'Evaluating the product']],
    ['3. Structures and energy', 'Electronics and energy', 'Simple circuits and sources of energy.', ['Components and circuits', 'Solar energy', 'Saving energy']],
    ['4. Technology and society', 'Technology and the environment', 'How technology affects people and the environment.', ['Recycling', 'Appropriate technology', 'Pollution']],
  ]),
  ...build('dnt', 'Form 4', [
    ['1. Design process', 'Product design and production', 'Taking a design from idea to a finished product.', ['Prototypes', 'Batch production', 'Quality control']],
    ['4. Technology and society', 'Enterprise and marketing of products', 'Pricing and selling what you make.', ['Costing', 'Marketing', 'Starting a small business']],
    ['4. Technology and society', 'Careers in design and technology', 'Jobs and training in design and technology.', ['Trades and professions', 'Skills for work', 'TEVET and further study']],
  ]),
];

/* ---------- Physical Education ---------- */
export const PE_TOPICS: FormTopic[] = [
  ...build('phe', 'Form 1', [
    ['1. Fitness and health', 'Components of fitness', 'The parts of fitness and how to improve them.', ['Strength, speed and stamina', 'Flexibility', 'Warm up and cool down']],
    ['2. Games and sports', 'Rules and skills of team games', 'Basic skills and rules of football, netball and volleyball.', ['Passing and shooting', 'Positions and rules', 'Fair play']],
    ['3. Athletics', 'Track and field events', 'Basic running, jumping and throwing events.', ['Sprints and relays', 'Long jump', 'Throwing events']],
  ]),
  ...build('phe', 'Form 2', [
    ['1. Fitness and health', 'Exercise and the body', 'What exercise does to the heart, lungs and muscles.', ['Heart and breathing rate', 'Muscles and bones', 'Rest and sleep']],
    ['2. Games and sports', 'Tactics in team games', 'Attack, defence and teamwork.', ['Formations', 'Communication', 'Referee signals']],
    ['4. Safety', 'Sports injuries and first aid', 'Preventing and treating common sports injuries.', ['Sprains and cramps', 'RICE treatment', 'Safe equipment']],
  ]),
  ...build('phe', 'Form 3', [
    ['1. Fitness and health', 'Training methods and programmes', 'Planning a training programme.', ['Interval and circuit training', 'Principles of training', 'Measuring progress']],
    ['5. Sport and society', 'Sport administration in Zambia', 'How sport is organised from school to national level.', ['Clubs and associations', 'Officials', 'Sport and national unity']],
    ['4. Safety', 'Nutrition and drugs in sport', 'Food for sport and the dangers of drugs.', ['Diet for athletes', 'Doping', 'Alcohol and smoking']],
  ]),
  ...build('phe', 'Form 4', [
    ['6. Body science', 'Anatomy and physiology for sport', 'The body systems used in sport.', ['Skeletal and muscular system', 'Circulation and respiration', 'Energy for exercise']],
    ['5. Sport and society', 'Sport careers and recreation', 'Careers in sport and recreation for life.', ['Coaching and officiating', 'Lifelong fitness', 'HIV/AIDS and sport']],
    ['2. Games and sports', 'Skills assessment and leadership', 'Leading a team and judging performance.', ['Captaining a team', 'Analysing performance', 'Organising a competition']],
  ]),
];

/* ---------- Music ---------- */
export const MUSIC_TOPICS: FormTopic[] = [
  ...build('mus', 'Form 1', [
    ['1. Theory', 'Reading music notation', 'Notes, rests and the staff.', ['Note values', 'The treble clef', 'Time signatures']],
    ['2. Zambian music', 'Traditional music of Zambia', 'The music and dances of Zambia\'s peoples.', ['Songs for ceremonies', 'Traditional dances', 'Singing in groups']],
    ['3. Performing', 'Singing and breathing', 'Using the voice well.', ['Posture and breathing', 'Singing in unison', 'Singing in parts']],
  ]),
  ...build('mus', 'Form 2', [
    ['1. Theory', 'Scales and key signatures', 'Major scales and how to find the key of a piece.', ['C, G and F major', 'Key signatures', 'Intervals']],
    ['4. Instruments', 'Traditional and modern instruments', 'Families of instruments and how they make sound.', ['Drums and xylophones', 'Strings and wind', 'Care of instruments']],
    ['3. Performing', 'Rhythm and group performance', 'Keeping a steady beat when playing together.', ['Clapping rhythms', 'Call and response', 'Ensemble playing']],
  ]),
  ...build('mus', 'Form 3', [
    ['1. Theory', 'Harmony and chords', 'Simple chords and how they fit a melody.', ['Primary chords', 'Cadences', 'Four-part writing']],
    ['5. History', 'Music in African and world history', 'How music has developed in Africa and elsewhere.', ['African popular music', 'Church and gospel music', 'Western classical music']],
    ['6. Composing', 'Composing a simple melody', 'Writing a short melody and words.', ['Melody shape', 'Setting words', 'Writing it down']],
  ]),
  ...build('mus', 'Form 4', [
    ['1. Theory', 'Music analysis and listening', 'Listening to a piece and describing what you hear.', ['Texture and form', 'Dynamics and tempo', 'Writing about music']],
    ['3. Performing', 'Solo and group performance', 'Preparing a performance for an audience.', ['Practice methods', 'Stage presence', 'Accompaniment']],
    ['7. Music business', 'Music careers and copyright', 'Making a living from music.', ['Recording and promotion', 'Copyright', 'Careers in music']],
  ]),
];

/* ---------- Woodwork ---------- */
export const WOODWORK_TOPICS: FormTopic[] = [
  ...build('wood', 'Form 3', [
    ['1. Wood and materials', 'Types and uses of wood', 'Hardwoods, softwoods and manufactured boards.', ['Choosing timber', 'Seasoning and defects', 'Plywood and chipboard']],
    ['2. Tools and processes', 'Hand tools and marking out', 'Measuring, marking, sawing, planing and chiselling.', ['Marking gauge and try square', 'Saws and planes', 'Care of tools']],
    ['3. Joints', 'Wood joints', 'Making the common joints in furniture.', ['Butt and halving joints', 'Mortise and tenon', 'Dovetail and dowel joints']],
    ['4. Safety', 'Workshop safety and machines', 'Working safely with hand and power tools.', ['Safe use of power tools', 'Dust and noise', 'First aid']],
  ]),
  ...build('wood', 'Form 4', [
    ['5. Making furniture', 'Making a project from a drawing', 'Reading a working drawing and making an article.', ['Cutting list', 'Assembly', 'Gluing and clamping']],
    ['6. Finishing', 'Wood finishing and preservation', 'Sanding, painting, varnishing and protecting wood.', ['Surface preparation', 'Paints and varnishes', 'Termites and rot']],
    ['7. Business', 'Costing and starting a carpentry business', 'Pricing a job and running a workshop.', ['Material costs', 'Quotations', 'Marketing your work']],
  ]),
];

/* ---------- Metalwork ---------- */
export const METALWORK_TOPICS: FormTopic[] = [
  ...build('metal', 'Form 3', [
    ['1. Metals', 'Types and properties of metals', 'Ferrous and non-ferrous metals and what they are like.', ['Steel, iron and aluminium', 'Hardness and strength', 'Alloys']],
    ['2. Tools and processes', 'Hand tools and marking out', 'Measuring, marking, cutting and filing metal.', ['Hacksaw and files', 'Marking out', 'Drilling']],
    ['3. Processes', 'Bending, forging and heat treatment', 'Shaping metal with heat and force.', ['Forging', 'Annealing and hardening', 'Sheet metal work']],
    ['4. Safety', 'Workshop safety', 'Working safely in the metal workshop.', ['Protective clothing', 'Machine safety', 'Fire and first aid']],
  ]),
  ...build('metal', 'Form 4', [
    ['5. Joining', 'Welding, brazing and soldering', 'Joining metal parts.', ['Arc welding', 'Brazing and soldering', 'Riveting and bolting']],
    ['6. Making', 'Making a project from a drawing', 'Reading a working drawing and making an article.', ['Cutting list', 'Assembly', 'Finishing']],
    ['7. Business', 'Corrosion, finishing and enterprise', 'Protecting metal and earning from metal skills.', ['Rust prevention', 'Painting and galvanising', 'Costing a job']],
  ]),
];

/* ---------- French ---------- */
export const FRENCH_TOPICS: FormTopic[] = [
  ...build('fre', "Form 1", [["1.1 Phonetics", "French Alphabet, Sounds, Liaison and Spelling Marks", "Develop accurate French pronunciation through the alphabet, vowel and consonant sounds, liaison and accent marks.", ["Recite the French alphabet","Produce vowel, consonant and nasal sounds","Apply liaison and French spelling marks"]]]),
  ...build('fre', "Form 1", [["1.2 Greetings", "Formal and Informal Greetings", "Greet people appropriately and use basic articles in familiar situations.", ["Use greetings at different times of day","Choose tu or vous appropriately","Use definite and indefinite articles"]]]),
  ...build('fre', "Form 1", [["1.3 Everyday Communication", "Introductions and Personal Information", "Introduce oneself and others and exchange basic personal information.", ["Give names and personal details","Ask and answer simple questions","Use common expressions in short dialogues"]]]),
  ...build('fre', "Form 1", [["1.4 Daily Life", "Family, School and Home", "Describe family, school and home using basic French vocabulary.", ["Name family members and household items","Describe school life","Construct simple present-tense sentences"]]]),
  ...build('fre', "Form 1", [["1.5 Reading and Writing", "Basic Reading and Written Expression", "Read short passages and write simple messages and descriptions in French.", ["Identify main information in short texts","Write simple sentences and messages","Use basic punctuation and spelling"]]]),
  ...build('fre', "Form 1", [["1.6 Environment and Weather", "Weather and Seasons", "Describe weather, seasons, clothes and activities in French.", ["Name seasons and weather conditions","Describe clothes and seasonal activities","Discuss factors affecting weather in Zambia"]]]),
  ...build('fre', "Form 2", [["2.1 Permission and Prohibition", "Asking Permission and Interpreting Signs", "Ask for, give or refuse permission and interpret prohibitive and non-prohibitive signs.", ["Use expressions for permission","Interpret signs and instructions","Write simple rules and notices"]]]),
  ...build('fre', "Form 2", [["2.2 Possibility and Impossibility", "Expressing What Can and Cannot Be Done", "Express possibility and impossibility in everyday situations.", ["Use expressions of possibility","Explain why an action is impossible","Ask and answer practical questions"]]]),
  ...build('fre', "Form 2", [["2.3 Preferences", "Likes, Dislikes and Conjunctions", "Express preferences and use conjunctions to connect ideas.", ["Express likes and dislikes","Use coordinating conjunctions","Write short connected passages"]]]),
  ...build('fre', "Form 2", [["2.4 Reading and Writing", "Comprehension and Written Communication", "Develop reading comprehension and written expression using syllabus notions.", ["Read and interpret French passages","Write short descriptions and messages","Use appropriate grammar and vocabulary"]]]),
  ...build('fre', "Form 3", [["3.1 Shopping", "Prices, Quality, Quantity, Buying and Selling", "Communicate in French when shopping and comparing goods.", ["Ask for and negotiate prices","Describe quality and quantity","Role-play buying and selling"]]]),
  ...build('fre', "Form 3", [["3.2 Everyday Transactions", "Services and Practical Communication", "Use French to obtain information and communicate in practical everyday contexts.", ["Ask and respond to questions","Use appropriate transactional expressions","Read and write short practical texts"]]]),
  ...build('fre', "Form 3", [["3.3 Society and Citizenship", "Social Issues and Community Life", "Discuss community and social issues in French using relevant vocabulary.", ["Express opinions and give reasons","Discuss social responsibilities","Write short compositions on familiar issues"]]]),
  ...build('fre', "Form 3", [["3.4 Language Structures", "Grammar and Extended Expression", "Strengthen grammatical accuracy and the ability to express more complex ideas.", ["Use relevant verb forms and pronouns","Connect ideas in longer sentences","Interpret and produce extended texts"]]]),
  ...build('fre', "Form 4", [["4.1 Encounter", "Conversations", "Initiate, maintain and end conversations using appropriate French expressions.", ["Use expressions for opening and closing conversations","Role-play everyday conversations","Write simple dialogues"]]]),
  ...build('fre', "Form 4", [["4.2 Tourism", "Tourist Attractions, Wildlife and Travel", "Give information in French about tourist attractions, wildlife and travel in Zambia and Francophone countries.", ["Describe Zambian tourist attractions and their benefits","Explain the importance of wildlife","Identify Francophone countries and discuss travel"]]]),
  ...build('fre', "Form 4", [["4.3 Music", "Musical Instruments and Zambian-French Music", "Describe musical instruments and compare Zambian and French music.", ["Name and describe musical instruments","Compare Zambian and French music","Discuss music in spoken and written French"]]]),
  ...build('fre', "Form 4", [["4.4 Narrative Communication", "Past Events and Short Stories", "Narrate past events, use direct and indirect speech and analyse short stories.", ["Narrate events in the past","Convert direct and indirect speech","Analyse and write short stories"]]]),
  ...build('fre', "Form 4", [["4.5 Future", "Future Plans and Wishes", "Discuss ambitions, plans and wishes using appropriate French expressions.", ["Describe future plans","Express wishes and preferences","Give and ask for advice"]]]),
  ...build('fre', "Form 4", [["4.6 Employment", "Careers and Job Applications", "Discuss careers and respond to job advertisements in French.", ["Describe different careers","Interpret job advertisements","Write an application letter"]]]),
  ...build('fre', "Form 4", [["4.7–4.10 Society and Environment", "Democracy, Education, Health and Environment", "Discuss civic, educational, health and environmental issues in French.", ["Explain characteristics of democracy","Compare education systems","Discuss health, disease prevention and climate change"]]]),
];

/* ---------- Chinese ---------- */
export const CHINESE_TOPICS: FormTopic[] = [
  ...build('chi', 'Form 3', [
    ['1. Sounds and writing', 'Pinyin and tones', 'Reading Chinese sounds written in letters and the four tones.', ['Initials and finals', 'The four tones', 'Reading pinyin']],
    ['1. Sounds and writing', 'Chinese characters and strokes', 'The basic strokes and the order for writing characters.', ['Stroke order', 'Common radicals', 'Writing simple characters']],
    ['2. Everyday Chinese', 'Greetings and introductions', 'Saying hello and talking about yourself.', ['Nǐ hǎo', 'Name, age and country', 'Numbers 1 to 100']],
    ['2. Everyday Chinese', 'Family and school', 'Talking about family and school.', ['Family words', 'School subjects', 'Days and dates']],
  ]),
  ...build('chi', 'Form 4', [
    ['3. Communication', 'Food, shopping and travel', 'Buying things, ordering food and getting around.', ['Prices and money', 'Ordering food', 'Directions']],
    ['4. Grammar', 'Basic sentence patterns', 'Building simple sentences in Chinese.', ['Word order', 'Measure words', 'Questions with ma and ne']],
    ['5. Culture', 'Chinese culture and festivals', 'Festivals and customs in China.', ['Spring Festival', 'Food and tea', 'China and Zambia']],
  ]),
];
