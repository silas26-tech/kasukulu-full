// Extra school subjects: Religious Education 2044 and 2046, Geometrical and Mechanical Drawing,
// Home Economics, Fashion and Fabrics, Design and Technology, Physical Education, Music,
// Woodwork, Metalwork, French and Chinese.
//
// Audit note: Fashion and Fabrics, Physical Education, Music Arts and French topic arrays
// have been checked against the 2024 CDC Form 1–4 scope and sequence and are used in the CBC feed.
// Other draft arrays in this file remain excluded from learner-facing Form 1–4 syllabus topics
// until they are checked against their corresponding official CDC syllabuses.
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

  ...build('fab', 'Form 1', [
    ['Introduction to textile and clothing', 'Introduction to textile and clothing', 'Explore fashion and fabrics as a subject and identify careers and work ethics in the textile and clothing industry.', ['Concepts in fashion and fabrics', 'Career opportunities', 'Work ethics']],
    ['Fashion and Fabrics Workroom', 'Workroom safety and first aid', 'Apply safety rules and basic first aid in the Fashion and Fabrics workroom.', ['Safety rules', 'First aid', 'Safe work habits']],
    ['Personal Hygiene and Fashion', 'Personal hygiene and grooming', 'Practise good grooming and health habits in fashion-related activities.', ['Good grooming', 'Health habits', 'Personal presentation']],
    ['Clothing', 'Clothing and wardrobe planning', 'Identify functional clothing and make appropriate clothing choices for different purposes and cultures.', ['Functional clothing', 'Wardrobe planning', 'Dress code, culture and accessories']],
    ['Tools and Equipment', 'Needlework tools and sewing machine', 'Identify and use basic needlework tools and sewing equipment safely.', ['Needlework equipment', 'Sewing machine', 'Care and safety']],
    ['Fibres and Fabrics', 'Fibres, yarns, fabrics and colour application', 'Describe fibres, yarns and fabrics and explore methods of applying colour.', ['Types of fibres', 'Yarns and fabrics', 'Colour application']],
    ['Clothing Designs', 'Clothing design', 'Apply elements and principles of design when planning clothing for different figure types.', ['Elements of design', 'Principles of design', 'Figure types']],
    ['Construction Processes', 'Stitches and pressing', 'Use basic stitches and pressing techniques in clothing construction.', ['Hand stitches', 'Machine stitches', 'Pressing and ironing']],
    ['Garment Construction', 'Garment construction basics', 'Use notions, pattern markings and basic garment construction processes.', ['Notions and pattern markings', 'Seams and disposal of fullness', 'Pockets and waistline finishes']],
  ]),
  ...build('fab', 'Form 2', [
    ['Safety', 'Environmental impact of textile production', 'Explain how textile production affects the environment and how impacts can be reduced.', ['Textile waste', 'Pollution and resource use', 'Sustainable practices']],
    ['Grooming', 'Cosmetology in the fashion industry', 'Explore grooming and cosmetology practices relevant to the fashion industry.', ['Personal grooming', 'Cosmetology services', 'Hygiene and safety']],
    ['Wardrobe Planning', 'Millinery and wardrobe planning', 'Explore millinery and plan clothing and accessories for different occasions.', ['Millinery', 'Wardrobe planning', 'Style and occasion']],
    ['Tools and Equipment', 'The sewing machine', 'Operate and maintain a sewing machine safely.', ['Parts and functions', 'Machine operation', 'Care and maintenance']],
    ['Fibres, Yarns and Fabrics', 'Production of yarns and fabrics', 'Explain how yarns and fabrics are produced.', ['Fibre preparation', 'Yarn production', 'Fabric construction']],
    ['Colour Application', 'Colour combination', 'Apply colour principles when selecting and combining colours in textile work.', ['Colour wheel', 'Colour schemes', 'Colour in clothing']],
    ['Textile Design', 'Forms and principles of textile design', 'Create textile designs using appropriate forms and principles.', ['Forms of design', 'Principles of design', 'Culture and design']],
    ['Construction Processes', 'Garment construction processes', 'Construct garment details using appropriate processes and finishes.', ['Crossway strips and openings', 'Fastenings', 'Neckline and armhole finishes']],
    ['Crafts', 'Basketry', 'Use basketry techniques to produce a useful craft item.', ['Materials and tools', 'Weaving techniques', 'Finishing']],
    ['Clothing', 'Care and maintenance of clothes', 'Care for clothing and textile products to extend their useful life.', ['Washing and drying', 'Ironing and storage', 'Repair and maintenance']],
    ['Consumer Education', 'Consumer rights and responsibilities', 'Make informed choices when purchasing clothing and textile products.', ['Consumer rights', 'Consumer responsibilities', 'Product quality']],
  ]),
  ...build('fab', 'Form 3', [
    ['Grooming and Personal Hygiene', 'Cosmetology in Fashion and Fabrics', 'Apply appropriate cosmetology and personal hygiene practices in fashion contexts.', ['Cosmetology practices', 'Personal hygiene', 'Professional conduct']],
    ['Wardrobe Planning', 'Millinery', 'Design and make millinery items as part of wardrobe planning.', ['Millinery styles', 'Materials and tools', 'Construction and finishing']],
    ['Tools and Equipment', 'Knitting machine', 'Operate and care for a knitting machine and use it to produce textile items.', ['Machine parts', 'Machine operation', 'Safety and maintenance']],
    ['Fibres, Yarns and Fabrics', 'Production of yarns and fabrics', 'Explore the production and characteristics of yarns and fabrics.', ['Fibre and yarn properties', 'Fabric production', 'Fabric selection']],
    ['Textile Design', 'Textile design and culture', 'Develop textile designs using design principles and cultural influences.', ['Forms of design', 'Principles of design', 'Culture and design']],
    ['Pattern Drafting', 'Uses of paper patterns', 'Interpret and use paper patterns in garment construction.', ['Pattern symbols', 'Pattern layout', 'Pattern adaptation']],
    ['Construction Processes', 'Advanced garment construction', 'Construct garment features using suitable methods and finishes.', ['Interfacing, interlining and lining', 'Sleeves, cuffs and collars', 'Hems and hem finishes']],
  ]),
  ...build('fab', 'Form 4', [
    ['Wardrobe Planning', 'Figure faults and irregularities', 'Select clothing styles that accommodate different figure types and irregularities.', ['Figure analysis', 'Style selection', 'Wardrobe planning']],
    ['Fibres, Yarns and Fabrics', 'Fabric finishes, blending and mixing', 'Explain fabric finishes and the blending and mixing of fibres.', ['Fabric finishes', 'Fibre blending', 'Fibre mixing']],
    ['Pattern Drafting', 'Uses of paper patterns', 'Use and adapt paper patterns to support accurate garment construction.', ['Pattern selection', 'Pattern layout', 'Pattern adaptation']],
    ['Crafts', 'Bead work', 'Use beadwork techniques to produce and finish textile craft items.', ['Materials and tools', 'Beadwork techniques', 'Finishing']],
    ['Embroidery and Soft Furnishings', 'Embroidery techniques', 'Apply embroidery techniques to decorate textile products and soft furnishings.', ['Embroidery stitches', 'Design transfer', 'Decorative finishing']],
    ['Care and Maintenance of Clothes and other Textile Products', 'Recycling and textile exhibition', 'Maintain, recycle and present textile products responsibly.', ['Recycling', 'Care and maintenance', 'Textile exhibition']],
    ['Consumer Education', 'Principles of shopping', 'Apply consumer principles when selecting and purchasing clothing and textile products.', ['Shopping decisions', 'Quality and value', 'Consumer information']],
    ['Entrepreneurship', 'Fashion and fabrics enterprise', 'Explore market research and enterprise opportunities in fashion and fabrics.', ['Market research', 'Enterprise development', 'Product presentation and selling']],
  ]),
];

