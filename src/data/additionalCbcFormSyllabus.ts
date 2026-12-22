import type { FormTopic, FormName } from './formTypes.ts';

type Row = [unit: string, title: string, summary: string, points: string[]];
function build(prefix: string, form: FormName, rows: Row[]): FormTopic[] {
  return rows.map(([unit, title, summary, keyPoints], i) => ({
    id: `${prefix}-f${form.slice(-1)}-${String(i + 1).padStart(2, '0')}`,
    form, unit, title, summary, keyPoints,
  }));
}

// Topic headings follow the Ministry of Education's 2024 Ordinary Level CBC syllabi.
// Summaries and key points are learner-friendly explanations, not verbatim syllabus text.
export const MATHEMATICS_II_FORM_TOPICS: FormTopic[] = [
  ...build('math2', 'Form 1', [
    ['1.1 Real Numbers', 'Real numbers', 'Classify real numbers and use their properties in calculations.', ['Rational and irrational numbers', 'Number properties', 'Operations with real numbers']],
    ['1.2 Sets', 'Sets and set operations', 'Represent sets and solve problems using set notation and diagrams.', ['Set notation', 'Union and intersection', 'Venn diagrams']],
    ['1.3 Integers', 'Integers', 'Apply integer operations and order integers on a number line.', ['Positive and negative integers', 'Operations and order', 'Real-life applications']],
    ['1.4 Algebra', 'Algebraic expressions', 'Form, simplify and evaluate algebraic expressions.', ['Like terms', 'Expansion and factorisation', 'Substitution']],
    ['1.5 Estimation and Approximation', 'Estimation and approximation', 'Estimate quantities and round numbers to suitable accuracy.', ['Rounding', 'Significant figures', 'Bounds and error']],
    ['1.6 Coordinate Geometry', 'Coordinate geometry', 'Use coordinates, midpoint, gradient and straight-line equations.', ['Plotting points', 'Midpoint and gradient', 'Equation of a straight line']],
    ['1.7 Relations and Functions', 'Relations and functions', 'Represent relations and identify functions, domains and ranges.', ['Mappings and ordered pairs', 'Types of relations', 'Domain and range']],
    ['1.8 Angles and Polygons', 'Angles and polygons', 'Use angle properties to solve problems involving polygons.', ['Angles on lines and at a point', 'Interior and exterior angles', 'Polygon properties']],
    ['1.9 Financial Arithmetic', 'Financial arithmetic', 'Solve practical problems involving money and financial decisions.', ['Profit and loss', 'Discount and commission', 'Simple interest']],
    ['1.10 Directions and Bearings', 'Directions and bearings', 'Describe directions and calculate bearings using diagrams.', ['Compass directions', 'Three-figure bearings', 'Scale diagrams']],
    ['1.11 Similarity and Congruency', 'Similarity and congruency', 'Distinguish similar and congruent figures and use scale factors.', ['Corresponding sides and angles', 'Scale factors', 'Congruence tests']],
    ['1.12 Right Angled Triangles', 'Right-angled triangles', 'Apply Pythagoras’ theorem and trigonometric ratios.', ['Hypotenuse and legs', 'Pythagoras’ theorem', 'Sine, cosine and tangent']],
    ['1.13 Mensuration', 'Mensuration', 'Calculate perimeter, area, surface area and volume of common shapes.', ['Area and perimeter', 'Surface area', 'Volume']],
  ]),
  ...build('math2', 'Form 2', [
    ['2.1 Index Notation', 'Index notation', 'Use laws of indices to simplify numerical and algebraic expressions.', ['Product and quotient laws', 'Zero and negative indices', 'Fractional indices']],
    ['2.2 Number Bases', 'Number bases', 'Convert numbers between bases and perform basic operations.', ['Place value in different bases', 'Conversion', 'Addition and subtraction']],
    ['2.3 Equations and Inequalities', 'Equations and inequalities', 'Solve equations and inequalities and represent solutions.', ['Linear equations', 'Inequality symbols', 'Number-line solutions']],
    ['2.4 Algebra', 'Algebraic manipulation', 'Expand, factorise and simplify algebraic expressions.', ['Expansion', 'Factorisation', 'Algebraic fractions']],
    ['2.5 Matrices', 'Matrices', 'Represent information in matrices and perform matrix operations.', ['Matrix order', 'Addition and subtraction', 'Multiplication']],
    ['2.6 Variation', 'Variation', 'Solve direct, inverse and joint variation problems.', ['Direct variation', 'Inverse variation', 'Variation constants']],
    ['2.7 Mensuration', 'Mensuration', 'Solve advanced mensuration problems involving plane and solid shapes.', ['Composite shapes', 'Cylinder and prism measures', 'Units and conversions']],
    ['2.8 Symmetry', 'Symmetry', 'Identify and construct lines and rotational symmetry.', ['Line symmetry', 'Order of rotation', 'Symmetrical designs']],
    ['2.9 Probability', 'Probability', 'Calculate probabilities and interpret simple chance experiments.', ['Sample spaces', 'Events', 'Experimental probability']],
  ]),
  ...build('math2', 'Form 3', [
    ['3.1 Equations and Inequalities', 'Equations and inequalities', 'Solve simultaneous, quadratic and other equations and inequalities.', ['Simultaneous equations', 'Quadratic equations', 'Solution regions']],
    ['3.2 Functions', 'Functions', 'Represent and interpret functions using equations, tables and graphs.', ['Function notation', 'Domain and range', 'Function graphs']],
    ['3.3 Systems of Equations', 'Systems of equations', 'Solve systems of linear equations using appropriate methods.', ['Elimination', 'Substitution', 'Graphical solutions']],
    ['3.4 Coordinate Geometry', 'Coordinate geometry', 'Apply coordinate methods to lines and geometric figures.', ['Gradient and intercept', 'Parallel and perpendicular lines', 'Distance and midpoint']],
    ['3.5 Sequences and Series', 'Sequences and series', 'Recognise patterns and determine terms and sums of sequences.', ['Arithmetic sequences', 'Geometric sequences', 'Nth term and sums']],
    ['3.6 Exponential and Logarithmic Functions', 'Exponential and logarithmic functions', 'Use exponential and logarithmic relationships in calculations.', ['Exponential laws', 'Logarithms', 'Graphs and applications']],
    ['3.7 Geometrical Construction and Loci', 'Geometrical construction and loci', 'Construct geometric figures and describe loci of points.', ['Compass and ruler constructions', 'Bisectors', 'Loci']],
    ['3.8 Travel Graphs', 'Travel graphs', 'Interpret distance-time and speed-time graphs.', ['Gradient and speed', 'Journey interpretation', 'Comparing journeys']],
    ['3.9 Statistics', 'Statistics', 'Collect, organise, represent and interpret statistical data.', ['Frequency tables', 'Averages', 'Charts and data interpretation']],
  ]),
  ...build('math2', 'Form 4', [
    ['4.1 Linear Programming', 'Linear programming', 'Use inequalities and graphs to solve optimisation problems.', ['Constraints', 'Feasible regions', 'Objective functions']],
    ['4.2 Vectors', 'Vectors', 'Represent vectors and use them to solve geometric problems.', ['Magnitude and direction', 'Vector addition', 'Position vectors']],
    ['4.3 Trigonometry', 'Trigonometry', 'Apply trigonometric identities and rules to solve problems.', ['Sine and cosine rules', 'Area of a triangle', 'Trigonometric identities']],
    ['4.4 Earth Geometry', 'Earth geometry', 'Solve distance and direction problems on the Earth.', ['Latitude and longitude', 'Great circles', 'Distance along parallels and meridians']],
    ['4.5 Geometrical Transformations', 'Geometrical transformations', 'Describe and perform transformations on the coordinate plane.', ['Reflection and rotation', 'Translation', 'Enlargement']],
    ['4.6 Calculus', 'Calculus', 'Use differentiation and integration to solve introductory problems.', ['Gradients and derivatives', 'Stationary points', 'Integration and area']],
  ]),
];

