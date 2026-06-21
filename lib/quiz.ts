import type { QuizQuestion } from "./types";

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    week_id: 26,
    is_active: true,
    prompt: "Which expression gives the kinetic energy of a non-relativistic particle?",
    choices: ["$mv$", "$\\frac{1}{2}mv^2$", "$mc^2$", "$\\frac{Gm_1m_2}{r^2}$"],
    correctIndex: 1,
    explanation:
      "For ordinary speeds, work done by a net force changes kinetic energy by $K = \\frac{1}{2}mv^2$."
  },
  {
    id: "q2",
    week_id: 26,
    is_active: true,
    prompt: "What happens to wavelength when a wave's frequency increases in the same medium?",
    choices: ["It increases", "It decreases", "It becomes zero", "It is unrelated"],
    correctIndex: 1,
    explanation:
      "The wave relation is $v=f\\lambda$. If speed $v$ stays fixed, larger $f$ means smaller $\\lambda$."
  },
  {
    id: "q3",
    week_id: 26,
    is_active: true,
    prompt: "Which force keeps a planet in an approximately elliptical orbit around the Sun?",
    choices: ["Friction", "Magnetism", "Gravity", "Normal force"],
    correctIndex: 2,
    explanation:
      "Newtonian gravity supplies the central force, $F=G\\frac{Mm}{r^2}$, bending the planet's path."
  },
  {
    id: "q4",
    week_id: 26,
    is_active: true,
    prompt: "What does the half-life of a radioactive isotope measure?",
    choices: ["Time for all nuclei to decay", "Time for half a sample to decay", "Mass of one nucleus", "Energy released per photon"],
    correctIndex: 1,
    explanation:
      "Half-life is probabilistic: after one half-life, the expected remaining amount is $N_0/2$."
  },
  {
    id: "q5",
    week_id: 26,
    is_active: true,
    prompt: "In special relativity, which quantity is constant for all inertial observers?",
    choices: ["Speed of light in vacuum", "Sound speed in air", "Observer velocity", "Measured simultaneity"],
    correctIndex: 0,
    explanation:
      "Special relativity begins with invariant light speed, $c$, which reshapes time and distance measurements."
  },
  {
    id: "q6",
    week_id: 26,
    is_active: true,
    prompt: "Which particle carries the electromagnetic interaction in quantum field theory?",
    choices: ["Gluon", "Photon", "Neutrino", "Higgs boson"],
    correctIndex: 1,
    explanation:
      "Electromagnetic interactions are mediated by photons, the quanta of the electromagnetic field."
  },
  {
    id: "q7",
    week_id: 26,
    is_active: true,
    prompt: "What does a positive cosmological redshift generally indicate?",
    choices: ["A source is approaching", "A source is receding with cosmic expansion", "The source has no motion", "The source is inside Earth"],
    correctIndex: 1,
    explanation:
      "Expanding space stretches light, increasing wavelength so $z = \\frac{\\lambda_{obs}-\\lambda_{emit}}{\\lambda_{emit}}$ is positive."
  },
  {
    id: "q8",
    week_id: 26,
    is_active: true,
    prompt: "What is conserved in an isolated elastic collision?",
    choices: ["Momentum only", "Kinetic energy only", "Both momentum and kinetic energy", "Neither quantity"],
    correctIndex: 2,
    explanation:
      "Elastic collisions conserve total momentum and total kinetic energy when no external force or deformation loss dominates."
  },
  {
    id: "q9",
    week_id: 26,
    is_active: true,
    prompt: "Which principle limits simultaneous precision in position and momentum?",
    choices: ["Pauli exclusion", "Heisenberg uncertainty", "Equivalence principle", "Huygens principle"],
    correctIndex: 1,
    explanation:
      "The uncertainty relation is $\\Delta x\\Delta p \\geq \\frac{\\hbar}{2}$, a structural limit of quantum states."
  },
  {
    id: "q10",
    week_id: 26,
    is_active: true,
    prompt: "Which observation strongly supports the hot Big Bang model?",
    choices: ["Cosmic microwave background", "Ocean tides", "Auroras", "Plate tectonics"],
    correctIndex: 0,
    explanation:
      "The cosmic microwave background is relic radiation from the early universe, cooled by expansion to microwave wavelengths."
  }
];

export function getActiveQuizQuestions() {
  return quizQuestions.filter((question) => question.is_active).slice(0, 10);
}
