// Ready-made diagrams that Kasukulu shows inside lessons when the lesson talks about them.
// Biology and science diagrams are drawn by hand as SVG; maths diagrams are drawn by code.
// Add a new diagram by adding a component and one entry to DIAGRAMS below.
import type { ReactElement } from "react";
import {
  AnimalCell, CircuitDiagram, DigestiveSystem, EyeDiagram, FlowerDiagram, FoodChain,
  HeartDiagram, PlantCell, RespiratorySystem, WaterCycle,
} from "../components/BiologyDiagrams";
import {
  AtomDiagram, FiltrationDiagram, KidneyDiagram, LightRays, MotionGraphs, PeriodicTable,
  PhotosynthesisDiagram, SkeletonDiagram, SoilProfile,
} from "../components/ScienceDiagrams";
import {
  BearingsDiagram, DemandSupply, SolidShapes, StatisticsCharts, TriangleTypes, TrigGraphs, VennDiagram,
} from "../components/MoreMathDiagrams";
import { CarbonCycle, MosquitoCycle, ReflexArc, SeedGermination } from "../components/LifeDiagrams";
import {
  BondingDiagram, ElectrolysisCell, HeatTransfer, LeversDiagram, MagnetField, ReliefRainfall, WaveDiagram,
} from "../components/PhysChemDiagrams";
import { LogicGates, NetworkTopologies, Quadrilaterals, TAccount, TransformationsDiagram } from "../components/TechMathDiagrams";
import {
  AnglesDiagram, CircleParts, LinearGraph, NumberLineInequality, PythagorasTriangle,
  QuadraticGraph, TrigTriangle,
} from "../components/MathDiagrams";

export interface LessonDiagram {
  id: string;
  title: string;
  caption: string;
  /** The lesson text must match this. */
  match: RegExp;
  /** The subject or topic title must match this (stops a biology diagram showing in a business lesson). */
  subject: RegExp;
  render: () => ReactElement;
}

const BIO = /biolog|science|health|human|body|agric/i;
const MATH = /math|geometry|algebra/i;