/* ---------- Design and Technology ---------- */
export const DESIGN_TECH_TOPICS: FormTopic[] = [

  ...build('dnt', 'Form 1', [
    ['Materials and Manufacturing', 'Safety, materials and manufacturing', 'Apply workplace safety and use timber, manufactured boards, metals, plastics and other materials in making products.', ['Personal and workplace safety, first aid and fire fighting', 'Material properties and sustainable use', 'Joining methods and holding tools']],
    ['Graphic Communication', 'Drafting aids, plane geometry and CAD', 'Use drawing instruments and geometric construction to communicate design ideas.', ['Drafting aids and lettering', 'Constructing lines, angles, triangles and quadrilaterals', 'Symbols and introductory 2D CAD']],
    ['Systems Technology', 'Energy, structures, mechanisms and electronics', 'Apply basic systems concepts to practical design situations.', ['Forms and sources of energy', 'Structures, motion, levers and linkages', 'Electronic components and symbols']],
    ['Research and Entrepreneurship', 'Design process and entrepreneurship', 'Use research and the design process to identify needs and develop a business idea.', ['Problem identification and design brief', 'Research and design specifications', 'Entrepreneurial opportunities and business plan']],
  ]),
  ...build('dnt', 'Form 2', [
    ['Materials and Manufacturing', 'Manufacturing processes and waste management', 'Apply manufacturing processes and manage waste responsibly.', ['Cutting screw threads', 'Heat treatment of metals', 'Waste sorting, disposal, reuse and recycling']],
    ['Graphic Communication', 'Form, plane geometry and technical drawing', 'Produce accurate graphic communication for product design.', ['Form in drawings', 'Circles, tangents, arcs and polygons', 'Pictorial, surface development and orthographic drawings']],
    ['Systems Technology', 'Electricity, energy transformation and mechanisms', 'Construct and analyse electrical and mechanical systems.', ['Domestic electrical circuits and measurements', 'Energy conversion and structural forces', 'Pulleys, belts, chains, sprockets, cranks and electronic circuits']],
    ['Research and Entrepreneurship', 'Product realisation and financial planning', 'Develop a product and prepare the financial and business records needed for an enterprise.', ['Design process and product realisation', 'Financial plans, budgets and start-up capital', 'Business financial records and profit or loss']],
  ]),
  ...build('dnt', 'Form 3', [
    ['Materials and Manufacturing', 'Advanced materials and manufacturing', 'Select and process materials using suitable manufacturing methods.', ['Material properties and selection', 'Manufacturing processes', 'Workshop practice and sustainability']],
    ['Graphic Communication', 'Advanced graphic communication', 'Use advanced drawing and communication techniques to develop and present designs.', ['Technical drawing and projection', 'Computer-aided design', 'Design presentation']],
    ['Systems Technology', 'Systems technology', 'Apply systems concepts to solve practical technological problems.', ['Energy and electrical systems', 'Structures and mechanisms', 'Electronic systems']],
    ['Research and Entrepreneurship', 'Research, design and entrepreneurship', 'Investigate a need, develop a design solution and evaluate its enterprise potential.', ['Research and design process', 'Product development and testing', 'Enterprise planning']],
  ]),
  ...build('dnt', 'Form 4', [
    ['Materials and Manufacturing', 'Materials and manufacturing', 'Apply advanced material selection and manufacturing knowledge in product realisation.', ['Materials and their properties', 'Manufacturing and finishing', 'Quality and sustainability']],
    ['Graphic Communication', 'Graphic communication', 'Communicate design solutions using technical drawings and graphic methods.', ['Technical drawing', 'Graphic representation', 'Computer-aided design']],
    ['Systems Technology', 'Systems technology', 'Integrate energy, structures, mechanisms and electronic systems in design solutions.', ['Energy systems', 'Mechanical systems', 'Electronic systems']],
  ]),
];

