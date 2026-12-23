import { useState } from "react";

type Apparatus = { name: string; kind: "glassware" | "microscope" | "balance" | "heat" | "measuring" | "computer" | "tool" | "food" | "sport" | "field" | "camera" | "music" | "funnel" | "circuit" | "seed" | "weather" | "map" | "palette" | "sewing" | "thermometer" | "cameraTripod" | "ball" | "keyboard" | "sieve" | "firstAid"; purpose: string; parts: { label: string; function: string }[]; handling: string };

type ReferenceDiagram = { title: string; description: string; file: string; source: string; license: string; licenseUrl: string };
const SUBJECT_REFERENCE_DIAGRAMS: Record<string, ReferenceDiagram[]> = {
  Biology: [
    { title: "Plant and animal cells", description: "Compare structures shared by animal and plant cells and parts found only in plant cells.", file: "Differences_between_simple_animal_and_plant_cells_(en).svg", source: "Wikimedia Commons · domdomegg", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/" },
    { title: "Plant cell structure", description: "A labelled reference for the cell wall, membrane, cytoplasm, nucleus, vacuole and chloroplasts.", file: "Plant_cell_structure-gl.svg", source: "Wikimedia Commons · LadyofHats", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    { title: "Compound microscope parts", description: "A labelled microscope diagram to support practical work with prepared slides.", file: "Parts_of_a_Microscope_(english).png", source: "Wikimedia Commons · Thebiologyprimer", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
  ],
  Chemistry: [
    { title: "Filtration apparatus", description: "Shows how a filter separates an insoluble solid from a liquid. Compare the residue and filtrate.", file: "Vacuum-filtration-diagram.png", source: "Wikimedia Commons · Benjah-bmm27", license: "Public domain", licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/" },
    { title: "Filter funnel apparatus", description: "A real apparatus reference for the funnel and receiving flask used in filtration.", file: "FilterFunnelApparatus.png", source: "Wikimedia Commons · Smokefoot", license: "Public domain", licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/" },
    { title: "Laboratory beaker", description: "A simple reference image of common laboratory glassware.", file: "Lab_beaker.png", source: "Wikimedia Commons · Theresa knott", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" }
  ],
  Physics: [
    { title: "Ammeter circuit", description: "A circuit diagram showing how an ammeter is included in a circuit to measure current.", file: "Ammeter_circuit.svg", source: "Wikimedia Commons · Maxmath12", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    { title: "Open-circuit test", description: "A practical circuit reference for studying measuring instruments and circuit connections.", file: "Open_circuit_test.png", source: "Wikimedia Commons · Shriram", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" }
  ],
  Geography: [
    { title: "Rain gauge", description: "A real weather instrument used to collect and measure rainfall.", file: "Rain_gauge.JPG", source: "Wikimedia Commons · Ksd5", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    { title: "Orienteering compass parts", description: "A labelled reference for using a compass during map reading and field navigation.", file: "Orienteering_thumb_compass_parts_-_en.svg", source: "Wikimedia Commons · gonz4 / Openclipart", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
  ],
  "Agricultural Science": [
    { title: "Farm equipment", description: "A real-world reference photograph for identifying common farm equipment and discussing safe use.", file: "Farm_equipment.jpg", source: "Wikimedia Commons · NYAMBYO", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    { title: "Agricultural machinery", description: "A second equipment reference for comparing tools and machinery used in farm operations.", file: "Landwirtschaftliches_Gerät.jpg", source: "Wikimedia Commons · Abubiju", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
  ],
  "Computer Studies": [
    { title: "Computer hardware components", description: "A diagram identifying the main hardware components of a computer system.", file: "Hardware_Diagram.png", source: "Wikimedia Commons · Peter Astbury", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/" },
    { title: "Different digital devices", description: "A comparison of common digital devices and their forms.", file: "Different_devices_simple.svg", source: "Wikimedia Commons · CFCF", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
  ],
  "Art and Design": [
    { title: "Simple camera structure", description: "A simplified camera diagram to help learners identify the lens, body and light path when studying photography and visual communication.", file: "Simple_schema_camera.svg", source: "Wikimedia Commons · Lahminewski Lab", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
  ],
  "Musical Arts Education": [
    { title: "Musical instrument families", description: "A visual reference showing examples of different musical instruments for classification and comparison.", file: "Musical_instruments.png", source: "Wikimedia Commons · SunOfErat", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
  ],
  "Design and Technology": [
    { title: "Hand tools", description: "A real photograph of common hand tools. Identify each tool and discuss its purpose and safe handling.", file: "Table_of_hand_tools.jpg", source: "Wikimedia Commons · Jonathan Cutrer", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    { title: "Parts of a lever", description: "A labelled simple-machine diagram showing the fulcrum, effort and load.", file: "Parts_of_a_Lever.png", source: "Wikimedia Commons · Biologymama53", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
  ],
  "Fashion and Fabrics": [
    { title: "Sewing machine diagram", description: "A diagram of a modern sewing machine for identifying its main parts and their roles.", file: "Sewingmachine1.jpg", source: "Wikimedia Commons · unknown author", license: "Public domain", licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/" },
    { title: "Sewing kit", description: "A reference photograph of sewing tools and materials used in hand stitching and fabric work.", file: "Sewing_kit_-_Oakland_Museum_of_California_-_DSC05184.JPG", source: "Wikimedia Commons · Daderot", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
  ],
  "Food and Nutrition": [
    { title: "Food groups and nutrition pyramid", description: "A visual starting point for discussing food groups, variety and balanced eating. Compare its guidance with current Zambian nutrition teaching materials.", file: "Food_Pyramid.png", source: "Wikimedia Commons · BruceBlaus", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    { title: "Food pyramid reference", description: "A second food-group diagram for classroom comparison; nutrition guidance can vary by country and should be checked against the syllabus.", file: "Vegan_food_pyramid.svg", source: "Wikimedia Commons · Madprime", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
  ],
  "Hospitality Management": [
    { title: "Food groups and menu planning", description: "Use this nutrition diagram to discuss balanced menu choices and the role of variety in meal planning.", file: "Food_Pyramid.png", source: "Wikimedia Commons · BruceBlaus", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    { title: "Kitchen and food-service equipment", description: "A reference for recognising common utensils and laboratory-style glassware; compare with equipment used in your training kitchen.", file: "Laborgeräte_Aufbau,_CC_0.svg", source: "Wikimedia Commons · A.Spielhoff", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
  ],
  "Travel and Tourism": [
    { title: "Compass for navigation", description: "A compass diagram to support direction, map reading and basic route planning.", file: "Compass02.svg", source: "Wikimedia Commons · JohannPoufPouf", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    { title: "Compass parts for field navigation", description: "A labelled compass reference for interpreting direction during outdoor activities and visitor-route planning.", file: "Orienteering_thumb_compass_parts_-_en.svg", source: "Wikimedia Commons · gonz4 / Openclipart", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
  ],
  "Home Management": [
    { title: "First-aid kit contents", description: "A real reference photograph for discussing household preparedness and safe storage of first-aid supplies.", file: "First_aid_bag.jpg", source: "Wikimedia Commons · ProjectManhattan", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    { title: "Sewing kit for household repairs", description: "A reference photograph of basic sewing equipment used for simple clothing and household fabric repairs.", file: "Sewing_kit_-_Oakland_Museum_of_California_-_DSC05184.JPG", source: "Wikimedia Commons · Daderot", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
  ],
  "Physical Education": [
    { title: "First-aid supplies for sport", description: "A real reference photograph for discussing basic first-aid readiness and safe participation in physical activities.", file: "First_Aid_Kit_for_Immediate_Emergency_Response_01.jpg", source: "Wikimedia Commons · ABORISADEADETONA", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
    { title: "Training and sports equipment", description: "A selection of hand-held equipment to support discussion of equipment choice, inspection and safe storage.", file: "Table_of_hand_tools.jpg", source: "Wikimedia Commons · Jonathan Cutrer", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
  ]
};
function ReferenceDiagramGallery({ subject }: { subject: string }) {
  const diagrams = SUBJECT_REFERENCE_DIAGRAMS[subject] ?? [];
  if (!diagrams.length) return null;
  return <section className="space-y-3 rounded-2xl border border-emerald-200 bg-[#F0FBF5] p-4">
    <div><h3 className="text-base font-black text-emerald-950">Real educational diagrams and reference images</h3><p className="mt-1 text-xs leading-relaxed text-slate-600">Free-to-reuse reference material. Open each source for the original file and full attribution details.</p></div>
    <div className="grid gap-3 sm:grid-cols-2">
      {diagrams.map((diagram) => {
        const fileUrl = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(diagram.file)}`;
        const sourceUrl = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(diagram.file)}`;
        return <article key={diagram.file} className="overflow-hidden rounded-xl border border-emerald-100 bg-white">
          <a href={fileUrl} target="_blank" rel="noreferrer" className="block bg-white p-2">
            <img src={fileUrl} alt={diagram.title} loading="lazy" referrerPolicy="no-referrer" className="mx-auto max-h-64 w-full object-contain" />
          </a>
          <div className="p-3"><h4 className="text-sm font-black text-slate-900">{diagram.title}</h4><p className="mt-1 text-xs leading-relaxed text-slate-600">{diagram.description}</p>
            <p className="mt-2 text-[10px] text-slate-500">Source: {diagram.source}</p>
            <p className="text-[10px] text-slate-500">Licence: <a href={diagram.licenseUrl} target="_blank" rel="noreferrer" className="font-semibold text-emerald-800 underline">{diagram.license}</a></p>
            <a href={sourceUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block text-[11px] font-bold text-emerald-800 underline">View original and attribution ↗</a>
          </div>
        </article>;
      })}
    </div>
  </section>;
}
export const LAB_RULES = [
  "Enter only when a teacher or authorised supervisor is present; follow the local laboratory rules.",
  "Wear the required protective clothing, closed shoes and eye protection. Tie back long hair and secure loose clothing.",
  "Never eat, drink, taste chemicals or pipette by mouth. Never smell a substance directly.",
  "Read labels twice, use only the quantities instructed, and keep reagent containers labelled and closed.",
  "Do not touch, mix, heat, plug in or dismantle equipment until instructed. Never use damaged glassware or electrical leads.",
  "Keep benches, walkways and emergency exits clear. Keep bags away from work areas.",
  "Report spills, breakages, injuries, unusual smells and equipment faults immediately. Do not clean hazardous spills yourself.",
  "Know the location of the first-aid kit, eyewash, safety shower, fire blanket and fire extinguisher; follow the teacher's emergency instructions.",
  "Dispose of chemicals, biological samples, sharps and broken glass only as instructed. Do not pour unknown substances into sinks.",
  "Wash hands after practical work, clean the work area and return equipment safely."
];
export const SUBJECT_SAFETY: Record<string, string[]> = {
  Biology: ["Treat all biological samples as potentially contaminated; use gloves where instructed.", "Do not culture unknown microbes or open culture plates; only use teacher-prepared, sealed materials.", "Handle scalpels, slides and stains under direct supervision."],
  Chemistry: ["Use goggles and the smallest instructed quantities; never mix chemicals unless the method specifically directs it.", "Add acid to water only when instructed by the teacher; never add water to concentrated acid.", "Use a water bath or approved heating method as directed; keep flammables away from flames."],
  Physics: ["Use low-voltage cells for circuit work; never connect classroom circuits to mains electricity.", "Switch off power before changing a circuit and report hot components or damaged wires.", "Secure falling masses and moving apparatus; keep feet clear."],
  "Agricultural Science": ["Use tools with the teacher's demonstration; carry sharp tools pointed down and store them safely.", "Wear gloves and wash after handling soil, manure, pesticides or animal materials.", "Never apply pesticides or operate machinery as a learner without qualified supervision."],
  Geography: ["Use fieldwork permission, stay with the group and follow road and water-edge safety instructions.", "Do not enter rivers, quarries, steep slopes or restricted sites to collect data.", "Protect privacy when taking photographs or asking survey questions."],
  "Computer Studies": ["Keep liquids away from computers; use dry hands and tidy cables.", "Switch off and unplug equipment before connecting or disconnecting internal components.", "Do not open power supplies or attempt repairs involving mains electricity."],
  "Art and Design": ["Cut away from the body on a stable cutting mat; store blades safely.", "Use paints, solvents and adhesives in ventilated spaces and follow product labels.", "Do not spray, sand or heat materials without teacher approval and suitable protection."],
  "Musical Arts Education": ["Check cables and stands for damage; keep walkways clear.", "Use safe listening levels and take breaks from amplified sound.", "Lift drums, keyboards and sound equipment with correct posture and help."],
  "Design and Technology": ["Use workshop machines, saws, drills and soldering tools only after instruction and with direct supervision.", "Wear eye protection and secure workpieces; keep hands away from cutting edges.", "Switch off and wait for moving parts to stop before adjustments."],
  "Fashion and Fabrics": ["Keep pins and needles in a container; do not leave them on seats or floors.", "Use scissors pointed down and unplug irons before filling, moving or storing them.", "Keep fingers clear of sewing-machine needles and switch off before threading."],
  "Food and Nutrition": ["Wash hands, sanitise surfaces and separate raw and ready-to-eat foods.", "Use separate boards and utensils to prevent cross-contamination and check food allergies.", "Turn pan handles inward; use dry oven gloves and never leave heat unattended."],
  "Hospitality Management": ["Follow food hygiene, allergen and temperature-control procedures.", "Carry hot liquids and plates carefully and announce when moving behind others.", "Keep service routes dry and clear; report broken glass immediately."],
  "Travel and Tourism": ["Use approved routes and current site guidance; respect local communities and protected areas.", "Obtain consent before photographing people and protect personal information.", "Do not approach wildlife or enter restricted attractions."],
  "Home Management": ["Use electrical appliances with dry hands and keep cords away from hot surfaces.", "Store cleaning products in labelled containers; never mix bleach with acids or ammonia.", "Use safe lifting and knife handling practices; ventilate when using cleaning products."],
  "Physical Education": ["Check the playing surface and equipment; warm up and cool down appropriately.", "Use suitable footwear, hydration and safe spacing; follow the teacher's activity limits.", "Stop if pain, dizziness or unusual breathlessness occurs and tell the teacher."]
};
export const SUBJECT_APPARATUS: Record<string, Apparatus[]> = {
  Biology: [
    { name: "Compound light microscope", kind: "microscope", purpose: "Magnifies thin specimens so cells and tissues can be observed.", parts: [{label:"Eyepiece",function:"Lens you look through; commonly provides 10× magnification."},{label:"Objective lenses",function:"Provide different magnifications; rotate gently to select one."},{label:"Stage and clips",function:"Support and hold the slide in position."},{label:"Coarse/fine focus knobs",function:"Move the focus to sharpen the image; use fine focus at high power."}], handling:"Carry with two hands, begin on low power, and never force the focus knobs." },
    { name: "Prepared microscope slide and coverslip", kind: "glassware", purpose: "Holds a thin specimen flat for safe viewing under a microscope.", parts: [{label:"Slide",function:"Flat glass support for the specimen."},{label:"Specimen",function:"Thin material being examined."},{label:"Coverslip",function:"Flattens and protects the specimen and objective lens."}], handling:"Handle glass by the edges; lower the coverslip gently to reduce air bubbles." }
  ],
  Chemistry: [
    { name: "Beaker", kind: "glassware", purpose: "Holds, mixes and heats liquids when the glassware is rated for heating.", parts: [{label:"Rim/spout",function:"Allows controlled pouring."},{label:"Graduation marks",function:"Give approximate volume estimates, not high-precision measurements."},{label:"Body",function:"Contains the liquid or mixture."}], handling:"Check for cracks and use tongs or heat protection when hot." },
    { name: "Measuring cylinder", kind: "measuring", purpose: "Measures liquid volume more accurately than a beaker.", parts: [{label:"Graduated scale",function:"Shows volume in mL."},{label:"Meniscus",function:"Curved liquid surface; read at eye level at the bottom for most aqueous liquids."},{label:"Base",function:"Keeps the cylinder upright on a level bench."}], handling:"Place on a level surface and read at eye level; never use it for heating." }
  ],
  Physics: [
    { name: "Ammeter", kind: "measuring", purpose: "Measures electric current in amperes (A).", parts: [{label:"Positive terminal",function:"Connects to the higher-potential side according to meter polarity."},{label:"Scale/display",function:"Shows the current reading."},{label:"Range selector",function:"Selects a suitable current range; begin with the highest range if unsure."}], handling:"Connect in series, observe polarity and never connect directly across a cell." },
    { name: "Metre rule", kind: "measuring", purpose: "Measures length and distance in millimetres or centimetres.", parts: [{label:"Zero mark",function:"Starting reference for measurement."},{label:"Graduated scale",function:"Divisions indicate mm and cm."},{label:"Straight edge",function:"Aligns with the object being measured."}], handling:"Align zero with the object; avoid parallax by viewing vertically above the mark." }
  ],
  "Agricultural Science": [
    { name: "Hand trowel", kind: "tool", purpose: "Loosens soil, makes small planting holes and transfers seedlings.", parts: [{label:"Blade",function:"Enters and moves soil."},{label:"Neck",function:"Joins blade to handle."},{label:"Handle",function:"Provides a secure grip."}], handling:"Carry with the blade down, work away from others and clean after use." },
    { name: "Watering can", kind: "field", purpose: "Applies water gently to seedlings and nursery beds.", parts: [{label:"Reservoir",function:"Stores water."},{label:"Handle",function:"Allows safe lifting and control."},{label:"Rose/nozzle",function:"Distributes water as a gentle spray."}], handling:"Do not overfill; lift with both hands if heavy and avoid slippery walkways." }
  ],
  Geography: [
    { name: "Compass", kind: "measuring", purpose: "Shows direction and helps orient a map or field traverse.", parts: [{label:"Magnetic needle",function:"Aligns approximately north–south."},{label:"Direction ring",function:"Allows a bearing to be set."},{label:"Direction-of-travel arrow",function:"Points along the intended direction of movement."}], handling:"Keep away from magnets, metal objects and phones when taking a bearing." },
    { name: "Rain gauge", kind: "measuring", purpose: "Collects rainfall for measurement over a stated period.", parts: [{label:"Funnel",function:"Directs rain into the collecting container."},{label:"Collector",function:"Stores the collected water."},{label:"Measuring cylinder",function:"Measures the collected rainfall in mm."}], handling:"Place upright in an open area and read at the same time each day."}
  ],
  "Computer Studies": [
    { name: "Desktop computer system", kind: "computer", purpose: "Accepts, processes, stores and outputs digital information.", parts: [{label:"Monitor",function:"Displays visual output."},{label:"System unit",function:"Contains processor, memory and storage."},{label:"Keyboard",function:"Enters text and commands."},{label:"Mouse",function:"Controls the pointer and selects items."}], handling:"Keep liquids away, ventilate the system unit and shut down correctly." },
    { name: "Motherboard (model)", kind: "computer", purpose: "Main circuit board connecting computer components.", parts: [{label:"CPU socket",function:"Holds the processor."},{label:"RAM slots",function:"Hold temporary working memory."},{label:"Expansion slots",function:"Accept compatible add-on cards."},{label:"Power connectors",function:"Supply regulated power from the power supply."}], handling:"Study a teacher-provided model only; never open a power supply or handle components while powered."}
  ],
  "Art and Design": [
    { name: "Drawing pencil", kind: "tool", purpose: "Creates lines, shading and tonal values.", parts: [{label:"Graphite core",function:"Makes the mark; hardness grades vary from H to B."},{label:"Wood casing",function:"Protects and supports the core."},{label:"Point",function:"Controls line thickness and detail."}], handling:"Sharpen away from the body and store points safely." },
    { name: "Paintbrush", kind: "tool", purpose: "Applies paint and controls line, texture and coverage.", parts: [{label:"Bristles",function:"Hold and release paint."},{label:"Ferrule",function:"Secures bristles to the handle."},{label:"Handle",function:"Provides grip and control."}], handling:"Use the correct brush for the medium and clean it as instructed."}
  ],
  "Musical Arts Education": [
    { name: "Keyboard", kind: "music", purpose: "Produces pitched sounds when keys are pressed.", parts: [{label:"White and black keys",function:"Play notes in repeating pitch patterns."},{label:"Display/control panel",function:"Selects sounds, volume and settings."},{label:"Audio output",function:"Sends sound to speakers or headphones."}], handling:"Set a safe volume, keep liquids away and coil cables safely." },
    { name: "Drum", kind: "music", purpose: "Produces rhythm through vibration of a stretched membrane.", parts: [{label:"Drumhead",function:"Vibrates when struck."},{label:"Shell",function:"Supports the drumhead and shapes resonance."},{label:"Rim/hoop",function:"Holds and tensions the drumhead."}], handling:"Use appropriate beaters and avoid excessive force or unsafe sound levels."}
  ],
  "Design and Technology": [
    { name: "Try square", kind: "measuring", purpose: "Checks and marks right angles on workpieces.", parts: [{label:"Stock",function:"Rests against the workpiece edge."},{label:"Blade",function:"Provides the 90-degree reference line."},{label:"Inside/outside edges",function:"Check internal or external corners."}], handling:"Keep the stock firmly against a clean reference edge." },
    { name: "Junior hacksaw", kind: "tool", purpose: "Cuts suitable small sections of material under workshop supervision.", parts: [{label:"Frame",function:"Supports and tensions the blade."},{label:"Blade teeth",function:"Remove material during the cutting stroke."},{label:"Handle",function:"Provides grip and control."}], handling:"Clamp work securely; cut away from the body and use eye protection."}
  ],
  "Fashion and Fabrics": [
    { name: "Sewing machine", kind: "tool", purpose: "Joins fabric using a controlled stitch.", parts: [{label:"Needle",function:"Carries the upper thread through the fabric."},{label:"Presser foot",function:"Holds fabric against the feed dogs."},{label:"Stitch control",function:"Sets stitch length/type on the machine."},{label:"Foot pedal",function:"Controls sewing speed."}], handling:"Keep fingers away from the needle; switch off before threading or changing the needle." },
    { name: "Tape measure", kind: "measuring", purpose: "Measures body dimensions and fabric lengths.", parts: [{label:"Scale",function:"Shows centimetres and millimetres."},{label:"Zero end",function:"Starting point for measurement."},{label:"Flexible tape",function:"Follows body curves without stretching."}], handling:"Keep tape flat and snug, not tight; record units consistently."}
  ],
  "Food and Nutrition": [
    { name: "Kitchen weighing scale", kind: "balance", purpose: "Measures ingredient mass for accurate recipes.", parts: [{label:"Platform",function:"Supports the ingredient or container."},{label:"Display",function:"Shows mass in g or kg."},{label:"Tare/zero control",function:"Resets the reading after placing an empty bowl."}], handling:"Place on a level surface and keep the electrical parts dry." },
    { name: "Chef's knife", kind: "tool", purpose: "Cuts and prepares ingredients using controlled techniques.", parts: [{label:"Blade",function:"Cuts food; keep sharp and clean."},{label:"Heel",function:"Strong rear section near the handle."},{label:"Handle",function:"Provides a secure grip."}], handling:"Use a stable chopping board, claw grip and teacher-demonstrated technique."}
  ],
  "Hospitality Management": [
    { name: "Food thermometer", kind: "measuring", purpose: "Checks food temperature for safe preparation and holding.", parts: [{label:"Probe",function:"Enters the food to measure its internal temperature."},{label:"Display",function:"Shows the measured temperature."},{label:"Power/button",function:"Turns the device on and selects settings."}], handling:"Clean and sanitise the probe between foods; follow current food-safety guidance." },
    { name: "Service tray", kind: "food", purpose: "Carries food and drinks safely during service.", parts: [{label:"Tray surface",function:"Supports plates and glasses."},{label:"Raised rim",function:"Helps prevent items sliding off."},{label:"Grip area",function:"Allows balanced carrying."}], handling:"Balance the load, keep heavier items near the centre and use safe routes."}
  ],
  "Travel and Tourism": [
    { name: "Tourist map", kind: "field", purpose: "Helps visitors locate attractions, routes and services.", parts: [{label:"Legend/key",function:"Explains symbols."},{label:"Scale",function:"Relates map distance to ground distance."},{label:"North arrow",function:"Shows map orientation."}], handling:"Check map date and verify access, opening and safety information before travel." },
    { name: "Binoculars", kind: "field", purpose: "Magnifies distant features for observation.", parts: [{label:"Objective lenses",function:"Collect light from the distant scene."},{label:"Eyepieces",function:"Magnify the image for the viewer."},{label:"Focus wheel",function:"Sharpens the image."}], handling:"Never use binoculars to look at the sun; keep a safe distance from wildlife."}
  ],
  "Home Management": [
    { name: "Electric iron", kind: "heat", purpose: "Uses controlled heat to remove creases from fabric.", parts: [{label:"Soleplate",function:"Transfers heat to the fabric."},{label:"Temperature control",function:"Sets heat appropriate to fabric type."},{label:"Handle",function:"Allows safe control while ironing."}], handling:"Use on a stable ironing board, keep cord clear and unplug before leaving." },
    { name: "Measuring jug", kind: "measuring", purpose: "Measures liquid ingredients by volume.", parts: [{label:"Graduations",function:"Show volume markings."},{label:"Spout",function:"Allows controlled pouring."},{label:"Handle",function:"Provides a secure grip."}], handling:"Place on a level surface and read the liquid level at eye height."}
  ],
  "Physical Education": [
    { name: "Stopwatch", kind: "measuring", purpose: "Measures elapsed time during fitness and skill activities.", parts: [{label:"Start/stop button",function:"Starts and pauses timing."},{label:"Reset button",function:"Returns the display to zero."},{label:"Display",function:"Shows elapsed time."}], handling:"Check the timer before use and keep it secure during activity." },
    { name: "Measuring tape (field events)", kind: "measuring", purpose: "Measures distance in jumps and throws.", parts: [{label:"Tape scale",function:"Shows distance units."},{label:"Zero end",function:"Reference point at the take-off or mark."},{label:"Lock/reel",function:"Secures and stores the tape."}], handling:"Keep the tape straight, avoid trip hazards and never stand in a throwing sector."}
  ]
};


/* Additional subject-specific apparatus: these are schematic study illustrations. */
const EXTRA_APPARATUS: Record<string, Apparatus> = {
  Biology: { name: "Hand lens", kind: "measuring", purpose: "Magnifies small external features of leaves, insects and other specimens.", parts: [{label:"Lens",function:"Magnifies the specimen."},{label:"Frame",function:"Holds and protects the lens."},{label:"Handle",function:"Provides a steady grip."}], handling:"Do not use it to look at the sun; handle living specimens gently." },
  Chemistry: { name: "Filter funnel and filter paper", kind: "funnel", purpose: "Separates an insoluble solid from a liquid during filtration.", parts: [{label:"Funnel",function:"Supports the filter paper and directs the liquid."},{label:"Filter paper",function:"Traps the insoluble residue."},{label:"Stem",function:"Guides filtrate into the receiving container."}], handling:"Fold the paper correctly, wet it to seat it, and pour slowly down a glass rod if instructed." },
  Physics: { name: "Simple electric circuit", kind: "circuit", purpose: "Demonstrates a complete path through which current can flow.", parts: [{label:"Cell",function:"Supplies electrical energy."},{label:"Switch",function:"Opens or closes the circuit."},{label:"Bulb",function:"Converts electrical energy into light and heat."}], handling:"Use low-voltage cells only; disconnect after the activity and avoid short circuits." },
  "Agricultural Science": { name: "Seed germination tray", kind: "seed", purpose: "Holds seeds under controlled conditions while germination is observed.", parts: [{label:"Tray",function:"Holds the growing medium or containers."},{label:"Growing medium",function:"Supports seeds and retains suitable moisture."},{label:"Drainage holes",function:"Allow excess water to escape."}], handling:"Keep samples labelled, moist but not waterlogged, and discard mouldy material safely." },
  Geography: { name: "Weather station instruments", kind: "weather", purpose: "Collects weather observations such as rainfall, temperature and wind direction.", parts: [{label:"Thermometer",function:"Measures air temperature in a shaded, ventilated position."},{label:"Rain gauge",function:"Collects rainfall for measurement."},{label:"Wind vane",function:"Shows wind direction."}], handling:"Read instruments at consistent times from a safe, open location." },
  "Computer Studies": { name: "Computer input and output devices", kind: "keyboard", purpose: "Shows how users enter data and receive information from a computer.", parts: [{label:"Keyboard",function:"Enters text, numbers and commands."},{label:"Mouse",function:"Controls the pointer and selects items."},{label:"Monitor",function:"Displays visual output."}], handling:"Keep hands dry, avoid pulling cables and shut down equipment correctly." },
  "Art and Design": { name: "Artist's colour palette", kind: "palette", purpose: "Holds and mixes colours before they are applied to an artwork.", parts: [{label:"Mixing wells",function:"Hold separate colours or mixtures."},{label:"Mixing area",function:"Allows colours to be blended."},{label:"Grip",function:"Helps the artist hold the palette securely."}], handling:"Use only approved materials, avoid skin or eye contact with paint, and clean after use." },
  "Musical Arts Education": { name: "Keyboard instrument", kind: "keyboard", purpose: "Produces musical pitches and supports melody and harmony practice.", parts: [{label:"Keys",function:"Produce different pitches when pressed."},{label:"Control panel",function:"Selects tone, rhythm and volume settings."},{label:"Power input",function:"Connects to an approved power source or adapter."}], handling:"Keep liquids away, use safe listening volume and check cables before use." },
  "Design and Technology": { name: "Workshop hand drill", kind: "tool", purpose: "Makes holes in suitable materials when used with the correct bit.", parts: [{label:"Chuck",function:"Holds the drill bit."},{label:"Handle",function:"Provides grip and control."},{label:"Crank/drive",function:"Turns the bit to make a hole."}], handling:"Use only after instruction, clamp the workpiece and keep hands clear of the bit." },
  "Fashion and Fabrics": { name: "Sewing kit", kind: "sewing", purpose: "Supports hand stitching, repairs and fabric construction.", parts: [{label:"Needle",function:"Carries thread through fabric."},{label:"Thread",function:"Joins fabric layers with stitches."},{label:"Thimble",function:"Protects the finger when pushing a needle."}], handling:"Store needles and pins in a secure container and never leave them on seats or floors." },
  "Food and Nutrition": { name: "Kitchen oven", kind: "heat", purpose: "Cooks food using controlled dry heat.", parts: [{label:"Oven cavity",function:"Holds food during cooking."},{label:"Temperature control",function:"Sets the cooking temperature."},{label:"Door and handle",function:"Enclose the heat and allow safe access."}], handling:"Use dry oven gloves, open the door carefully and work under teacher supervision." },
  "Hospitality Management": { name: "Digital food thermometer", kind: "thermometer", purpose: "Checks the internal temperature of food as part of safe food handling.", parts: [{label:"Probe",function:"Measures temperature inside the food."},{label:"Display",function:"Shows the temperature reading."},{label:"Power/control",function:"Turns the instrument on and selects settings."}], handling:"Clean and sanitise the probe between uses; follow the current food-safety instructions." },
  "Travel and Tourism": { name: "Tourist information map", kind: "map", purpose: "Helps visitors identify attractions, routes and visitor services.", parts: [{label:"Legend",function:"Explains map symbols."},{label:"Scale",function:"Relates map distance to ground distance."},{label:"North arrow",function:"Shows map orientation."}], handling:"Check the map date and confirm route access and safety information before travel." },
  "Home Management": { name: "Household sieve", kind: "sieve", purpose: "Separates particles by size in food preparation or household tasks.", parts: [{label:"Mesh",function:"Allows smaller particles to pass through."},{label:"Rim",function:"Supports and tensions the mesh."},{label:"Handle",function:"Provides a secure grip."}], handling:"Use clean equipment, keep it stable and wash and dry it after use." },
  "Physical Education": { name: "Training ball", kind: "ball", purpose: "Used to practise coordination, control, passing and movement skills.", parts: [{label:"Outer surface",function:"Provides grip and protects the inner structure."},{label:"Panels",function:"Form the ball's outer covering."},{label:"Valve",function:"Allows inflation to the recommended pressure."}], handling:"Check the ball and playing surface, use suitable footwear and maintain safe spacing." }
};
Object.entries(EXTRA_APPARATUS).forEach(([subject, item]) => {
  if (SUBJECT_APPARATUS[subject]) SUBJECT_APPARATUS[subject].push(item);
});

function ApparatusSketch({ kind }: { kind: Apparatus["kind"] }) {
  const common = "stroke=\"#075333\" strokeWidth=\"3\" strokeLinecap=\"round\" strokeLinejoin=\"round\"";
  return <svg viewBox="0 0 240 140" role="img" aria-label={kind + " apparatus illustration"} className="h-32 w-full">
    <rect x="2" y="2" width="236" height="136" rx="14" fill="#F0FBF5" />
    {kind === "microscope" && <g fill="none" stroke="#087B55" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"><path d="M86 24l24-12 17 30-24 12zM117 54l20 30M90 68q-16 37 20 43h60M72 116h112M145 84h36M153 84v18M96 74l-16 20" /><path d="M117 98h32" stroke="#35D17A"/></g>}
    {kind === "glassware" && <g fill="#B8EDCF" stroke="#087B55" strokeWidth="3"><path d="M78 20h36v10l-5 0v76q0 10-10 10H93q-10 0-10-10V30h-5z"/><path d="M84 75h30v30q0 8-9 8H93q-9 0-9-8z" fill="#45C98F"/><path d="M145 22h42v8h-42zM151 30v75q0 10 15 10t15-10V30" fill="none"/></g>}
    {kind === "measuring" && <g fill="none" stroke="#087B55" strokeWidth="4"><path d="M42 24h150v92H42z"/><path d="M55 38v20m15-20v10m15-10v20m15-20v10m15-10v20m15-20v10m15-10v20m15-20v10m15-10v20" /><path d="M42 116h150" strokeWidth="6"/></g>}
    {kind === "balance" && <g fill="none" stroke="#087B55" strokeWidth="4" strokeLinejoin="round"><path d="M120 24v82M75 48h90M120 106H78m42 0h42"/><path d="M75 48L52 88h46zM165 48l-23 40h46z" fill="#B8EDCF"/><path d="M92 26h56v12H92z" fill="#45C98F"/></g>}
    {kind === "computer" && <g fill="none" stroke="#087B55" strokeWidth="4" strokeLinejoin="round"><rect x="35" y="18" width="116" height="78" rx="7" fill="#B8EDCF"/><path d="M92 96v17m-27 0h54M166 40h40v73h-40z" fill="#D9FBE8"/><circle cx="186" cy="101" r="3" fill="#087B55"/></g>}
    {kind === "tool" && <g fill="none" stroke="#087B55" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"><path d="M55 105L143 28" /><path d="M135 25l44-5-17 41z" fill="#B8EDCF" strokeWidth="4"/><path d="M44 110l20 18" stroke="#35D17A"/></g>}
    {kind === "food" && <g fill="#B8EDCF" stroke="#087B55" strokeWidth="4"><path d="M45 48h150l-14 62H59z"/><path d="M65 39q0-12 12-12h86q12 0 12 12" fill="none"/><path d="M82 70h76" strokeWidth="3"/></g>}
    {kind === "heat" && <g fill="none" stroke="#087B55" strokeWidth="5" strokeLinecap="round"><path d="M55 104h130l-10 14H65z" fill="#B8EDCF"/><path d="M82 95q-12-18 0-34t0-27M120 95q-12-18 0-34t0-27M158 95q-12-18 0-34t0-27"/></g>}
    {kind === "field" && <g fill="none" stroke="#087B55" strokeWidth="4" strokeLinejoin="round"><path d="M45 34l75-18 75 18v78l-75 18-75-18z" fill="#B8EDCF"/><path d="M45 34l75 19 75-19M120 53v77M80 25l80 93M160 25L80 118"/></g>}
    {kind === "funnel" && <g fill="none" stroke="#087B55" strokeWidth="4" strokeLinejoin="round"><path d="M55 24h130l-48 54v38H103V78z" fill="#B8EDCF"/><path d="M75 42h90M103 78h34" /></g>}
    {kind === "circuit" && <g fill="none" stroke="#087B55" strokeWidth="4" strokeLinecap="round"><path d="M48 70h35m74 0h35M48 70v-30h35m74 0h35v30M48 70v35h55m34 0h58V70" /><rect x="83" y="26" width="74" height="28" rx="5" fill="#B8EDCF"/><path d="M111 26v-8m18 8V14M103 105l8-10 8 10 8-10 8 10" /></g>}
    {kind === "seed" && <g fill="none" stroke="#087B55" strokeWidth="4"><path d="M42 75h156v42H42z" fill="#B8EDCF"/><path d="M58 75q5-30 15 0m18 0q5-38 15 0m18 0q5-26 15 0m18 0q5-34 15 0m18 0q5-22 15 0" /><path d="M65 90h110" strokeDasharray="4 4"/></g>}
    {kind === "weather" && <g fill="none" stroke="#087B55" strokeWidth="4" strokeLinejoin="round"><path d="M48 112V52h30v60M63 52V24M63 24l-9 12h18z" fill="#B8EDCF"/><path d="M118 110V40m-18 70h36M118 40q20-18 32 0" /><path d="M171 30v82m-18-52h36l-18-20z" fill="#B8EDCF"/></g>}
    {kind === "keyboard" && <g fill="#B8EDCF" stroke="#087B55" strokeWidth="3"><rect x="30" y="25" width="180" height="90" rx="9"/>{Array.from({length:10},(_,i)=><rect key={i} x={39+i*17} y="55" width="16" height="48" fill="white"/>)}{[0,1,3,4,5,7,8].map(i=><rect key={i} x={50+i*17} y="55" width="10" height="28" fill="#075333" stroke="none"/>)}</g>}
    {kind === "palette" && <g fill="#B8EDCF" stroke="#087B55" strokeWidth="4"><path d="M120 18C65 18 34 53 34 87s29 43 56 35c12-4 9-18 2-24-9-10-2-21 13-21h29c29 0 43-17 35-35-8-16-26-24-49-24z"/><circle cx="75" cy="62" r="8" fill="#35D17A"/><circle cx="105" cy="43" r="8" fill="#45C98F"/><circle cx="145" cy="48" r="8" fill="#0D9F5B"/></g>}
    {kind === "sewing" && <g fill="none" stroke="#087B55" strokeWidth="4" strokeLinejoin="round"><path d="M52 35h128v66H52z" fill="#B8EDCF"/><path d="M74 35v-15h84v15M90 35v42h52V35M116 77v27m-12 0h24" /><path d="M65 115h110" strokeWidth="6"/></g>}
    {kind === "thermometer" && <g fill="none" stroke="#087B55" strokeWidth="5" strokeLinecap="round"><path d="M105 25a15 15 0 0 1 30 0v62a25 25 0 1 1-30 0z" fill="#B8EDCF"/><path d="M120 45v58" stroke="#35D17A" strokeWidth="9"/><circle cx="120" cy="105" r="12" fill="#35D17A"/></g>}
    {kind === "map" && <g fill="#B8EDCF" stroke="#087B55" strokeWidth="4" strokeLinejoin="round"><path d="M35 35l55-15 60 15 55-15v90l-55 15-60-15-55 15z"/><path d="M90 20v90m60-75v90" fill="none"/><path d="M118 45l12 24-12 24-12-24z" fill="#35D17A"/></g>}
    {kind === "sieve" && <g fill="none" stroke="#087B55" strokeWidth="4"><path d="M55 45h130l-18 65H73z" fill="#B8EDCF"/><path d="M76 59h88M72 76h92M82 94h76M95 48v53m25-53v53m25-53v53"/></g>}
    {kind === "ball" && <g fill="#B8EDCF" stroke="#087B55" strokeWidth="4"><circle cx="120" cy="70" r="48"/><path d="M120 22l-20 27 12 25 28 0 12-25zM72 55l28-6m40 25 28-19M92 112l20-38m28 38-16-38" fill="none"/></g>}
    {kind === "music" && <g fill="none" stroke="#087B55" strokeWidth="4"><rect x="35" y="35" width="170" height="72" rx="8" fill="#B8EDCF"/><path d="M55 35v45h22V35m22 0v45h22V35m22 0v45h22V35m22 0v45h22V35" fill="#fff"/><path d="M69 35v28m44-28v28m44-28v28" strokeWidth="8"/></g>}
    {kind === "sport" && <g fill="#B8EDCF" stroke="#087B55" strokeWidth="4"><circle cx="120" cy="70" r="48"/><path d="M80 40q40 35 80 0M80 100q40-35 80 0M120 22v96" fill="none"/></g>}
    <g fontSize="10" fontWeight="800" textAnchor="middle"><path d="M29 24L65 40M211 24L176 43M211 116L176 100M29 116L65 98" stroke="#0D9F5B" strokeWidth="1.5" strokeDasharray="3 2"/>{[[29,24,"1"],[211,24,"2"],[211,116,"3"],[29,116,"4"]].map(([x,y,n])=><g key={n}><circle cx={x} cy={y} r="10" fill="#075333" stroke="white" strokeWidth="1.5"/><text x={x} y={Number(y)+3.5} fill="white">{n}</text></g>)}</g>
  </svg>;
}
export function PracticalReference({ subject }: { subject: string }) {
  const [selectedParts, setSelectedParts] = useState<Record<string, number>>({});
  const apparatus = SUBJECT_APPARATUS[subject] ?? [];
  const safety = SUBJECT_SAFETY[subject] ?? [];
  return <div className="space-y-4">
    <ReferenceDiagramGallery subject={subject} />
    <section className="rounded-2xl border border-rose-200 bg-rose-50 p-4">
      <h3 className="text-base font-black text-rose-950">Laboratory and practical room rules</h3>
      <p className="mt-1 text-xs text-rose-900">Read these rules before entering a lab, kitchen, workshop, computer room or field activity.</p>
      <ol className="mt-3 grid gap-2 sm:grid-cols-2">{LAB_RULES.map((rule,i)=><li key={rule} className="rounded-xl bg-white p-2.5 text-xs text-slate-700"><b className="mr-2 text-rose-700">{i+1}.</b>{rule}</li>)}</ol>
      {safety.length>0 && <div className="mt-3 rounded-xl border border-rose-200 bg-white p-3"><h4 className="text-xs font-black text-rose-900">{subject}: extra safety rules</h4><ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-700">{safety.map(rule=><li key={rule}>{rule}</li>)}</ul></div>}
    </section>
    <section className="space-y-3">
      <div><h3 className="text-base font-black text-slate-900">Apparatus and equipment guide</h3><p className="mt-1 text-xs text-slate-500">Study the illustration, then match each numbered label to its part and function.</p></div>
      {apparatus.map((item)=><article key={item.name} className="overflow-hidden rounded-2xl border border-emerald-200 bg-white">
        <div className="grid gap-3 p-3 sm:grid-cols-[220px_1fr]"><div className="rounded-xl bg-emerald-50 p-2"><ApparatusSketch kind={item.kind}/><p className="text-center text-xs font-black text-emerald-900">{item.name}</p><p className="mt-1 text-center text-[10px] text-slate-500">Numbered callouts match the parts list · not to scale</p></div>
          <div><p className="text-xs font-bold text-emerald-800">What it is used for</p><p className="mt-1 text-xs leading-relaxed text-slate-700">{item.purpose}</p><h4 className="mt-3 text-xs font-black text-slate-900">Labelled parts and functions</h4><ol className="mt-2 grid gap-2 sm:grid-cols-2">{item.parts.map((part,i)=><li key={part.label}><button type="button" onClick={() => setSelectedParts((all) => ({ ...all, [item.name]: i }))} aria-pressed={(selectedParts[item.name] ?? 0) === i} className={"w-full rounded-lg p-2 text-left text-xs " + ((selectedParts[item.name] ?? 0) === i ? "bg-emerald-100 ring-1 ring-emerald-500" : "bg-slate-50")}><span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-700 text-[10px] font-black text-white">{i+1}</span><b>{part.label}</b><p className="mt-1 pl-7 text-slate-600">{part.function}</p></button></li>)}</ol><p className="mt-3 rounded-lg bg-amber-50 p-2 text-xs text-amber-900"><b>How to handle:</b> {item.handling}</p></div>
        </div>
      </article>)}
      {apparatus.length===0 && <p className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600">The equipment guide for this subject is being prepared. Follow the teacher's equipment demonstration and local safety instructions.</p>}
    </section>
  </div>;
}