export const DIAGRAMS: LessonDiagram[] = [
  { id: "respiratory", title: "The respiratory system", caption: "Air travels down the trachea and bronchi into the lungs, where gas exchange happens in the alveoli.", match: /respiratory|gas(eous)? exchange|\blungs?\b|alveol|trachea|windpipe|bronch|breathing|diaphragm/i, subject: BIO, render: () => <RespiratorySystem /> },
  { id: "heart", title: "The human heart", caption: "The right side pumps blood to the lungs. The left side pumps oxygen-rich blood round the body.", match: /\bheart\b|circulat|atrium|atria|ventricle|vena cava|\baorta\b/i, subject: BIO, render: () => <HeartDiagram /> },
  { id: "animal-cell", title: "An animal cell", caption: "Animal cells have a membrane, cytoplasm, nucleus, mitochondria and ribosomes. They have no cell wall.", match: /animal cell|organelle|cell structure|mitochondri|cell membrane|ribosome|nucleus.{0,80}\bcell|\bcell.{0,80}nucleus/i, subject: BIO, render: () => <AnimalCell /> },
  { id: "plant-cell", title: "A plant cell", caption: "Plant cells also have a cell wall, chloroplasts and a large vacuole.", match: /plant cell|cell wall|chloroplast|vacuole|organelle|cell structure/i, subject: BIO, render: () => <PlantCell /> },
  { id: "digestive", title: "The digestive system", caption: "Food passes from the mouth through the oesophagus, stomach and intestines.", match: /digest|alimentary|oesophagus|esophagus|stomach|small intestine|large intestine/i, subject: BIO, render: () => <DigestiveSystem /> },
  { id: "flower", title: "Parts of a flower", caption: "The stamen is the male part. The carpel is the female part.", match: /\bflowers?\b|pollinat|stamen|carpel|anther|stigma|sepal|petal/i, subject: BIO, render: () => <FlowerDiagram /> },
  { id: "eye", title: "The human eye", caption: "Light enters through the cornea and pupil. The lens focuses it on the retina.", match: /\beye\b|retina|cornea|\biris\b|optic nerve/i, subject: BIO, render: () => <EyeDiagram /> },
  { id: "water-cycle", title: "The water cycle", caption: "Water evaporates, condenses into clouds, falls as rain and runs back to the sea.", match: /water cycle|rainfall|precipitation|\bclouds?\b/i, subject: /geograph|science|agric|environment|biolog/i, render: () => <WaterCycle /> },
  { id: "food-chain", title: "A food chain", caption: "Arrows show the direction in which energy moves.", match: /food chain|food web|\btrophic (level|pyramid)|primary consumer|secondary consumer|energy flow/i, subject: BIO, render: () => <FoodChain /> },
  { id: "circuit", title: "Series and parallel circuits", caption: "In a series circuit there is one path. In a parallel circuit the current splits.", match: /series circuit|parallel circuit|(series|parallel).{0,50}(circuit|bulb|resistor)|circuit.{0,60}(series|parallel)|electric circuit/i, subject: /physics|science|electr|ict/i, render: () => <CircuitDiagram /> },
  { id: "pythagoras", title: "Pythagoras' theorem", caption: "In a right-angled triangle, a² + b² = c², where c is the hypotenuse.", match: /pythagor|hypotenuse/i, subject: MATH, render: () => <PythagorasTriangle /> },
  { id: "trig", title: "Sine, cosine and tangent", caption: "Label the sides from the angle you are working with: opposite, adjacent and hypotenuse.", match: /trigonometr|\bsine\b|cosine|\btangent ratio|soh ?cah ?toa|opposite.{0,30}adjacent/i, subject: MATH, render: () => <TrigTriangle /> },
  { id: "linear-graph", title: "A straight-line graph", caption: "y = mx + c. The gradient m tells how steep the line is. c is where it crosses the y-axis.", match: /straight[- ]line|linear graphs?|gradient (and|of a (line|straight))|y ?= ?mx|y-intercept|coordinate geometry|coordinates and simple graphs/i, subject: MATH, render: () => <LinearGraph /> },
  { id: "quadratic-graph", title: "A quadratic graph", caption: "A quadratic graph is a parabola. It crosses the x-axis at its roots.", match: /quadratic.{0,60}(graph|curve)|parabola|turning point|line of symmetry/i, subject: MATH, render: () => <QuadraticGraph /> },
  { id: "angles", title: "Angles and parallel lines", caption: "Look for corresponding, alternate and co-interior angles.", match: /parallel lines|alternate angles|corresponding angles|co-interior|angles on a straight line|angles? (properties|rules)|transversal/i, subject: MATH, render: () => <AnglesDiagram /> },
  { id: "circle", title: "Parts of a circle", caption: "Know the centre, radius, diameter, chord, tangent, sector and circumference.", match: /circle.{0,120}(chord|radius|diameter|tangent|sector|circumference)|(chord|radius|diameter|sector|circumference).{0,120}circle|circle theorem/i, subject: MATH, render: () => <CircleParts /> },
  { id: "number-line", title: "Inequalities on a number line", caption: "A filled dot means the number is included. An open dot means it is not.", match: /inequalit|number line/i, subject: MATH, render: () => <NumberLineInequality /> },
  { id: "kidney", title: "The kidney and urinary system", caption: "Blood enters through the renal artery. The kidney removes urea and excess water as urine, which flows down the ureter to the bladder.", match: /kidney|urinary|urine|excretion|renal|nephron|bladder|ureter/i, subject: BIO, render: () => <KidneyDiagram /> },
  { id: "skeleton", title: "The human skeleton", caption: "The skeleton supports the body, protects organs and allows movement.", match: /skeleton|\bbones?\b|femur|humerus|skull|backbone|vertebra|\bribs?\b|pelvis/i, subject: BIO, render: () => <SkeletonDiagram /> },
  { id: "atom", title: "The structure of an atom", caption: "Protons and neutrons are in the nucleus. Electrons move in shells around it.", match: /atomic structure|structure of (the |an )?atom|\batoms?\b.{0,60}(proton|electron|neutron)|(proton|electron|neutron).{0,60}\batoms?\b|electron(ic)? (configuration|arrangement)|electron shell/i, subject: /chem|physic|science/i, render: () => <AtomDiagram /> },
  { id: "periodic", title: "The periodic table (first 20 elements)", caption: "Groups are columns and periods are rows. Elements in a group behave alike.", match: /periodic table|\bgroups? [0-9]|alkali metal|\bhalogens?\b|noble gas|transition metal|periodicity|periods? and groups/i, subject: /chem|science/i, render: () => <PeriodicTable /> },
  { id: "photosynthesis", title: "Photosynthesis", caption: "Plants use light, carbon dioxide and water to make glucose and release oxygen.", match: /photosynthesis|chlorophyll|stomata|\bleaf\b.{0,40}(light|carbon dioxide)/i, subject: BIO, render: () => <PhotosynthesisDiagram /> },
  { id: "light", title: "Reflection and refraction of light", caption: "In reflection, angle i = angle r. In refraction, light bends towards the normal when it enters a denser material.", match: /reflection|refraction|reflect(ed)? ray|incident ray|plane mirror|angle of incidence|\bnormal\b.{0,40}ray/i, subject: /physic|science/i, render: () => <LightRays /> },
  { id: "soil", title: "A soil profile", caption: "Topsoil is the most fertile layer. Below it are the subsoil, weathered rock and bedrock.", match: /soil profile|soil horizon|topsoil|subsoil|bedrock|layers of (the )?soil/i, subject: /agric|geograph|science|biolog/i, render: () => <SoilProfile /> },
  { id: "motion", title: "Distance–time and speed–time graphs", caption: "The gradient of a distance–time graph is speed. The gradient of a speed–time graph is acceleration.", match: /distance[- –]time|speed[- –]time|velocity[- –]time|travel graphs?|motion graphs?|kinematics|linear motion/i, subject: /physic|science|math/i, render: () => <MotionGraphs /> },
  { id: "filtration", title: "Filtration", caption: "Filtration separates an insoluble solid from a liquid. The solid stays in the paper as the residue.", match: /filtrat|filter paper|residue|filtrate|separat(ing|ion) (of )?(mixtures|techniques)/i, subject: /chem|science/i, render: () => <FiltrationDiagram /> },
  { id: "bearings", title: "Bearings", caption: "A bearing is an angle measured clockwise from North and written with three figures.", match: /bearing/i, subject: /math|geograph/i, render: () => <BearingsDiagram /> },
  { id: "triangle-types", title: "Types of triangles", caption: "Classify triangles by their sides and angles.", match: /types of triangles|equilateral|isosceles|scalene|classif(y|ication of) triangles|triangle properties/i, subject: MATH, render: () => <TriangleTypes /> },
  { id: "venn", title: "A Venn diagram", caption: "A ∩ B is the part where the two sets overlap. ξ is the universal set.", match: /venn|\bsets?\b.{0,60}(union|intersection|subset)|union and intersection|universal set/i, subject: MATH, render: () => <VennDiagram /> },
  { id: "solids", title: "Volume of solid shapes", caption: "Use the correct volume formula for each shape.", match: /volume of|volume and surface|solid shapes?|cuboid|cylinder|\bcone\b|sphere|mensuration|prism/i, subject: MATH, render: () => <SolidShapes /> },
  { id: "trig-graphs", title: "Graphs of sine and cosine", caption: "Sine and cosine graphs are waves that repeat every 360°.", match: /(sine|cosine|trigonometric).{0,40}(graph|curve|wave)|graphs? of (sin|cos|trig)/i, subject: MATH, render: () => <TrigGraphs /> },
  { id: "stats-charts", title: "Bar chart and pie chart", caption: "Pie chart angle = (frequency ÷ total) × 360°.", match: /bar (chart|graph)|pie chart|frequency table|data representation|histogram|represent(ing|ation of)? data|collecting and showing data|statistics and graphs/i, subject: MATH, render: () => <StatisticsCharts /> },
  { id: "demand-supply", title: "Demand and supply", caption: "The market is in equilibrium where the demand and supply curves meet.", match: /(?<!aggregate )\b(demand|supply)\b|equilibrium price|market price|price mechanism/i, subject: /econ|commerce|business/i, render: () => <DemandSupply /> },
  { id: "carbon-cycle", title: "The carbon cycle", caption: "Carbon moves between the air, plants, animals and decomposers.", match: /carbon cycle|combustion.{0,40}carbon dioxide/i, subject: BIO, render: () => <CarbonCycle /> },
  { id: "reflex", title: "A reflex arc", caption: "A reflex is a fast, automatic response that does not wait for the brain.", match: /reflex|neurone|neuron|nervous system|spinal cord/i, subject: BIO, render: () => <ReflexArc /> },
  { id: "seed", title: "A seed and germination", caption: "A seed needs water, oxygen and warmth to germinate.", match: /germination|structure of a seed|radicle|plumule|cotyledon/i, subject: /biolog|science|agric/i, render: () => <SeedGermination /> },
  { id: "mosquito", title: "Life cycle of the mosquito", caption: "Mosquitoes breed in still water. Draining stagnant water helps prevent malaria.", match: /mosquito|malaria|anopheles|metamorphosis/i, subject: /biolog|health|science|agric/i, render: () => <MosquitoCycle /> },
  { id: "bonding", title: "Ionic and covalent bonding", caption: "Ionic bonds transfer electrons. Covalent bonds share electrons.", match: /ionic bond|covalent bond|chemical bonding|\bbonding\b/i, subject: /chem|science/i, render: () => <BondingDiagram /> },
  { id: "electrolysis", title: "Electrolysis", caption: "Positive ions go to the cathode. Negative ions go to the anode.", match: /electrolysis|electrolyte|electrode|cathode|anode/i, subject: /chem|physic|science/i, render: () => <ElectrolysisCell /> },
  { id: "waves", title: "Transverse and longitudinal waves", caption: "Light is transverse. Sound is longitudinal. v = fλ.", match: /transverse|longitudinal|wavelength|\bwaves\b|wave motion|sound waves/i, subject: /physic|science/i, render: () => <WaveDiagram /> },
  { id: "magnet", title: "Magnetic field of a bar magnet", caption: "Field lines run from North to South outside the magnet.", match: /\bmagnet|magnetic field|field lines/i, subject: /physic|science/i, render: () => <MagnetField /> },
  { id: "levers", title: "Classes of lever", caption: "The position of the fulcrum, load and effort decides the class.", match: /lever|moment of a force|principle of moments|fulcrum|simple machines?/i, subject: /physic|science/i, render: () => <LeversDiagram /> },
  { id: "heat", title: "Heat transfer", caption: "Heat moves by conduction, convection and radiation.", match: /(?<!electrical )\bconduction\b|\bconvection\b|heat transfer|transfer of (heat|thermal)/i, subject: /physic|science/i, render: () => <HeatTransfer /> },
  { id: "rainfall", title: "Relief rainfall", caption: "Air is forced up a mountain, cools, and rain falls on the windward side.", match: /relief rainfall|types of rainfall|convectional rainfall|frontal rainfall|rain shadow/i, subject: /geograph/i, render: () => <ReliefRainfall /> },
  { id: "logic", title: "Logic gates", caption: "AND, OR and NOT gates with their truth tables.", match: /logic gates?|boolean|truth table|and gate|or gate|not gate/i, subject: /ict|comput|technolog/i, render: () => <LogicGates /> },
  { id: "topology", title: "Network topologies", caption: "Star, ring and bus layouts for connecting computers.", match: /topolog|star network|bus network|ring network|network types/i, subject: /ict|comput|technolog/i, render: () => <NetworkTopologies /> },
  { id: "transform", title: "Transformations", caption: "Reflection, translation, rotation and enlargement.", match: /^(?!.*(graph|matri)).*(transformations?|reflection in (a|the)|\brotations?\b|\btranslations?\b|enlargement)/i, subject: MATH, render: () => <TransformationsDiagram /> },
  { id: "quads", title: "Quadrilaterals", caption: "Know the properties of each special four-sided shape.", match: /quadrilateral|parallelogram|rhombus|trapezium|\bkite\b|properties of (shapes|polygons)|plane shapes/i, subject: MATH, render: () => <Quadrilaterals /> },
  { id: "taccount", title: "Double entry (T-accounts)", caption: "Every transaction is debited in one account and credited in another.", match: /double[- ]entry|ledger|t-account|debit|credit|trial balance/i, subject: /account/i, render: () => <TAccount /> },
];

/** Picks up to `max` diagrams that suit a piece of lesson text. */
export function diagramsFor(text: string, subjectHint: string, max = 2): LessonDiagram[] {
  const out: LessonDiagram[] = [];
  for (const d of DIAGRAMS) {
    if (out.length >= max) break;
    if ((!subjectHint.trim() || d.subject.test(subjectHint)) && d.match.test(text)) out.push(d);
  }
  return out;
}