/* ---------- Physical Education ---------- */
export const PE_TOPICS: FormTopic[] = [

  ...build('phe', 'Form 1', [
    ['History of Physical Education and Sport', 'History of physical education and sport', 'Explore the development and importance of physical education and sport.', ['Origins and development', 'Sport in Zambia', 'Value of physical activity']],
    ['Physical Education and Health', 'Physical education and health', 'Explain the relationship between physical activity, health and wellbeing.', ['Health and fitness', 'Benefits of exercise', 'Healthy lifestyle']],
    ['Sports Facilities and Equipment', 'Sports facilities and equipment', 'Identify and use sports facilities and equipment safely.', ['Types of facilities', 'Sports equipment', 'Care and safety']],
    ['Movements and Perceptual Motor Learning', 'Movement and perceptual motor learning', 'Develop movement skills and perceptual awareness through physical activities.', ['Locomotor movements', 'Non-locomotor movements', 'Coordination and balance']],
    ['Fitness Activities', 'Fitness activities', 'Develop basic fitness through appropriate physical activities.', ['Components of fitness', 'Fitness exercises', 'Warm-up and cool-down']],
    ['Gymnastics', 'Gymnastics', 'Perform basic gymnastic movements using safe techniques.', ['Body positions', 'Balances and rolls', 'Safety']],
    ['Recreational Games and Activities', 'Recreational games and activities', 'Participate in recreational games and activities using fair play.', ['Game rules', 'Team participation', 'Fair play']],
    ['Swimming', 'Swimming', 'Develop water confidence and basic swimming skills where facilities permit.', ['Water safety', 'Floating and movement', 'Basic swimming strokes']],
    ['Sports Skills and Activity Development', 'Sports skills and activity development', 'Acquire and practise fundamental sports skills.', ['Basic sport skills', 'Skill development', 'Practice and feedback']],
    ['Anatomy and Physiology', 'Anatomy and physiology', 'Identify body structures and explain basic body functions during activity.', ['Skeletal system', 'Muscular system', 'Body responses to exercise']],
    ['Sports Biomechanics', 'Sports biomechanics', 'Explore how movement principles improve sporting performance.', ['Movement and force', 'Balance and stability', 'Levers in movement']],
    ['Entrepreneurship in Sport', 'Entrepreneurship in sport', 'Identify simple enterprise opportunities linked to sport and recreation.', ['Sport-related services', 'Basic planning', 'Customer needs']],
  ]),
  ...build('phe', 'Form 2', [
    ['History of Physical Education and Sport', 'History of physical education and sport', 'Examine the development of sport and physical education across societies.', ['Historical development', 'Sporting traditions', 'Sport in Zambia']],
    ['Physical Education and Health', 'Physical education and health', 'Apply knowledge of health and physical activity to daily life.', ['Physical activity and health', 'Lifestyle choices', 'Personal wellbeing']],
    ['Fitness Activities', 'Fitness activities', 'Develop fitness using structured activities and simple monitoring.', ['Fitness components', 'Training activities', 'Fitness monitoring']],
    ['Gymnastics', 'Gymnastics', 'Perform and combine gymnastic skills with attention to safety.', ['Sequences', 'Balances and rotations', 'Safe practice']],
    ['Recreational Games and Activities', 'Recreational games and activities', 'Participate in recreational games and adapt activities for different groups.', ['Game skills', 'Rules and inclusion', 'Recreation planning']],
    ['Organisation and Management of Games and Sports Events', 'Organisation and management of sports events', 'Plan and manage school games and sports events.', ['Planning and scheduling', 'Officials and duties', 'Event organisation']],
    ['Swimming', 'Swimming', 'Improve swimming techniques and water safety knowledge.', ['Swimming strokes', 'Water safety', 'Rescue awareness']],
    ['Sports Skills and Activities Development', 'Sports skills and activities development', 'Refine skills and apply them in modified sports situations.', ['Skill refinement', 'Tactics', 'Performance feedback']],
    ['Anatomy and Physiology', 'Anatomy and physiology', 'Explain how body systems support movement and exercise.', ['Muscles and bones', 'Circulatory system', 'Respiratory system']],
    ['Sports Biomechanics', 'Sports biomechanics', 'Apply biomechanical principles to improve movement and sport skills.', ['Force and motion', 'Levers', 'Balance and coordination']],
    ['Entrepreneurship in Sports', 'Entrepreneurship in sports', 'Explore business opportunities in sport and recreation.', ['Sport enterprises', 'Resources and costs', 'Promotion']],
  ]),
  ...build('phe', 'Form 3', [
    ['Physical Education and Health', 'Physical education and health', 'Evaluate physical activity and health practices for lifelong wellbeing.', ['Health-related fitness', 'Lifestyle risks', 'Wellbeing']],
    ['Fitness Activities', 'Fitness activities', 'Plan and undertake fitness activities to improve performance.', ['Training principles', 'Fitness programmes', 'Monitoring progress']],
    ['Gymnastics', 'Gymnastics', 'Perform more complex gymnastic skills and sequences.', ['Skill combinations', 'Sequences', 'Safety and evaluation']],
    ['Combative Activities', 'Combative activities', 'Practise combative activities with control, discipline and respect.', ['Combative skills', 'Rules and safety', 'Respect for opponents']],
    ['Organisation and Management of Games and Sports Events', 'Organisation and management of sports events', 'Organise and manage games and sports events.', ['Event planning', 'Officials and administration', 'Evaluation']],
    ['Sports Nutrition', 'Sports nutrition', 'Explain nutritional needs before, during and after physical activity.', ['Balanced diet', 'Hydration', 'Nutrition for performance']],
    ['Sports Skills and Activities Development', 'Sports skills and activities development', 'Develop and apply sport-specific skills in performance situations.', ['Advanced skills', 'Tactics', 'Performance analysis']],
    ['Anatomy and Physiology', 'Anatomy and physiology', 'Explain body systems and physiological responses to exercise.', ['Musculoskeletal system', 'Cardiorespiratory responses', 'Energy systems']],
    ['Sports Biomechanics', 'Sports biomechanics', 'Analyse movement using biomechanical principles.', ['Force and motion', 'Movement efficiency', 'Injury prevention']],
    ['Orienteering', 'Orienteering', 'Use maps and navigation skills to complete orienteering activities.', ['Map symbols', 'Direction and bearings', 'Route planning']],
    ['Entrepreneurship in Sports', 'Entrepreneurship in sports', 'Develop an enterprise idea related to sport and physical activity.', ['Market opportunities', 'Business planning', 'Costing and promotion']],
  ]),
  ...build('phe', 'Form 4', [
    ['Sports Facilities and Equipment', 'Sports facilities and equipment', 'Evaluate, maintain and manage facilities and equipment for sporting activities.', ['Facility requirements', 'Equipment management', 'Safety and maintenance']],
    ['Fitness Activities', 'Fitness activities', 'Design and evaluate fitness programmes for specific performance goals.', ['Fitness assessment', 'Training programmes', 'Performance evaluation']],
    ['Organisation and Management of Games and Sports Events', 'Organisation and management of sports events', 'Plan, administer and evaluate games and sports events.', ['Event administration', 'Officials and logistics', 'Evaluation']],
    ['Sports Skills and Activities Development', 'Sports skills and activities development', 'Demonstrate and assess advanced sports skills and activity performance.', ['Skill execution', 'Tactical application', 'Performance assessment']],
    ['Anatomy and Physiology', 'Anatomy and physiology', 'Apply knowledge of anatomy and physiology to training and performance.', ['Body systems', 'Exercise responses', 'Recovery']],
    ['Sports Biomechanics', 'Sports biomechanics', 'Use biomechanics to analyse and improve sports performance.', ['Movement analysis', 'Force and leverage', 'Technique improvement']],
    ['Orienteering', 'Orienteering', 'Plan and complete navigation activities using maps and field skills.', ['Navigation', 'Route choice', 'Outdoor safety']],
    ['Entrepreneurship', 'Entrepreneurship in sport', 'Plan a sport-related enterprise and evaluate its feasibility.', ['Business opportunities', 'Financial planning', 'Marketing and management']],
  ]),
];

