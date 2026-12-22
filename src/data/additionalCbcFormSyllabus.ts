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
    ['1.1 Kitchen and Food Laboratory', 'Kitchen and food laboratory', 'Use kitchen facilities, equipment and safe working practices.', ['Kitchen layout and equipment', 'Personal and food hygiene', 'Safety and first aid']],
    ['1.2 Nutrition', 'Nutrition', 'Explain nutrients, food groups and their functions in the body.', ['Nutrients and sources', 'Functions of nutrients', 'Balanced diets']],
    ['1.3 Digestion and Absorption of Nutrients', 'Digestion and absorption', 'Describe digestion and how nutrients are absorbed and used.', ['Digestive organs', 'Mechanical and chemical digestion', 'Absorption']],
    ['1.4 Cooking Food', 'Cooking food', 'Apply suitable methods when preparing and cooking food.', ['Methods of cooking', 'Effects of heat', 'Food preparation and presentation']],
  ]),
  ...build('fn', 'Form 2', [
    ['2.1 Practical Planning', 'Practical planning', 'Plan food practicals using time, resources and appropriate methods.', ['Planning and costing', 'Equipment and ingredients', 'Work schedules']],
    ['2.2 Recipes', 'Recipes', 'Interpret, adapt and use recipes accurately.', ['Recipe structure', 'Measurements', 'Recipe adaptation']],
    ['2.3 Meal Planning', 'Meal planning', 'Plan balanced meals for different people and occasions.', ['Nutritional needs', 'Meal combinations', 'Budgeting']],
    ['2.4 Table Setting and Table Etiquettes', 'Table setting and etiquette', 'Prepare table settings and demonstrate appropriate dining etiquette.', ['Table appointments', 'Formal and informal settings', 'Table manners']],
    ['2.5 Packaging', 'Food packaging', 'Select packaging that protects food and communicates product information.', ['Packaging materials', 'Labelling', 'Food protection']],
    ['2.6 Food Additives', 'Food additives', 'Explain the uses and safe handling of food additives.', ['Types of additives', 'Functions', 'Food labels and safety']],
    ['2.7 Stocks, Soups, Sauces and Gravy', 'Stocks, soups, sauces and gravy', 'Prepare basic stocks, soups, sauces and gravies.', ['Ingredients and methods', 'Consistency and flavour', 'Hygienic preparation']],
    ['2.8 Convenience Foods', 'Convenience foods', 'Evaluate and prepare convenience foods appropriately.', ['Types of convenience foods', 'Advantages and limitations', 'Safe preparation']],
    ['2.9 Food Storage', 'Food storage', 'Store food safely to maintain quality and prevent waste.', ['Storage conditions', 'Temperature control', 'Stock rotation']],
  ]),
  ...build('fn', 'Form 3', [
    ['3.1 Food Contamination', 'Food contamination', 'Identify sources of contamination and prevent them during food handling.', ['Physical, chemical and biological contamination', 'Cross-contamination', 'Prevention']],
    ['3.2 Food Spoilage and Poisoning', 'Food spoilage and poisoning', 'Explain causes, signs and prevention of food spoilage and food poisoning.', ['Micro-organisms', 'Symptoms and risks', 'Food safety practices']],
    ['3.3 Food Preservation', 'Food preservation', 'Apply preservation methods to extend food shelf life.', ['Drying and salting', 'Heating and cooling', 'Packaging and storage']],
    ['3.4 Food Commodities', 'Food commodities', 'Identify and use food commodities according to their properties.', ['Selection and quality', 'Storage', 'Uses in meal preparation']],
    ['3.5 Flour Mixtures', 'Flour mixtures', 'Prepare and evaluate a range of flour mixtures.', ['Shortcrust and pastry', 'Batter and dough', 'Raising agents']],
  ]),
  ...build('fn', 'Form 4', [
    ['4.1 Research in Food and Nutrition', 'Research in food and nutrition', 'Investigate food and nutrition issues using appropriate research methods.', ['Research questions', 'Data collection', 'Analysis and reporting']],
    ['4.2 Food Service', 'Food service', 'Plan and deliver food service for different settings.', ['Service styles', 'Menu planning', 'Customer care and hygiene']],
    ['4.3 Consumer Education', 'Consumer education', 'Make informed food choices and assess food products and services.', ['Food labelling', 'Consumer rights', 'Value and quality']],
    ['4.4 Entrepreneurship', 'Food and nutrition entrepreneurship', 'Develop a small food-related enterprise using sound business practices.', ['Business ideas', 'Costing and pricing', 'Marketing and records']],
  ]),
];