export const COMPUTER_SCIENCE_FORM_TOPICS: FormTopic[] = [
  ...build('cs', 'Form 1', [
    ['1.1 Fundamentals of Computing', 'Fundamentals of computing', 'Explain computer basics, operating systems, applications and troubleshooting.', ['Computer components', 'Operating systems and file management', 'Application software and basic troubleshooting']],
    ['1.2 Productivity Tools', 'Word processing', 'Create and format documents using word-processing tools.', ['Text and paragraph formatting', 'Objects and layout', 'Proofreading tools']],
    ['1.3 Data Representation', 'Data representation', 'Explain how computers represent data in digital form.', ['Bits and bytes', 'Number representation', 'Text and media encoding']],
    ['1.4 Computer Networks', 'Computer networks', 'Describe network types, devices and basic connectivity.', ['LAN and WAN', 'Network devices', 'Network benefits']],
    ['1.5 Cybersecurity', 'Cybersecurity', 'Recognise digital threats and practise safe computing.', ['Malware and phishing', 'Passwords and authentication', 'Safe online behaviour']],
    ['1.6 Data Processing', 'Data processing', 'Explain how raw data is collected, processed and presented as information.', ['Input and output', 'Processing cycle', 'Data quality']],
    ['1.7 Web Design', 'Web design', 'Create simple web pages using basic design principles.', ['Web page structure', 'Text and images', 'Navigation and usability']],
    ['1.8 Digital Citizenship', 'Digital citizenship', 'Use digital technologies responsibly, ethically and safely.', ['Digital footprint', 'Copyright and privacy', 'Responsible communication']],
    ['1.9 Databases', 'Databases', 'Explain database concepts and organise information in tables.', ['Tables and records', 'Fields and data types', 'Searching and sorting']],
    ['1.10 Artificial Intelligence', 'Artificial intelligence', 'Describe AI and recognise everyday applications and limitations.', ['AI concepts', 'Examples of AI', 'Ethical considerations']],
    ['1.11 Internet of Things', 'Internet of Things', 'Explain how connected devices collect and exchange data.', ['Connected devices', 'Sensors', 'Uses and risks']],
    ['1.12 Logic Gates', 'Logic gates', 'Represent simple logic operations using gates and truth tables.', ['AND, OR and NOT', 'Truth tables', 'Simple logic circuits']],
  ]),
  ...build('cs', 'Form 2', [
    ['2.1 Productivity Tools', 'Spreadsheets', 'Use spreadsheets to organise, calculate and analyse data.', ['Cells and ranges', 'Formulas and functions', 'Charts and data security']],
    ['2.2 Data Representation', 'Data representation', 'Apply digital data representation concepts to different data types.', ['Binary and conversions', 'Character coding', 'Representing images and sound']],
    ['2.3 Introduction to Programming', 'Introduction to programming', 'Develop simple programs using variables, input, output and control structures.', ['Algorithms and pseudocode', 'Variables and data types', 'Selection and iteration']],
    ['2.4 Networking', 'Networking', 'Explain network components, protocols and communication.', ['Network topologies', 'Transmission media', 'Protocols']],
    ['2.5 Cybersecurity', 'Cybersecurity', 'Apply security practices to protect devices, systems and information.', ['Threats and vulnerabilities', 'Encryption basics', 'Security policies']],
    ['2.6 Algorithms', 'Algorithms', 'Design and trace algorithms to solve computational problems.', ['Flowcharts', 'Pseudocode', 'Testing and debugging']],
    ['2.7 Web Development', 'Web development', 'Build structured web pages and introduce interactive elements.', ['HTML structure', 'CSS styling', 'Basic scripting']],
    ['2.8 Database', 'Database management', 'Create and manipulate databases for organised information.', ['Tables and relationships', 'Queries', 'Forms and reports']],
    ['2.9 Artificial Intelligence', 'Artificial intelligence', 'Explore AI applications, data and responsible use.', ['Machine learning concepts', 'AI applications', 'Bias and ethics']],
    ['2.10 Internet of Things', 'Internet of Things', 'Explore connected systems and their practical applications.', ['Sensors and actuators', 'Connected devices', 'Data communication']],
    ['2.11 Robotics', 'Robotics', 'Explain robotic systems and basic control of robotic devices.', ['Robot components', 'Sensors and motors', 'Simple automation']],
  ]),
  ...build('cs', 'Form 3', [
    ['3.1 Productivity Tools', 'Presentation tools', 'Create effective multimedia presentations and collaborate on slides.', ['Slide design', 'Multimedia elements', 'Presentation delivery']],
    ['3.2 Logic Gates', 'Logic gates', 'Use logic gates and truth tables to analyse digital circuits.', ['Gate symbols', 'Truth tables', 'Combinations of gates']],
    ['3.3 Networking', 'Computer networking', 'Configure and explain network services and security.', ['Network architecture', 'Network services', 'Troubleshooting']],
    ['3.4 Cybersecurity', 'Cybersecurity', 'Analyse cyber threats and apply protective measures.', ['Cyber attacks', 'Access control', 'Data protection']],
    ['3.5 Programming', 'Programming', 'Develop programs using structured programming concepts.', ['Data structures', 'Procedures and functions', 'Testing and debugging']],
    ['3.6 Web Development', 'Web development', 'Develop websites with structured content and interactive behaviour.', ['HTML and CSS', 'Client-side scripting', 'Website testing']],
    ['3.7 Database', 'Database systems', 'Design and query relational databases.', ['Database design', 'SQL queries', 'Data integrity']],
    ['3.8 Artificial Intelligence', 'Artificial intelligence', 'Investigate AI systems and their social implications.', ['AI models', 'Applications', 'Ethics and responsible use']],
    ['3.9 Internet of Things', 'Internet of Things', 'Design and explain IoT solutions using connected devices.', ['IoT architecture', 'Sensors and data', 'Security']],
    ['3.10 Mobile Application', 'Mobile applications', 'Plan and develop a basic mobile application.', ['User interface', 'App logic', 'Testing']],
    ['3.11 Cloud Computing', 'Cloud computing', 'Explain cloud services and their use in organisations.', ['Cloud models', 'Storage and services', 'Benefits and risks']],
    ['3.12 Robotics', 'Robotics', 'Apply programming and control concepts to robotic systems.', ['Control systems', 'Programming robots', 'Automation projects']],
  ]),
  ...build('cs', 'Form 4', [
    ['4.1 Computer Systems', 'Computer systems', 'Explain the functions and benefits of different computer systems.', ['System components', 'System types', 'Performance and applications']],
    ['4.2 Productivity Tools', 'Database productivity tools', 'Use advanced database tools to manage and retrieve information.', ['Database structures', 'Queries and reports', 'Data security']],
    ['4.3 Computer Networking', 'Computer networking', 'Analyse network design, operation and management.', ['Network infrastructure', 'Protocols and services', 'Network security']],
    ['4.4 Programming', 'Programming', 'Design, implement and evaluate programs for defined problems.', ['Program design', 'Data structures and algorithms', 'Testing and documentation']],
    ['4.5 Mobile Application Development', 'Mobile application development', 'Develop and evaluate mobile applications for users.', ['App design', 'Development tools', 'Deployment and evaluation']],
    ['4.6 Emerging Technologies', 'Emerging technologies', 'Assess new technologies and their effects on society.', ['Emerging digital systems', 'Applications', 'Ethical and social impacts']],
    ['4.7 Cloud Computing', 'Cloud computing', 'Apply cloud concepts to storage, services and collaboration.', ['Cloud deployment models', 'Cloud services', 'Security and management']],
  ]),
];

