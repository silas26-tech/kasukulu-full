export type PracticalExamGuideData = {
  focus: string[];
  writing: string[];
  earn: string[];
  officialMarks?: string;
};

export const PRACTICAL_EXAM_GUIDES: Record<string, PracticalExamGuideData> = {
  "Biology": {
    focus: ["Microscope work and biological drawings", "Specimen observation, classification and identification", "Food tests, enzymes, osmosis and investigations", "Tables, graphs, calculations, conclusions and evaluation"],
    writing: ["Short structured questions based on a biological situation or diagram", "Identify, label, compare and explain structures or processes", "Interpret experimental results and data; draw a suitable graph when asked", "Describe a fair test, variables, method, safety and sources of error"],
    earn: ["Use correct biological terms and label diagrams with straight ruled lines", "Record observations, not guesses; include units in tables", "Show calculations and use data to support conclusions", "Distinguish what you observed from what you infer"],
    officialMarks: "2026 ECZ Natural Sciences SBA: 100 raw marks in Form 2 and 100 in Form 3 (200 raw marks across the two years); SBA contributes 30% of the final subject score. Form 4 has no SBA."
  },
  "Chemistry": {
    focus: ["Measurement, apparatus identification and laboratory safety", "Separation techniques, rates, acids, bases and salts", "Qualitative analysis and observations", "Experimental data, graphs, calculations and chemical equations"],
    writing: ["Structured questions using experimental scenarios, diagrams and results", "State observations precisely, then explain them using chemistry", "Complete equations, calculations and data interpretation", "Describe methods, variables, safety and how to improve reliability"],
    earn: ["Write visible changes accurately: colour, precipitate, gas, temperature or other evidence", "Balance equations and show each calculation step", "Use correct units, significant figures and chemical names/formulae", "Never replace an observation with an unsupported explanation"],
    officialMarks: "2026 ECZ Natural Sciences SBA: 100 raw marks in Form 2 and 100 in Form 3 (200 raw marks across the two years); SBA contributes 30% of the final subject score. Form 4 has no SBA."
  },
  "Physics": {
    focus: ["Measurement, instrument reading and experimental setup", "Motion, forces, moments, heat, light, waves and electricity investigations", "Tables, plotted graphs, gradients and relationships", "Calculations, units, uncertainty and evaluation"],
    writing: ["Structured numerical and explanation questions", "Interpret apparatus diagrams and describe experimental procedures", "Plot and interpret graphs when instructed", "Use equations, substitutions, units and appropriate conclusions"],
    earn: ["Show formula, substitution, working and final answer with unit", "Choose a sensible scale; label both axes with quantity and unit", "Plot points accurately and draw the required best-fit line or curve", "Explain anomalies and suggest realistic improvements"],
    officialMarks: "2026 ECZ Natural Sciences SBA: 100 raw marks in Form 2 and 100 in Form 3 (200 raw marks across the two years); SBA contributes 30% of the final subject score. Form 4 has no SBA."
  },
  "Agricultural Science": {
    focus: ["Crop and livestock management tasks", "Soil, seeds, pests, diseases and farm tools", "Field investigations, observations and measurements", "Farm records, enterprise planning and interpretation of data"],
    writing: ["Scenario-based questions about solving farm production problems", "Identify tools, materials, specimens, pests or management practices", "Interpret field observations, tables, diagrams and farm records", "Explain sustainable practices and justify recommendations"],
    earn: ["Name the tool or practice and state its correct use", "Record dates, quantities, units and observations clearly", "Relate recommendations to evidence and local farming conditions", "Show calculations for yields, costs, ratios or profits where asked"],
    officialMarks: "2026 ECZ Natural Sciences SBA: 100 raw marks in Form 2 and 100 in Form 3 (200 raw marks across the two years); SBA contributes 30% of the final subject score. Form 4 has no SBA."
  },
  "Geography": {
    focus: ["Fieldwork planning, data collection and presentation", "Map skills, direction, scale, bearings and symbols", "Weather observations, surveys, sampling and land-use studies", "Tables, graphs, maps, analysis and evidence-based conclusions"],
    writing: ["Interpret maps, photographs, graphs, tables and fieldwork scenarios", "Describe methods of collecting reliable geographical data", "Explain patterns, relationships, causes and effects", "Evaluate limitations and suggest improvements to an investigation"],
    earn: ["Include map titles, keys, scale, north arrow and clear labels where relevant", "Use correct units and plot data accurately", "Quote evidence from the source or dataset in explanations", "Separate description of a pattern from explanation of its causes"],
  },
  "Computer Studies": {
    focus: ["Practical computer operations and file management", "Word processing, spreadsheets, presentations and databases", "Algorithms, flowcharts, coding and debugging where prescribed", "Safe, responsible and secure use of digital systems"],
    writing: ["Scenario-based questions about choosing and using ICT tools", "Interpret flowcharts, tables, database structures and output", "Explain steps, commands, functions and troubleshooting", "Practical tasks may require creating, formatting, saving or presenting a digital file"],
    earn: ["Follow the task instructions and save work using the required filename/location", "Use appropriate formulas, references, data types and formatting", "Check output before submitting and correct errors systematically", "Explain why a tool or method is suitable for the stated problem"],
  },
  "Art and Design": {
    focus: ["Art history and terminology, including Zambian and world art", "Drawing and painting from observation, still life and living subjects", "Design on paper, composition, perspective and colour", "Craft processes, sculpture, graphic design and entrepreneurship"],
    writing: ["Short responses defining or distinguishing art terms and techniques", "Questions interpreting images, artworks, themes and design choices", "Explain materials, processes, safety and functions of crafts", "Practical/coursework assessment may require original artwork or an artefact"],
    earn: ["Use accurate art vocabulary and refer to visible evidence in an image", "Plan composition, proportion, perspective, tone, colour and space", "Show process and technical control; finish work carefully", "Keep work original and explain choices in relation to the theme"],
    officialMarks: "2026 ECZ Practical Subjects SBA guide: Art and Design Component 1 includes 100 raw marks of practical assessment tasks plus 50 raw marks of project/coursework in the stated framework; the guide also describes Form 2 and Form 3 SBA schedules. Confirm the applicable assessment scheme for your examination cohort."
  },
  "Musical Arts Education": {
    focus: ["Musical elements, notation, rhythm, melody and harmony", "Listening, identifying instruments and analysing music", "Performance skills, ensemble work and Zambian musical traditions", "Composition, interpretation and musical terminology"],
    writing: ["Identify and explain musical terms from notation or listening examples", "Read simple notation and analyse rhythm, pitch, tempo and dynamics", "Describe instruments, sound production and performance techniques", "Performance assessment may require demonstrating a prepared skill or piece"],
    earn: ["Use correct notation and terminology", "Keep a steady pulse, accurate pitch and clear rhythm", "Follow the performance brief and demonstrate preparation", "Explain musical observations with specific examples"],
  },
  "Design and Technology": {
    focus: ["Design briefs, specifications and problem solving", "Sketching, drawing, dimensions and material selection", "Tools, workshop processes, joints and construction", "Testing, evaluation, safety and project development"],
    writing: ["Interpret a design problem and identify user requirements", "Produce labelled sketches, dimensions and a logical making sequence", "Identify tools/materials and explain their safe use", "Evaluate a product against its specification and suggest improvements"],
    earn: ["Label sketches clearly and include dimensions and units", "Choose materials and processes that meet the stated requirements", "Show safe, accurate workmanship and explain decisions", "Test the finished product against the original design brief"],
  },
  "Fashion and Fabrics": {
    focus: ["Textiles, fibres, fabric properties and care", "Body measurements, pattern drafting and garment construction", "Stitches, seams, fastenings and sewing-machine operation", "Design, finishing, presentation and practical problem solving"],
    writing: ["Identify fabrics, tools, stitches, symbols and garment details", "Interpret pattern diagrams and measurement instructions", "Explain construction sequences and fabric-care choices", "Practical tasks may involve making, altering or finishing an item"],
    earn: ["Record measurements accurately and label pattern pieces", "Use correct stitch and seam terminology", "Keep construction neat, secure and appropriate to the design", "Observe safe handling of needles, scissors and irons"],
  },
  "Food and Nutrition": {
    focus: ["Nutrients, meal planning and dietary needs", "Food preparation methods, cooking principles and presentation", "Food hygiene, safety, storage and prevention of contamination", "Menu planning, budgeting and evaluation of meals"],
    writing: ["Apply nutrition knowledge to a given person, family or situation", "Plan dishes, ingredients, quantities, equipment and a sequence of work", "Explain cooking methods, hygiene and food-safety decisions", "Practical tasks may require preparation, cooking and presentation"],
    earn: ["Plan time and tasks before starting; measure ingredients accurately", "Demonstrate hygienic handling and safe equipment use", "Use suitable methods and present food attractively", "Evaluate nutrition, cost, appearance and suitability against the task"],
  },
  "Hospitality Management": {
    focus: ["Guest care, reception and communication", "Food and beverage service, table setting and service sequence", "Food hygiene, workplace safety and professional standards", "Event planning, accommodation and customer-service situations"],
    writing: ["Respond to realistic guest or workplace scenarios", "Identify service equipment and explain correct use", "Sequence service procedures and solve customer-service problems", "Practical assessment may involve role-play or demonstrating service skills"],
    earn: ["Be courteous, accurate and professional in every interaction", "Follow the required service sequence and hygiene standards", "Use equipment safely and keep the service area organised", "Explain how your response meets the guest's needs"],
  },
  "Travel and Tourism": {
    focus: ["Tourism resources, attractions and destination knowledge", "Map reading, itinerary planning and visitor information", "Customer care, sustainable tourism and local community impacts", "Tourism products, marketing and enterprise"],
    writing: ["Interpret tourism scenarios, maps, brochures and visitor data", "Prepare or evaluate an itinerary for a stated visitor profile", "Explain responsible tourism and destination management", "Recommend services using evidence about visitor needs, access and cost"],
    earn: ["Use accurate destination facts and clear map/route information", "Make itineraries realistic, timed and suitable for the visitor", "Consider accessibility, safety, budget and sustainability", "Support recommendations with reasons rather than unsupported claims"],
  },
  "Home Management": {
    focus: ["Household resource management, budgeting and consumer decisions", "Cleaning, care of the home and safe use of equipment", "Family needs, nutrition, clothing and household routines", "Practical projects, planning and evaluation"],
    writing: ["Solve household scenarios using logical, economical decisions", "Interpret budgets, schedules, labels and care symbols", "Explain safe cleaning, storage and appliance procedures", "Practical/coursework tasks may involve planning or demonstrating household skills"],
    earn: ["Show calculations clearly and keep budgets balanced", "Choose safe methods and suitable equipment", "Organise tasks in a logical order and justify decisions", "Use clear tables, schedules and accurate terminology"],
  },
  "Physical Education": {
    focus: ["Movement skills, fitness components and physical performance", "Rules, tactics and techniques in selected activities", "Training principles, health, safety and officiating", "Performance observation, measurement and evaluation"],
    writing: ["Answer questions about rules, techniques, fitness and training", "Interpret performance data and explain fitness concepts", "Describe warm-up, cool-down, safety and injury prevention", "Practical assessment may require demonstrating a skill or performance"],
    earn: ["Demonstrate correct technique, control and understanding of rules", "Follow instructions and show sportsmanship", "Record measurements with units and interpret results carefully", "Explain how practice and training improve performance"],
  },
};

export const ECZ_NATURAL_SCIENCE_SBA_URL = "https://www.exams-council.org.zm/wp-content/uploads/2026/11/ECSEOL-Natural-Sciences-SBA-Guidelines.pdf";
export const ECZ_PRACTICAL_SBA_URL = "https://www.exams-council.org.zm/wp-content/uploads/2026/11/ECSEOL-Practical-Subjects-SBA-Guidelines-.pdf";
export const ECZ_ASSESSMENT_SCHEMES_URL = "https://www.exams-council.org.zm/wp-content/uploads/2026/11/ECSEOL-Assessment-Schemes.pdf";