export const HOSPITALITY_MANAGEMENT_FORM_TOPICS: FormTopic[] = [
  ...build('hm', 'Form 1', [
    ['1.1 Introduction to Hospitality', 'Introduction to hospitality', 'Explore the history, value and structure of the hospitality industry.', ['Historical development', 'Traditional and modern Zambian practices', 'Benefits and career paths']],
    ['1.2 Front Office Operations', 'Front office operations', 'Carry out basic reception and guest-service duties.', ['Reception roles', 'Guest enquiries', 'Front office equipment']],
    ['1.3 Food and Beverages Operations', 'Food and beverage operations', 'Describe food and beverage service and safe handling.', ['Service areas', 'Service equipment', 'Hygiene']],
    ['1.4 Housekeeping Operations', 'Housekeeping operations', 'Maintain clean, safe and welcoming hospitality spaces.', ['Cleaning equipment', 'Room care', 'Housekeeping routines']],
    ['1.5 Cosmetology', 'Cosmetology', 'Apply basic personal grooming and beauty-care practices.', ['Personal care', 'Tools and products', 'Hygiene and safety']],
    ['1.6 Entrepreneurship', 'Hospitality entrepreneurship', 'Identify business opportunities in hospitality services.', ['Business ideas', 'Customer needs', 'Basic costing']],
  ]),
  ...build('hm', 'Form 2', [
    ['2.1 Introduction to Hospitality', 'Hospitality and the economy', 'Explain how hospitality contributes to employment and economic activity.', ['Economic contribution', 'Industry stakeholders', 'Local examples']],
    ['2.2 Front Office', 'Front office services', 'Provide effective front office services and maintain guest records.', ['Reservations and check-in', 'Guest communication', 'Records']],
    ['2.3 Housekeeping', 'Housekeeping management', 'Apply housekeeping procedures in rooms and public areas.', ['Cleaning processes', 'Laundry', 'Maintenance']],
    ['2.4 Food and Beverage Services', 'Food and beverage services', 'Prepare and deliver food and beverage service.', ['Service methods', 'Equipment', 'Customer interaction']],
    ['2.5 Cosmetology', 'Cosmetology services', 'Demonstrate safe and professional cosmetology practices.', ['Client care', 'Treatments and tools', 'Sanitation']],
    ['2.6 Entrepreneurship', 'Hospitality business operations', 'Plan a small hospitality service and maintain basic records.', ['Business planning', 'Costs and revenue', 'Record keeping']],
  ]),
  ...build('hm', 'Form 3', [
    ['3.1 Health and Safety', 'Health and safety in hospitality', 'Apply workplace safety procedures and comply with relevant rules.', ['Workplace hazards', 'Safety protocols', 'Emergency procedures']],
    ['3.2 Food Safety', 'Food safety', 'Implement safe food handling and food-safety plans.', ['Food hygiene', 'Temperature control', 'Food spoilage prevention']],
    ['3.3 Customer Care', 'Customer care', 'Deliver quality service and respond professionally to customer needs.', ['Customer expectations', 'Complaint handling', 'Service standards']],
    ['3.4 Cosmetology', 'Cosmetology practice', 'Apply appropriate cosmetology procedures and professional standards.', ['Client consultation', 'Treatment procedures', 'Hygiene']],
    ['3.5 Professional Conduct', 'Professional conduct', 'Demonstrate ethical behaviour and professional workplace conduct.', ['Work ethics', 'Teamwork', 'Personal presentation']],
    ['3.6 Communication', 'Communication in hospitality', 'Communicate effectively with guests and colleagues.', ['Verbal and non-verbal communication', 'Telephone and written communication', 'Cultural sensitivity']],
    ['3.7 Security in Hospitality', 'Security in hospitality', 'Apply security measures to protect guests, staff and property.', ['Access control', 'Incident reporting', 'Guest and property safety']],
    ['3.8 Entrepreneurship', 'Hospitality entrepreneurship', 'Evaluate and develop hospitality business opportunities.', ['Market needs', 'Business planning', 'Financial records']],
  ]),
  ...build('hm', 'Form 4', [
    ['4.1 Components of Hospitality Industry', 'Components of the hospitality industry', 'Analyse the sectors and relationships within hospitality facilities.', ['Accommodation and food services', 'Facility departments', 'Industry relationships']],
    ['4.2 Principles of Food Preparation', 'Principles of food preparation', 'Apply appropriate methods and techniques when preparing food.', ['Cooking methods', 'Food quality', 'Kitchen organisation']],
    ['4.3 Gastronomy', 'Gastronomy and food culture', 'Explore culinary traditions and innovate with local foods.', ['Food culture', 'Indigenous dishes', 'Culinary presentation']],
    ['4.4 Management', 'Hospitality management', 'Apply management principles to hospitality operations.', ['Planning and organising', 'Staff and resources', 'Quality control']],
    ['4.5 Entrepreneurship', 'Hospitality enterprise development', 'Plan and evaluate a hospitality enterprise.', ['Business plan', 'Costing and pricing', 'Marketing and evaluation']],
  ]),
];