export const FOOD_AND_NUTRITION_FORM_TOPICS: FormTopic[] = [

  ...build('fn', 'Form 1', [
    ['1.1 Kitchen and Food Laboratory', 'Kitchen types, utensils and food laboratory', 'Design kitchen spaces and use kitchen utensils, equipment and food laboratory tools appropriately.', ['Types and design of kitchens', 'Kitchen utensils and equipment', 'Food laboratory tools']],
    ['1.1 Kitchen and Food Laboratory', 'Safety and first aid', 'Apply safety precautions and first aid when working in the kitchen and food laboratory.', ['Kitchen safety', 'Common accidents', 'First aid']],
    ['1.2 Nutrition', 'Food groups and nutrients', 'Use knowledge of food groups and nutrients to make healthy food choices.', ['Food groups', 'Nutrient sources and functions', 'Nutrient-dense meals']],
    ['1.2 Nutrition', 'Nutritional disorders', 'Recognise nutritional disorders and apply healthy eating habits.', ['Nutritional disorders', 'Dietary needs', 'Healthy eating']],
    ['1.3 Digestion and Absorption of Nutrients', 'Digestion, absorption and metabolism', 'Explain digestion, absorption and metabolism and relate them to healthy dietary choices.', ['Pathway of food', 'Absorption of nutrients', 'Metabolism and personal nutrition']],
    ['1.4 Cooking Food', 'Cookery terms, fuels and heat transfer', 'Apply cookery terminology and understand fuels and heat transfer in food preparation.', ['Cookery terms', 'Types of fuel', 'Principles of heat transfer']],
    ['1.4 Cooking Food', 'Methods of cooking', 'Prepare dishes using appropriate methods of cooking.', ['Moist-heat methods', 'Dry-heat methods', 'Combined methods']],
  ]),
  ...build('fn', 'Form 2', [
    ['2.1 Practical Planning', 'Time planning and food budgeting', 'Plan practical food tasks, manage time and prepare food budgets.', ['Time plans', 'Food budgets', 'Food purchasing']],
    ['2.2 Recipes', 'Formulation of recipes', 'Develop and use recipes for different food preparations.', ['Recipe formulation', 'Ingredients and quantities', 'Standard methods']],
    ['2.3 Meal Planning', 'Meal patterns, courses and special groups', 'Plan meals for different patterns, courses and nutritional needs.', ['Meal patterns and courses', 'Meals for special groups', 'Beverages']],
    ['2.4 Table Setting and Table Etiquettes', 'Table setting and etiquette', 'Set tables for different occasions and demonstrate appropriate table etiquette.', ['Table settings', 'Table appointments', 'Table etiquette']],
    ['2.5 Packaging', 'Packaging materials and food labelling', 'Select packaging materials and label food products appropriately.', ['Packaging materials', 'Food labelling', 'Safe packaging']],
    ['2.6 Food Additives', 'Food additives, condiments and seasonings', 'Use additives, condiments and seasonings appropriately in food preparation.', ['Food additives', 'Condiments', 'Seasonings']],
    ['2.7 Stocks, Soups, Sauces and Gravy', 'Stocks, soups, sauces and gravy', 'Prepare stocks, soups, sauces and gravy using suitable methods.', ['Stocks', 'Soups', 'Sauces and gravy']],
    ['2.8 Convenience Foods', 'Convenience foods', 'Prepare meals using convenience foods and evaluate their use.', ['Types of convenience foods', 'Preparation methods', 'Nutritional and economic considerations']],
    ['2.9 Food Storage', 'Food storage and storage equipment', 'Store different foods using suitable storage equipment and conditions.', ['Food storage principles', 'Storage equipment', 'Preventing food deterioration']],
  ]),
  ...build('fn', 'Form 3', [
    ['3.1 Food Hygiene', 'Personal, food and kitchen hygiene', 'Apply personal, food and kitchen hygiene practices during food preparation.', ['Personal hygiene', 'Food hygiene', 'Kitchen hygiene']],
    ['3.2 Food Preservation', 'Food spoilage and food poisoning prevention', 'Apply techniques that reduce food spoilage and prevent food poisoning.', ['Causes of food spoilage', 'Food poisoning risks', 'Prevention techniques']],
    ['3.3 Traditional and Modern Methods', 'Traditional and modern food preservation', 'Preserve foods using traditional and modern methods.', ['Drying and smoking', 'Salting and fermentation', 'Cooling, freezing and other modern methods']],
    ['3.4 Food Commodities', 'Animals and animal products', 'Use animal foods and animal products appropriately in meal preparation.', ['Meat and poultry', 'Fish and eggs', 'Milk and dairy products']],
    ['3.4 Food Commodities', 'Fruits, vegetables, legumes and oily seeds', 'Select and prepare fruits, vegetables, legumes and oily seeds.', ['Fruits and vegetables', 'Legumes and oily seeds', 'Alternative proteins']],
    ['3.4 Food Commodities', 'Grains, cereals and flour mixtures', 'Use grains and cereals and apply culinary science to flour mixtures.', ['Grains and cereals', 'Ingredients in flour mixtures', 'Raising agents']],
    ['3.5 Flour Mixtures', 'Batters, cakes, biscuits, pastries, wraps and yeast mixtures', 'Prepare a range of flour-based products using appropriate techniques.', ['Batters and cakes', 'Biscuits, pastries and wraps', 'Yeast mixtures and cake decoration']],
  ]),
  ...build('fn', 'Form 4', [
    ['4.1 Research in Food and Nutrition', 'Research methods and areas', 'Apply research techniques to investigate topics in food and nutrition.', ['Understanding research', 'Areas of research', 'Research formats and methods']],
    ['4.1 Research in Food and Nutrition', 'Conducting food and nutrition research', 'Plan, conduct and report a research activity in food and nutrition.', ['Research question and plan', 'Data collection', 'Analysis and reporting']],
    ['4.2 Food Presentation', 'Food presentation', 'Apply principles of food presentation to prepare attractive and appropriate dishes.', ['Presentation principles', 'Garnishing and arrangement', 'Presentation for occasions']],
    ['4.3 Meal Service', 'Meal service techniques', 'Apply appropriate meal service techniques in different settings.', ['Service styles', 'Serving procedures', 'Customer care']],
    ['4.4 The Art of Entertaining', 'The art of entertaining and festival dishes', 'Plan entertaining occasions and prepare suitable festival dishes.', ['Entertaining and occasion planning', 'Festival dishes', 'Food service organisation']],
    ['4.5 Consumer Education', 'Consumer education', 'Apply consumer rights and responsibilities when selecting food products and services.', ['Consumer rights', 'Consumer responsibilities', 'Informed food choices']],
    ['4.6 Entrepreneurship', 'Food and nutrition business ventures', 'Establish and manage a food and nutrition business venture.', ['Business opportunities', 'Business planning', 'Enterprise management']],
  ]),
];