/* ---------- Music ---------- */
export const MUSIC_TOPICS: FormTopic[] = [

  ...build('mus', 'Form 1', [
    ['Musical Arts and Society', 'Music and society', 'Explain the role of music and dance in society and in addressing cross-cutting issues.', ['Role of music in society', 'Music and dance', 'Social issues']],
    ['Rhythm', 'Pulse, beat and note values', 'Read and perform basic rhythmic patterns using note values and rests.', ['Pulse and beat', 'Notes and rests', 'Simple time signatures']],
    ['Pitch', 'Fixed and relative pitch', 'Read pitch using the staff, clefs, scales and key signatures.', ['Staff and clefs', 'Tones, semitones and accidentals', 'Major and minor scales']],
    ['Intervals', 'Simple intervals', 'Identify and describe simple musical intervals.', ['Qualitative value', 'Quantitative value', 'Inversion of intervals']],
    ['Melody', 'Melodic analysis and simple melody writing', 'Analyse melodic movement and compose a short melody.', ['Melodic motion and contour', 'Motifs and phrases', 'Four-bar melody']],
    ['Form', 'Musical form', 'Recognise basic musical forms and structure.', ['Musical phrases', 'Repetition and contrast', 'Form in listening']],
    ['Musical Terms and Signs', 'Musical terms and signs', 'Interpret common musical terms and symbols.', ['Notation signs', 'Tempo and dynamics', 'Performance directions']],
    ['Harmony', 'Harmony', 'Explore basic harmonic ideas and their role in music.', ['Consonance and dissonance', 'Basic chord ideas', 'Harmonic listening']],
    ['Tone Colour (Timbre)', 'Tone colour and timbre', 'Identify differences in tone colour across voices and instruments.', ['Instrument families', 'Vocal timbres', 'Listening and identification']],
    ['Voice', 'Voice', 'Use the voice appropriately in musical performance.', ['Vocal production', 'Breathing and posture', 'Group singing']],
    ['Musical Instruments', 'Musical instruments', 'Identify and perform with musical instruments.', ['Instrument families', 'Playing techniques', 'Care of instruments']],
    ['Musical Arts and Technology', 'Musical arts and technology', 'Explore technology used in creating, recording and sharing music.', ['Music technology tools', 'Basic recording', 'Digital music use']],
  ]),
  ...build('mus', 'Form 2', [
    ['World Music', 'Zambian music', 'Explore styles of Zambian music and influences from other musical cultures.', ['Traditional and contemporary styles', 'Kalindula and Zamrock', 'Foreign influences']],
    ['Rhythm', 'Compound time signatures', 'Read and perform rhythms in compound metres.', ['Compound duple', 'Compound triple', 'Compound quadruple']],
    ['Pitch', 'C clef and double accidentals', 'Read music using the C clef and understand double sharps and flats.', ['C clef pitch levels', 'Instrument uses', 'Double sharps and flats']],
    ['Intervals', 'Compound intervals', 'Identify, classify and invert compound intervals.', ['Numerical value', 'Qualitative value', 'Inversion']],
    ['Melody', 'Melody writing and transposition', 'Write and transpose melodies using staff and tonic sol-fa notation.', ['Eight-bar melodies', 'Diatonic transposition', 'Staff and tonic sol-fa']],
    ['Form', 'Musical form', 'Analyse and apply musical structures in composition and performance.', ['Phrase structure', 'Repetition and contrast', 'Form analysis']],
    ['Musical Terms and Signs', 'Musical terms and signs', 'Apply musical terms and signs when reading and performing music.', ['Notation symbols', 'Expression marks', 'Performance directions']],
    ['Harmony', 'Harmony', 'Develop harmonic understanding through listening and practical work.', ['Chord structures', 'Harmonic progressions', 'Practical application']],
    ['Texture', 'Texture', 'Identify and create different musical textures.', ['Monophonic texture', 'Homophonic texture', 'Polyphonic texture']],
    ['Conducting', 'Conducting', 'Use conducting patterns to lead musical performance.', ['Beat patterns', 'Cues and entries', 'Ensemble leadership']],
    ['Voice', 'Voice', 'Develop vocal technique and perform appropriate vocal works.', ['Vocal technique', 'Vocal arrangements', 'Ensemble singing']],
    ['Musical Instruments', 'Musical instruments', 'Develop instrumental performance and ensemble skills.', ['Instrument techniques', 'Ensemble playing', 'Instrument care']],
    ['Musical Arts and Technology', 'Musical arts and technology', 'Use technology to support musical learning and production.', ['Digital tools', 'Recording and playback', 'Technology in performance']],
  ]),
  ...build('mus', 'Form 3', [
    ['World Music', 'African music', 'Analyse traditional, popular and contemporary music from African regions.', ['African musical styles', 'Instrument-based genres', 'Spiritual and fusion genres']],
    ['Pitch', 'Non-diatonic and pentatonic scales', 'Construct and apply chromatic and pentatonic scales.', ['Chromatic scale', 'Major and minor pentatonic', 'Uses of non-diatonic scales']],
    ['Melody', 'Advanced melody writing', 'Compose and analyse extended melodies using appropriate techniques.', ['Twelve-bar melodies', 'Motif and sequencing', 'Metrical accent']],
    ['Form', 'Musical form', 'Analyse and compose music using more developed musical forms.', ['Form and structure', 'Phrase development', 'Composition']],
    ['Modulation', 'Modulation', 'Explain and apply modulation between keys.', ['Related keys', 'Modulation techniques', 'Recognising key changes']],
    ['Texture', 'Musical texture', 'Analyse and create varied musical textures.', ['Texture types', 'Texture in arrangements', 'Listening analysis']],
    ['Musical Terms and Signs', 'Musical terms and signs', 'Interpret and apply advanced musical notation and expression markings.', ['Notation', 'Expression', 'Score reading']],
    ['Harmony', 'Harmony', 'Apply harmonic concepts in musical arrangements and composition.', ['Chord progressions', 'Harmonic functions', 'Arrangement']],
    ['Voice', 'Voice', 'Develop vocal performance and arrangement skills.', ['Vocal techniques', 'Vocal arrangements', 'Performance']],
    ['Musical Instruments', 'Musical instruments', 'Perform and arrange music using different instruments.', ['Instrumental techniques', 'Ensembles', 'Arrangements']],
    ['Musical Arts and Technology', 'Musical arts and technology', 'Use music technology to create and present musical work.', ['Digital production', 'Recording', 'Music projects']],
  ]),
  ...build('mus', 'Form 4', [
    ['World Music', 'Western music', 'Explore the development of Western music and its influence on African music.', ['Historical periods', 'Western music styles', 'Influence on Africa']],
    ['Harmony', 'Harmony', 'Apply harmonic techniques in arranging and performing music.', ['Harmonic progressions', 'Arrangements', 'Practical performance']],
    ['Voice', 'Voice performance', 'Perform vocal arrangements with skill and expression.', ['Solo and ensemble', 'Vocal arrangements', 'Performance practice']],
    ['Musical Instruments', 'Musical arrangements and orchestration', 'Arrange music for different instruments and ensembles.', ['Instrumental arrangements', 'Orchestration', 'Ensemble performance']],
    ['Dance', 'Dance performances', 'Select and perform dances appropriate to different events.', ['Traditional and contemporary dance', 'Foreign dance forms', 'Performance context']],
    ['Musical Arts and Technology', 'Music production', 'Carry out a music project using technology.', ['Writing music', 'Recording and mixing', 'Mastering']],
    ['Entrepreneurship', 'Artist management and music business ventures', 'Explore artist management and undertake music-related business ventures.', ['Artist development and branding', 'Marketing and legal considerations', 'Music business ventures']],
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
  ...build('fre', "Form 1", [
    ["1.1 Phonetics", "French alphabet, sounds, liaison and spelling marks", "Develop accurate French pronunciation and spelling.", ["Recite the alphabet and produce vowel, consonant and nasal sounds", "Apply liaison when speaking and reading", "Use French accents and spelling marks"]],
    ["1.2 Greetings", "Formal and informal greetings", "Greet people appropriately in different situations and times of day.", ["Use formal and informal greetings", "Choose tu or vous appropriately", "Respond to common greetings and farewells"]],
    ["1.3 Identification", "Introductions, countries, nationalities and professions", "Give and ask for personal information and describe nationalities and occupations.", ["Introduce oneself and others", "Name countries and nationalities and apply gender agreement", "Describe professions and their masculine and feminine forms"]],
    ["1.4 Ownership", "Possession", "State who owns objects and use possessive adjectives correctly.", ["Use possessive adjectives in singular and plural", "Identify the gender and number of nouns", "Describe ownership in short conversations"]],
    ["1.5 Family", "Family relationships", "Describe family relationships and explain the roles of family members.", ["Name immediate and extended family members", "Describe family relationships", "Explain household roles and responsibilities"]],
    ["1.6 Attributes of a Person or a Thing", "Colours, physical characteristics and personality", "Describe people and objects using appropriate adjectives and colour vocabulary.", ["Name and describe colours", "Describe physical appearance and personality", "Apply adjective agreement and related adverbs"]],
    ["1.7 Numeracy", "Cardinal numbers, ordinal numbers and counting money", "Use French numbers in counting and simple everyday calculations.", ["Count from zero to one thousand", "Use ordinal numbers from first to twentieth", "Apply basic mathematical operations and money vocabulary"]],
    ["1.8 Preferences", "Likes and dislikes", "Express preferences about people, objects, activities and places.", ["Say what one likes and dislikes", "Ask others about their preferences", "Read and write short statements about preferences"]],
    ["1.9 Localisation and Movement", "Position, direction and distance", "Describe where people and objects are and give directions in French.", ["Use prepositions of place", "Locate places and give directions", "Describe distance between places"]],
    ["1.10 Accommodation and Hygiene", "Types of homes and care for the surroundings", "Describe homes and explain practices for personal and environmental cleanliness.", ["Compare traditional and modern homes", "Name rooms and describe their uses", "Describe cleanliness, care of surroundings and personal hygiene"]],
    ["1.11 My School", "Classroom instructions, school subjects and timetable", "Communicate about school routines, subjects, classroom objects and timetables.", ["Give and follow classroom instructions", "Name school subjects and classroom objects", "Prepare and describe school and personal timetables"]],
    ["1.12 Daily Activities", "Telling time and daily routines", "Tell time and describe daily activities and calendar information.", ["Ask and tell time", "Narrate daily routines in sequence", "Name days of the week and months"]],
    ["1.13 The Past", "Past actions", "Describe completed actions and past events using the passé composé.", ["Use être and avoir with past participles", "Discuss past activities", "Write short accounts of past events"]],
    ["1.14 Weather", "Weather conditions, seasons, clothes and activities", "Describe weather and explain clothing and activities associated with different seasons.", ["Describe daily weather and seasons in Zambia and elsewhere", "Name clothes suitable for different seasons", "Describe seasonal activities"]],
  ]),
  ...build('fre', "Form 2", [
    ["2.1 Permission and Prohibition", "Asking permission and interpreting signs", "Ask for, give or refuse permission and interpret rules and signs.", ["Use expressions for permission", "Interpret prohibitive and non-prohibitive signs", "Give instructions and write simple rules"]],
    ["2.2 Possibility and Impossibility", "Expressing what can and cannot be done", "Express possibility and impossibility in familiar situations.", ["Use expressions of possibility", "Explain why an action is not possible", "Ask and answer practical questions"]],
    ["2.3 Leisure Activities", "Hobbies, interests and informal letters", "Discuss leisure interests, income-generating hobbies and write informal letters.", ["Describe hobbies and sporting interests", "Identify hobbies that can generate income", "Read and write informal letters"]],
    ["2.4 Communication and Technology", "Means of communication, letters and telephone calls", "Explain communication methods and communicate through letters and telephone conversations.", ["Compare traditional and modern communication", "Write semi-formal letters", "Make and respond to telephone calls"]],
    ["2.5 Post Office", "Postal operations", "Discuss and role-play common postal services and transactions.", ["Send and receive letters and parcels", "Discuss stamps, money transfers and postal services", "Use appropriate expressions at a post office"]],
    ["2.6 Hotels and Restaurants", "Reservations, food and ordering meals", "Make room and table reservations and communicate about food in hospitality settings.", ["Make hotel-room and restaurant-table reservations", "Name and classify foods", "Read menus and order meals"]],
    ["2.7 Hospital", "Medical personnel, body parts and diseases", "Communicate about medical services, the human body and common diseases.", ["Name medical personnel and body parts", "Describe symptoms and common diseases", "Discuss causes, effects and prevention of diseases"]],
    ["2.8 Transport", "Types of transport, tickets and fares", "Discuss transport options and obtain information about tickets, fares and schedules.", ["Name local and international means of transport", "Ask about ticket prices and fares", "Discuss departure and arrival times"]],
    ["2.9 Police", "Reporting incidents", "Give an account of an accident, theft or other incident in French.", ["Describe what happened", "Use expressions for seeking help and contacting the police", "Write a simple incident report"]],
    ["2.10 Ownership", "Possessive adjectives and pronouns", "Use possessive adjectives and pronouns to express ownership.", ["Use possessive adjectives in different situations", "Use possessive pronouns with correct gender and number", "Complete and construct sentences about ownership"]],
    ["2.11 Preferences", "Likes, dislikes and coordinating conjunctions", "Express preferences and connect ideas using coordinating conjunctions.", ["Express likes and dislikes", "Use conjunctions such as et, ou, mais, car and donc", "Write connected sentences and short passages"]],
  ]),
  ...build('fre', "Form 3", [
    ["3.1 Shopping", "Prices, quality, quantity, buying and selling", "Communicate confidently when comparing, buying and selling goods.", ["Ask, state and negotiate prices", "Describe quality and quantity", "Role-play buying and selling in shops and markets"]],
    ["3.2 Sports", "Types and benefits of sporting activities", "Discuss different sporting activities and explain their benefits.", ["Name indoor and outdoor sports", "Describe popular sports in Zambia", "Explain health and economic benefits of sport"]],
    ["3.3 Banking", "Bank operations", "Carry out and describe common banking operations in French.", ["Open and close accounts", "Deposit, withdraw and transfer money", "Discuss cheques, currency exchange and other bank services"]],
    ["3.4 Communication and Technology", "Formal letters and media", "Write formal letters and discuss print, broadcast and digital media.", ["Write formal and employment application letters", "Discuss newspapers, magazines and online information", "Compare radio, television and digital media"]],
    ["3.5 Opinions", "Opinions, feelings and other people's views", "Express personal opinions and feelings and respond respectfully to other viewpoints.", ["State and justify opinions", "Express feelings", "Agree, disagree and debate respectfully"]],
    ["3.6 Information", "Asking for and giving information, advice and curriculum vitae", "Exchange information, give advice and prepare a curriculum vitae in French.", ["Ask and answer questions for information", "Give advice and acknowledge receipt of information", "Write a curriculum vitae"]],
    ["3.7 Accommodation", "Types of buildings", "Identify buildings and communicate about accommodation and property.", ["Name common buildings and facilities", "Describe houses, hotels and other premises", "Discuss buying, selling or renting property"]],
    ["3.8 Events", "Invitations", "Invite people to events and respond appropriately to invitations.", ["Make and write invitations", "Accept or decline invitations politely", "Welcome guests and discuss event arrangements"]],
    ["3.9 Obligation", "Carrying out tasks", "Express duties, obligations and the need to carry out tasks.", ["Use expressions of necessity and obligation", "Describe responsibilities at home and school", "Explain rules and required actions"]],
    ["3.10 Immigration and Customs", "Immigration, customs and corrupt practices", "Communicate about border formalities and discuss corrupt practices and their effects.", ["Complete basic immigration and customs procedures", "Declare goods and provide required information", "Discuss corruption and its effects on society"]],
    ["3.11 Numeracy", "Counting and mathematical operations", "Use large numbers and mathematical operations in French.", ["Count from one thousand to one million", "Read and write large numbers", "Discuss addition, subtraction, multiplication and division"]],
  ]),
  ...build('fre', "Form 4", [
    ["4.1 Encounter", "Conversations", "Initiate, maintain and end conversations using appropriate expressions.", ["Open, sustain and close conversations", "Use linking expressions and appropriate greetings", "Write and role-play dialogues"]],
    ["4.2 Tourism", "Tourist attractions, wildlife and travel", "Give information about Zambian tourism, wildlife and travel in Francophone countries.", ["Describe Zambian tourist attractions and their economic benefits", "Explain the importance of wildlife", "Identify Francophone countries and discuss travel"]],
    ["4.3 Music", "Musical instruments, Zambian and French music, and poems", "Describe instruments, compare musical cultures and analyse poems in French.", ["Name and describe musical instruments", "Compare Zambian and French music", "Analyse, compose and recite poems"]],
    ["4.4 Narration", "Stories and direct and indirect speech", "Narrate present, past and future events and analyse short stories.", ["Narrate stories and personal experiences", "Use direct and indirect speech", "Read, analyse and write short stories"]],
    ["4.5 The Future", "Future plans and wishes", "Discuss ambitions, future plans and wishes.", ["Describe education and career plans", "Express wishes and intentions", "Use appropriate future expressions"]],
    ["4.6 Employment", "Careers, job applications and interviews", "Communicate about employment opportunities and participate in job-application situations.", ["Describe careers and work opportunities", "Interpret job advertisements and write applications", "Prepare for and role-play job interviews"]],
    ["4.7 Democracy", "Government organs, human rights and democratic principles", "Discuss Zambia's government structures, human rights and characteristics of democracy.", ["Identify the executive, legislature and judiciary", "Discuss human rights", "Explain elections, rule of law and democratic participation"]],
    ["4.8 Education and Technology", "Education systems and the importance of education", "Compare education systems and discuss the role of education and technology.", ["Compare Zambia's education system with a Francophone country", "Discuss the importance of education", "Describe conventional and electronic learning"]],
    ["4.9 Health", "Terminal diseases and drug abuse", "Discuss major diseases, prevention and the causes and effects of drug abuse.", ["Describe diseases and their effects", "Discuss prevention and health awareness", "Explain causes and effects of substance abuse"]],
    ["4.10 Environment", "Climate change", "Discuss causes and effects of climate change and environmental responsibility.", ["Identify causes and effects of climate change", "Discuss environmental protection", "Communicate practical responses to environmental challenges"]],
  ]),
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