export const TRAVEL_AND_TOURISM_FORM_TOPICS: FormTopic[] = [
  ...build('tt', 'Form 1', [
    ['1.1 Introduction to Travel and Tourism Industry', 'Introduction to travel and tourism', 'Explore the tourism industry, its development in Zambia and related careers.', ['History of tourism in Zambia', 'Forms of tourism', 'Career opportunities']],
    ['1.2 Tourists', 'Tourists and responsible behaviour', 'Identify types of tourists and explain responsible travel behaviour.', ['Tourist characteristics', 'Tourists’ code of behaviour', 'Host communities']],
    ['1.3 Motivation in Tourism', 'Motivation to travel', 'Explain why people travel and the factors that influence travel decisions.', ['Travel motives', 'Push and pull factors', 'Travel choices']],
    ['1.4 Tourism Products and Services', 'Tourism products and services', 'Identify tourism products and services available in Zambia.', ['Attractions and activities', 'Transport and accommodation', 'Tourism services']],
  ]),
  ...build('tt', 'Form 2', [
    ['2.1 Tourism Destination – Zambia', 'Tourism destinations in Zambia', 'Identify tourism regions and attractions across Zambia.', ['Tourism regions', 'Attraction centres', 'Destination features']],
    ['2.2 Tourism Destination Planning', 'Tourism destination planning', 'Plan destination packages while considering visitor needs and carrying capacity.', ['Destination packages', 'Itineraries', 'Carrying capacity']],
    ['2.3 Intermediaries in Tourism', 'Tourism intermediaries', 'Explain the roles and skills of intermediaries in the tourism industry.', ['Travel agents', 'Tour operators', 'Customer communication']],
    ['2.4 Seasonality in Tourism', 'Seasonality in tourism', 'Plan tourism activities and events around seasonal patterns.', ['Peak and off-peak seasons', 'Seasonal demand', 'Event planning']],
    ['2.5 Impacts of Tourism', 'Impacts of tourism', 'Assess economic, social, cultural and environmental effects of tourism.', ['Economic impacts', 'Social and cultural impacts', 'Environmental impacts']],
  ]),
  ...build('tt', 'Form 3', [
    ['3.1 Sustainable Tourism', 'Sustainable tourism', 'Apply principles that support sustainable tourism practices.', ['Conservation', 'Community participation', 'Responsible tourism']],
    ['3.2 Hotels and Lodges', 'Hotels and lodges', 'Explain the operations and services offered by hotels and lodges.', ['Types of accommodation', 'Guest services', 'Standards and facilities']],
    ['3.3 Hotel Departments', 'Hotel departments', 'Describe the functions of key departments in a hotel.', ['Front office', 'Housekeeping', 'Food and beverage']],
    ['3.4 Customer Care in Travel and Tourism', 'Customer care in tourism', 'Provide quality customer service and manage service challenges.', ['Customer needs', 'Service standards', 'Stress management']],
    ['3.5 Events Planning in Tourism', 'Events planning', 'Plan tourism-related events and coordinate resources.', ['Event concepts', 'Schedules and logistics', 'Evaluation']],
    ['3.6 Marketing and Promotions in Tourism', 'Tourism marketing and promotion', 'Promote tourism products and destinations to target markets.', ['Market segments', 'Promotional tools', 'Digital marketing']],
  ]),
  ...build('tt', 'Form 4', [
    ['4.1 Tour Guiding', 'Tour guiding', 'Apply tour-guiding principles and communicate information to visitors.', ['Guide roles and ethics', 'Interpretation skills', 'Types of tour guides']],
    ['4.2 Safari and Tour Operators', 'Safari and tour operations', 'Explain the work of safari and tour operators in Zambia.', ['Tour operators', 'National parks and GMAs', 'Tour packages']],
    ['4.3 Global Issues in Tourism', 'Global issues in tourism', 'Evaluate global challenges affecting the tourism industry.', ['Climate and sustainability', 'Health and safety', 'Social and economic challenges']],
    ['4.4 Entrepreneurship', 'Tourism entrepreneurship', 'Develop and assess a tourism business opportunity.', ['Business opportunities', 'Planning and costing', 'Marketing and customer care']],
  ]),
];