export const HOSPITALITY_MANAGEMENT_FORM_TOPICS: FormTopic[] = [
  // Topic headings and form placement follow the Ministry of Education's 2024 syllabus contents.
  ...build('hm', 'Form 1', [
    ['1.1 Introduction to hospitality', 'Introduction to hospitality', 'Explore the history, sectors, practices, benefits and departments of the hospitality industry in Zambia.', ['Historical development of hospitality', 'Traditional and modern hospitality practices in Zambia', 'Benefits and departments of hospitality facilities']],
    ['1.2 Front office operations', 'Front office operations', 'Develop basic front-office skills and use relevant equipment to support guest services.', ['Front-office roles and personnel', 'Guest reservations, reception and registration', 'Front-office equipment and records']],
    ['1.3 Food and beverages operations', 'Food and beverage operations', 'Understand food and beverage service and apply safe, appropriate food preparation practices.', ['Food and beverage roles and operations', 'Hygiene, safety and nutrition in cookery', 'Cookery equipment, methods and basic skills']],
    ['1.4 Housekeeping operations', 'Housekeeping operations', 'Maintain hospitality facilities through safe cleaning, housekeeping and laundry practices.', ['Housekeeping organisation and routines', 'Cleaning, hygiene, waste and pest control', 'Decoration, laundry and care of facilities']],
    ['1.5 Cosmetology', 'Cosmetology', 'Explore personal care and basic cosmetology practices relevant to hospitality services.', ['Personal grooming and hygiene', 'Basic cosmetology services', 'Safe handling of products and equipment']],
    ['1.6 Entrepreneurship', 'Entrepreneurship', 'Identify and develop simple business opportunities in the hospitality industry.', ['Hospitality business opportunities', 'Basic planning and costing', 'Customer needs and promotion']],
  ]),
  ...build('hm', 'Form 2', [
    ['2.1 Introduction to hospitality', 'Introduction to hospitality', 'Extend understanding of hospitality industry sectors, services and career opportunities.', ['Hospitality sectors and services', 'Industry roles and career pathways', 'Economic and community contribution']],
    ['2.2 Front office', 'Front office', 'Apply front-office procedures and maintain effective guest-service records.', ['Guest reception and service', 'Front-office procedures and equipment', 'Communication and record keeping']],
    ['2.3 Housekeeping', 'Housekeeping', 'Manage housekeeping activities and maintain clean, safe guest environments.', ['Housekeeping procedures and records', 'Cleaning and maintenance', 'Laundry and linen care']],
    ['2.4 Food and beverage services', 'Food and beverage services', 'Provide food and beverage services using appropriate service procedures.', ['Food and beverage service operations', 'Table setting and service', 'Customer care and hygiene']],
    ['2.5 Cosmetology', 'Cosmetology', 'Develop practical cosmetology and personal-care skills while observing safety and hygiene.', ['Personal care services', 'Cosmetology tools and products', 'Hygiene and safe practice']],
    ['2.6 Entrepreneurship', 'Entrepreneurship', 'Apply enterprise skills to hospitality products and services.', ['Business opportunities', 'Planning and costing', 'Marketing and customer relations']],
  ]),
  ...build('hm', 'Form 3', [
    ['3.1 Health and Safety', 'Health and safety', 'Identify workplace hazards and apply health and safety measures in hospitality settings.', ['Workplace hazards and risk assessment', 'Safety controls and regulations', 'Emergency procedures']],
    ['3.2 Food safety', 'Food safety', 'Apply food-safety principles throughout food handling, preparation and service.', ['Food hygiene and contamination', 'Safe handling and storage', 'Food spoilage and prevention']],
    ['3.3 Customer care', 'Customer care', 'Provide effective customer care and respond appropriately to guest needs.', ['Customer needs and expectations', 'Communication and service standards', 'Customer satisfaction']],
    ['3.4 Cosmetology', 'Cosmetology', 'Apply cosmetology knowledge and practical skills in hospitality-related personal-care services.', ['Anatomy and physiology relevant to cosmetology', 'Cosmetology treatments and techniques', 'Safe and professional practice']],
    ['3.5 Professional conduct', 'Professional conduct', 'Demonstrate professional behaviour and ethical conduct in hospitality workplaces.', ['Professional appearance and attitude', 'Workplace ethics and responsibility', 'Teamwork and service standards']],
    ['3.6 Communication', 'Communication', 'Use effective communication methods in hospitality operations.', ['Verbal and non-verbal communication', 'Guest and workplace communication', 'Communication tools and records']],
    ['3.7 Security in hospitality', 'Security in hospitality', 'Apply security procedures to protect guests, staff, property and information.', ['Security risks and prevention', 'Access control and reporting', 'Guest and property protection']],
    ['3.8 Entrepreneurship', 'Entrepreneurship', 'Develop and evaluate hospitality enterprise ideas using basic business skills.', ['Business opportunities and planning', 'Marketing and sales strategies', 'Costing and financial management']],
  ]),
  ...build('hm', 'Form 4', [
    ['4.1 Components of hospitality industry', 'Components of the hospitality industry', 'Analyse the major components of the hospitality industry and how they work together.', ['Hospitality sectors and facilities', 'Industry relationships and operations', 'Career and enterprise opportunities']],
    ['4.2 Principles of food preparation', 'Principles of food preparation', 'Apply scientific and practical principles to prepare food safely and effectively.', ['Food preparation principles', 'Culinary techniques and methods', 'Food safety and quality']],
    ['4.3 Gastronomy', 'Gastronomy', 'Explore food culture, indigenous cuisine and innovation in food preparation and presentation.', ['Food and culture', 'Indigenous and international cuisines', 'Gastronomy and culinary innovation']],
    ['4.4 Management', 'Management', 'Apply management principles to hospitality facilities and service operations.', ['Planning and organising operations', 'Managing people and resources', 'Monitoring service quality']],
    ['4.5 Entrepreneurship', 'Entrepreneurship', 'Plan and present a viable hospitality business venture.', ['Business planning and feasibility', 'Financial planning and costing', 'Marketing and enterprise development']],
  ]),
];
export const TRAVEL_AND_TOURISM_FORM_TOPICS: FormTopic[] = [

  ...build('tt', 'Form 1', [
    ['Travel and Tourism in Zambia', 'History of tourism in Zambia', 'Explore the history and development of tourism in Zambia.', ['Historical development', 'Tourism milestones', 'Tourism in local communities']],
    ['Travel and Tourism in Zambia', 'Forms of tourism and career development', 'Identify forms of tourism and career opportunities in the travel and tourism industry.', ['Forms of tourism', 'Tourism careers', 'Career skills']],
    ['Travel and Tourism Elements', 'Travel and tourism elements', 'Explain the elements that make up travel and tourism.', ['Travel services', 'Tourism products', 'Tourism infrastructure']],
    ['Tourists’ Code of Behaviour', 'Responsible travel behaviour', 'Demonstrate responsible behaviour when visiting destinations and interacting with host communities.', ['Tourist code of behaviour', 'Respect for local culture', 'Environmental responsibility']],
    ['Motivation to Travel', 'Aspects of travel motivation', 'Explain factors that motivate people to travel.', ['Travel motives', 'Needs and interests', 'Destination choices']],
  ]),
  ...build('tt', 'Form 2', [
    ['Tourism Destination and Attraction in Zambia', 'Tourism regions and attraction centres', 'Identify tourism regions and attraction centres in Zambia.', ['Tourism regions', 'Attraction centres', 'Destination features']],
    ['Tourism Destination Planning', 'Tourism destination packages and carrying capacity', 'Plan destination packages while considering visitor needs and carrying capacity.', ['Destination packages', 'Itineraries', 'Carrying capacity']],
    ['Intermediaries in Tourism', 'Skills used by tourism intermediaries', 'Explain the roles and skills of intermediaries in the tourism industry.', ['Travel agents', 'Tour operators', 'Communication and customer service']],
    ['Seasonality in Tourism', 'Planning events according to seasons', 'Plan tourism events and activities in relation to seasonal patterns.', ['Peak and off-peak seasons', 'Seasonal demand', 'Event planning']],
  ]),
  ...build('tt', 'Form 3', [
    ['Sustainable Tourism', 'Sustainable tourism practices', 'Practise sustainable tourism that supports communities and protects destinations.', ['Environmental conservation', 'Community participation', 'Responsible tourism']],
    ['Hotels and Lodges', 'Hotels and lodges', 'Explain the operations and services provided by hotels and lodges.', ['Types of accommodation', 'Hotel and lodge services', 'Guest needs']],
    ['Hotel Departments', 'Front office, housekeeping and food and beverage services', 'Describe the roles of key hotel departments and how they work together.', ['Front office', 'Housekeeping', 'Food and beverage services']],
    ['Customer Services in Travel and Tourism', 'Good customer service and stress management', 'Deliver good customer service and manage stress in tourism workplaces.', ['Customer care', 'Service standards', 'Stress management']],
  ]),
  ...build('tt', 'Form 4', [
    ['Tour Guiding', 'Tour guiding principles and types of tour guides', 'Apply tour guiding principles and identify different types of tour guides.', ['Tour guiding principles', 'Types of tour guides', 'Interpretation and visitor care']],
    ['Safari and Tour Operations', 'Safari and tour operators in Zambia', 'Explain safari and tour operations in Zambia, including national parks and game management areas.', ['Safari and tour operators', 'National parks', 'Game Management Areas']],
    ['Global Issues in Tourism', 'Global challenges in the tourism industry', 'Evaluate global challenges that affect the tourism industry.', ['Global tourism challenges', 'Health and safety', 'Industry resilience']],
    ['Environmental Issues in Tourism', 'Conservation, social and cultural issues', 'Apply conservation practices and assess social and cultural issues in tourism.', ['Conservation practices', 'Social impacts', 'Cultural issues in tourism']],
  ]),
];
