// Ready-made diagrams that Kasukulu shows inside lessons when the lesson talks about them.
// Biology and science diagrams are drawn by hand as SVG; maths diagrams are drawn by code.
// Add a new diagram by adding a component and one entry to DIAGRAMS below.
import type { ReactElement } from "react";
import {
  AnimalCell, CircuitDiagram, DigestiveSystem, EyeDiagram, FlowerDiagram, FoodChain,
  HeartDiagram, PlantCell, RespiratorySystem, WaterCycle,
} from "../components/BiologyDiagrams";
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
  { id: "respiratory", title: "The respiratory system", caption: "Air travels down the trachea and bronchi into the lungs, where gas exchange happens in the alveoli.", match: /respirat|\blungs?\b|alveol|trachea|windpipe|bronch|breathing|gas exchange|diaphragm/i, subject: BIO, render: () => <RespiratorySystem /> },
  { id: "heart", title: "The human heart", caption: "The right side pumps blood to the lungs. The left side pumps oxygen-rich blood round the body.", match: /\bheart\b|circulat|atrium|atria|ventricle|vena cava|\baorta\b/i, subject: BIO, render: () => <HeartDiagram /> },
  { id: "animal-cell", title: "An animal cell", caption: "Animal cells have a membrane, cytoplasm, nucleus, mitochondria and ribosomes. They have no cell wall.", match: /animal cell|organelle|cell structure|mitochondri|cell membrane|ribosome|nucleus.{0,80}\bcell|\bcell.{0,80}nucleus/i, subject: BIO, render: () => <AnimalCell /> },
  { id: "plant-cell", title: "A plant cell", caption: "Plant cells also have a cell wall, chloroplasts and a large vacuole.", match: /plant cell|cell wall|chloroplast|vacuole|organelle|cell structure/i, subject: BIO, render: () => <PlantCell /> },
  { id: "digestive", title: "The digestive system", caption: "Food passes from the mouth through the oesophagus, stomach and intestines.", match: /digest|alimentary|oesophagus|esophagus|stomach|small intestine|large intestine/i, subject: BIO, render: () => <DigestiveSystem /> },
  { id: "flower", title: "Parts of a flower", caption: "The stamen is the male part. The carpel is the female part.", match: /flower|pollinat|stamen|carpel|anther|stigma|sepal|petal/i, subject: BIO, render: () => <FlowerDiagram /> },
  { id: "eye", title: "The human eye", caption: "Light enters through the cornea and pupil. The lens focuses it on the retina.", match: /\beye\b|retina|cornea|\biris\b|optic nerve/i, subject: BIO, render: () => <EyeDiagram /> },
  { id: "water-cycle", title: "The water cycle", caption: "Water evaporates, condenses into clouds, falls as rain and runs back to the sea.", match: /water cycle|evaporat|condensation|precipitation/i, subject: /geograph|science|agric|environment|biolog/i, render: () => <WaterCycle /> },
  { id: "food-chain", title: "A food chain", caption: "Arrows show the direction in which energy moves.", match: /food chain|food web|trophic|primary consumer|secondary consumer|energy flow/i, subject: BIO, render: () => <FoodChain /> },
  { id: "circuit", title: "Series and parallel circuits", caption: "In a series circuit there is one path. In a parallel circuit the current splits.", match: /series circuit|parallel circuit|(series|parallel).{0,50}(circuit|bulb|resistor)|circuit.{0,60}(series|parallel)|electric circuit/i, subject: /physics|science|electr|ict/i, render: () => <CircuitDiagram /> },
  { id: "pythagoras", title: "Pythagoras' theorem", caption: "In a right-angled triangle, a² + b² = c², where c is the hypotenuse.", match: /pythagor|hypotenuse/i, subject: MATH, render: () => <PythagorasTriangle /> },
  { id: "trig", title: "Sine, cosine and tangent", caption: "Label the sides from the angle you are working with: opposite, adjacent and hypotenuse.", match: /trigonometr|\bsine\b|cosine|\btangent ratio|soh ?cah ?toa|\bsin\b|\bcos\b|opposite.{0,30}adjacent/i, subject: MATH, render: () => <TrigTriangle /> },
  { id: "linear-graph", title: "A straight-line graph", caption: "y = mx + c. The gradient m tells how steep the line is. c is where it crosses the y-axis.", match: /straight[- ]line|linear graph|gradient|y ?= ?mx|linear (function|equation)s?.{0,40}graph|y-intercept|coordinate geometry/i, subject: MATH, render: () => <LinearGraph /> },
  { id: "quadratic-graph", title: "A quadratic graph", caption: "A quadratic graph is a parabola. It crosses the x-axis at its roots.", match: /quadratic.{0,60}(graph|curve)|parabola|turning point|line of symmetry/i, subject: MATH, render: () => <QuadraticGraph /> },
  { id: "angles", title: "Angles and parallel lines", caption: "Look for corresponding, alternate and co-interior angles.", match: /parallel lines|alternate angles|corresponding angles|co-interior|angles on a straight line|angles? (properties|rules)|transversal/i, subject: MATH, render: () => <AnglesDiagram /> },
  { id: "circle", title: "Parts of a circle", caption: "Know the centre, radius, diameter, chord, tangent, sector and circumference.", match: /circle.{0,120}(chord|radius|diameter|tangent|sector|circumference)|(chord|radius|diameter|sector|circumference).{0,120}circle|circle theorem/i, subject: MATH, render: () => <CircleParts /> },
  { id: "number-line", title: "Inequalities on a number line", caption: "A filled dot means the number is included. An open dot means it is not.", match: /inequalit|number line/i, subject: MATH, render: () => <NumberLineInequality /> },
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
