/**
 * GATE EE 2027 Online Test Series - Question Bank & Diagram Registry
 */

const SVG_DIAGRAMS = {
  thevenin_01: `
    <svg viewBox="0 0 320 160" width="100%" height="150" xmlns="http://www.w3.org/2000/svg" class="circuit-svg">
      <circle cx="50" cy="80" r="24" fill="none" stroke="#2563eb" stroke-width="2.5"/>
      <path d="M 50 64 L 50 96 M 40 72 L 60 72" stroke="#2563eb" stroke-width="2"/>
      <text x="50" y="125" font-family="sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">Vth = 12V</text>
      <line x1="50" y1="56" x2="50" y2="40" stroke="#334155" stroke-width="2"/>
      <line x1="50" y1="40" x2="110" y2="40" stroke="#334155" stroke-width="2"/>
      <path d="M 110 40 L 120 30 L 130 50 L 140 30 L 150 50 L 160 30 L 170 50 L 180 40" fill="none" stroke="#334155" stroke-width="2.5"/>
      <text x="145" y="24" font-family="sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">Rth = 3 Ω</text>
      <line x1="180" y1="40" x2="260" y2="40" stroke="#334155" stroke-width="2"/>
      <circle cx="260" cy="40" r="4" fill="#2563eb"/>
      <text x="275" y="45" font-family="sans-serif" font-weight="bold" font-size="13" fill="#1e293b">A</text>
      <line x1="50" y1="104" x2="50" y2="120" stroke="#334155" stroke-width="2"/>
      <line x1="50" y1="120" x2="260" y2="120" stroke="#334155" stroke-width="2"/>
      <circle cx="260" cy="120" r="4" fill="#2563eb"/>
      <text x="275" y="125" font-family="sans-serif" font-weight="bold" font-size="13" fill="#1e293b">B</text>
      <path d="M 260 40 L 260 60 L 250 65 L 270 75 L 250 85 L 270 95 L 260 100 L 260 120" fill="none" stroke="#e11d48" stroke-width="2"/>
      <text x="290" y="85" font-family="sans-serif" font-size="12" fill="#e11d48" text-anchor="middle">RL</text>
    </svg>`,
  opamp_inv: `
    <svg viewBox="0 0 340 180" width="100%" height="160" xmlns="http://www.w3.org/2000/svg" class="circuit-svg">
      <polygon points="140,40 140,140 230,90" fill="#f8fafc" stroke="#2563eb" stroke-width="2.5"/>
      <text x="152" y="70" font-size="18" fill="#1e293b" font-weight="bold">-</text>
      <text x="152" y="120" font-size="18" fill="#1e293b" font-weight="bold">+</text>
      <line x1="140" y1="115" x2="110" y2="115" stroke="#334155" stroke-width="2"/>
      <line x1="110" y1="115" x2="110" y2="135" stroke="#334155" stroke-width="2"/>
      <line x1="95" y1="135" x2="125" y2="135" stroke="#334155" stroke-width="2"/>
      <line x1="100" y1="140" x2="120" y2="140" stroke="#334155" stroke-width="2"/>
      <line x1="105" y1="145" x2="115" y2="145" stroke="#334155" stroke-width="2"/>
      <line x1="30" y1="65" x2="60" y2="65" stroke="#334155" stroke-width="2"/>
      <path d="M 60 65 L 68 55 L 76 75 L 84 55 L 92 75 L 100 65" fill="none" stroke="#334155" stroke-width="2"/>
      <line x1="100" y1="65" x2="140" y2="65" stroke="#334155" stroke-width="2"/>
      <text x="80" y="45" font-size="11" fill="#1e293b" text-anchor="middle">R1 = 2kΩ</text>
      <text x="15" y="70" font-size="12" fill="#1e293b" font-weight="bold">Vin</text>
      <line x1="120" y1="65" x2="120" y2="20" stroke="#334155" stroke-width="2"/>
      <line x1="120" y1="20" x2="155" y2="20" stroke="#334155" stroke-width="2"/>
      <path d="M 155 20 L 165 10 L 175 30 L 185 10 L 195 30 L 205 20" fill="none" stroke="#334155" stroke-width="2"/>
      <line x1="205" y1="20" x2="250" y2="20" stroke="#334155" stroke-width="2"/>
      <line x1="250" y1="20" x2="250" y2="90" stroke="#334155" stroke-width="2"/>
      <text x="180" y="42" font-size="11" fill="#1e293b" text-anchor="middle">Rf = 10kΩ</text>
      <line x1="230" y1="90" x2="280" y2="90" stroke="#334155" stroke-width="2"/>
      <circle cx="280" cy="90" r="3" fill="#2563eb"/>
      <text x="295" y="95" font-size="12" fill="#1e293b" font-weight="bold">Vout</text>
    </svg>`,
  control_block: `
    <svg viewBox="0 0 400 120" width="100%" height="120" xmlns="http://www.w3.org/2000/svg" class="circuit-svg">
      <line x1="20" y1="50" x2="70" y2="50" stroke="#334155" stroke-width="2" marker-end="url(#arrow)"/>
      <text x="35" y="42" font-size="12" fill="#1e293b">R(s)</text>
      <circle cx="80" cy="50" r="10" fill="#fff" stroke="#2563eb" stroke-width="2"/>
      <text x="73" y="46" font-size="11" fill="#2563eb">+</text>
      <text x="74" y="68" font-size="13" fill="#e11d48">-</text>
      <line x1="90" y1="50" x2="140" y2="50" stroke="#334155" stroke-width="2"/>
      <rect x="140" y="25" width="100" height="50" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="190" y="55" font-size="13" fill="#1e293b" text-anchor="middle" font-weight="bold">10 / (s + 2)</text>
      <line x1="240" y1="50" x2="350" y2="50" stroke="#334155" stroke-width="2"/>
      <circle cx="290" cy="50" r="3" fill="#334155"/>
      <text x="360" y="54" font-size="12" fill="#1e293b">C(s)</text>
      <line x1="290" y1="50" x2="290" y2="100" stroke="#334155" stroke-width="2"/>
      <line x1="290" y1="100" x2="80" y2="100" stroke="#334155" stroke-width="2"/>
      <line x1="80" y1="100" x2="80" y2="60" stroke="#334155" stroke-width="2"/>
    </svg>`,
  pwr_sld: `
    <svg viewBox="0 0 360 120" width="100%" height="110" xmlns="http://www.w3.org/2000/svg" class="circuit-svg">
      <circle cx="40" cy="60" r="18" fill="none" stroke="#2563eb" stroke-width="2"/>
      <text x="40" y="65" font-size="12" font-weight="bold" fill="#2563eb" text-anchor="middle">~</text>
      <line x1="58" y1="60" x2="90" y2="60" stroke="#334155" stroke-width="2"/>
      <line x1="90" y1="20" x2="90" y2="100" stroke="#0f172a" stroke-width="4"/>
      <text x="90" y="15" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">Bus 1 (1.0∠0°)</text>
      <line x1="90" y1="60" x2="140" y2="60" stroke="#334155" stroke-width="2"/>
      <rect x="140" y="45" width="60" height="30" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>
      <text x="170" y="64" font-size="11" fill="#1e293b" text-anchor="middle">j0.2 pu</text>
      <line x1="200" y1="60" x2="250" y2="60" stroke="#334155" stroke-width="2"/>
      <line x1="250" y1="20" x2="250" y2="100" stroke="#0f172a" stroke-width="4"/>
      <text x="250" y="15" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">Bus 2 (V2∠δ)</text>
      <line x1="250" y1="60" x2="290" y2="60" stroke="#334155" stroke-width="2"/>
      <polygon points="290,50 320,60 290,70" fill="#e11d48"/>
      <text x="305" y="85" font-size="11" fill="#e11d48" text-anchor="middle">P + jQ</text>
    </svg>`
};

const MASTER_QUESTION_BASE = [
  // Network Theory
  {
    id: "nt_001",
    subject: "Network Theory",
    topic: "Thevenin & Maximum Power",
    difficulty: "Medium",
    type: "NAT",
    marks: 2,
    question: "For the given network with equivalent source open circuit voltage $V_{th} = 12\\text{ V}$ and internal resistance $R_{th} = 3\\ \\Omega$, calculate the maximum power (in Watts) delivered to the variable load resistor $R_L$.",
    correctAnswer: 12.0,
    numericalTolerance: 0.1,
    diagram: "thevenin_01",
    explanation: "Maximum power transfer condition: $R_L = R_{th} = 3\\ \\Omega$.",
    solution: "$$P_{max} = \\frac{V_{th}^2}{4 R_{th}} = \\frac{12^2}{4 \\times 3} = \\frac{144}{12} = 12\\text{ W}$$"
  },
  {
    id: "nt_002",
    subject: "Network Theory",
    topic: "Transient Analysis",
    difficulty: "Hard",
    type: "MCQ",
    marks: 2,
    question: "A series $R$-$L$ circuit with $R = 10\\ \\Omega$ and $L = 2\\text{ H}$ is connected to a $100\\text{ V}$ DC supply at $t = 0$. The time taken (in seconds) for the current to reach $63.2\\%$ of its steady state value is:",
    options: ["0.2 s", "0.5 s", "1.0 s", "2.0 s"],
    correctAnswer: 0,
    explanation: "Current reaches $63.2\\%$ of maximum value at one time constant $\\tau$.",
    solution: "$$\\tau = \\frac{L}{R} = \\frac{2}{10} = 0.2\\text{ s}$$"
  },
  {
    id: "nt_003",
    subject: "Network Theory",
    topic: "Two Port Networks",
    difficulty: "Medium",
    type: "MSQ",
    marks: 2,
    question: "Which of the following statements are TRUE for a reciprocal and symmetrical two-port electrical network?",
    options: [
      "For Z-parameters: $Z_{12} = Z_{21}$ (Reciprocity)",
      "For Z-parameters: $Z_{11} = Z_{22}$ (Symmetry)",
      "For ABCD-parameters: $AD - BC = 1$ (Reciprocity)",
      "For ABCD-parameters: $A = D$ (Symmetry)"
    ],
    correctAnswer: [0, 1, 2, 3],
    explanation: "All the given conditions are standard fundamental two-port network relationships.",
    solution: "Reciprocity: $Z_{12}=Z_{21}$, $Y_{12}=Y_{21}$, $AD-BC=1$. Symmetry: $Z_{11}=Z_{22}$, $Y_{11}=Y_{22}$, $A=D$."
  },

  // Control Systems
  {
    id: "cs_001",
    subject: "Control Systems",
    topic: "Time Domain Specifications",
    difficulty: "Medium",
    type: "NAT",
    marks: 2,
    question: "Consider the unity feedback system shown in the diagram. Determine the steady state error for a unit step input $r(t) = u(t)$.",
    correctAnswer: 0.166,
    numericalTolerance: 0.02,
    diagram: "control_block",
    explanation: "Positional error constant $K_p = \\lim_{s \\to 0} G(s) = \\frac{10}{2} = 5$.",
    solution: "$$e_{ss} = \\frac{1}{1 + K_p} = \\frac{1}{1 + 5} = \\frac{1}{6} \\approx 0.167$$"
  },
  {
    id: "cs_002",
    subject: "Control Systems",
    topic: "Routh Hurwitz Stability",
    difficulty: "Hard",
    type: "MCQ",
    marks: 2,
    question: "The characteristic equation of a third-order system is given by $s^3 + 3s^2 + 3s + 1 + K = 0$. Using Routh-Hurwitz criterion, find the range of $K$ for stable operation.",
    options: ["$-1 < K < 8$", "$0 < K < 9$", "$K > 8$", "$-1 < K < 6$"],
    correctAnswer: 0,
    explanation: "Form the Routh array: Row $s^1$: $\\frac{3(3) - (1+K)}{3} > 0 \\implies 9 - 1 - K > 0 \\implies K < 8$. Row $s^0$: $1+K > 0 \\implies K > -1$.",
    solution: "$$-1 < K < 8$$"
  },

  // Power Systems
  {
    id: "ps_001",
    subject: "Power Systems",
    topic: "Power Flow & Stability",
    difficulty: "Hard",
    type: "NAT",
    marks: 2,
    question: "In the single line diagram shown, Bus 1 is a slack bus with $V_1 = 1.0\\angle 0^\\circ\\text{ pu}$ and Bus 2 has voltage $V_2 = 1.0\\text{ pu}$. If reactance $X = 0.2\\text{ pu}$, determine the steady-state real power transfer capability $P_{max}$ in pu.",
    correctAnswer: 5.0,
    numericalTolerance: 0.05,
    diagram: "pwr_sld",
    explanation: "Real power transfer formula: $P = \\frac{|V_1||V_2|}{X} \\sin\\delta$.",
    solution: "$$P_{max} = \\frac{1.0 \\times 1.0}{0.2} = 5.0\\text{ pu}$$"
  },
  {
    id: "ps_002",
    subject: "Power Systems",
    topic: "Fault Analysis",
    difficulty: "Medium",
    type: "MCQ",
    marks: 1,
    question: "For a single line-to-ground (L-G) fault on an unloaded generator, the sequence networks are connected in:",
    options: ["Series", "Parallel", "Series-Parallel", "Delta"],
    correctAnswer: 0,
    explanation: "In an L-G fault, $I_{a1} = I_{a2} = I_{a0} = \\frac{I_a}{3}$, hence sequence networks are connected in series.",
    solution: "Series connection satisfies $I_{a0} = I_{a1} = I_{a2}$."
  },

  // Electrical Machines
  {
    id: "em_001",
    subject: "Electrical Machines",
    topic: "Transformers",
    difficulty: "Medium",
    type: "NAT",
    marks: 2,
    question: "A $50\\text{ kVA}$, $2400/240\\text{ V}$, $50\\text{ Hz}$ single-phase transformer has full-load copper loss of $800\\text{ W}$ and core loss of $500\\text{ W}$. Determine the transformer efficiency (in %) at half-rated load and unity power factor.",
    correctAnswer: 97.28,
    numericalTolerance: 0.15,
    explanation: "Copper loss at half load $= (0.5)^2 \\times 800 = 200\\text{ W}$. Core loss remains constant $= 500\\text{ W}$.",
    solution: "$$\\text{Total Loss} = 200 + 500 = 700\\text{ W} = 0.7\\text{ kW}$$ $$\\text{Output} = 25\\text{ kVA} \\times 1 = 25\\text{ kW}$$ $$\\eta = \\frac{25}{25 + 0.7} \\times 100 = 97.276\\%$$"
  },
  {
    id: "em_002",
    subject: "Electrical Machines",
    topic: "Induction Motors",
    difficulty: "Medium",
    type: "MCQ",
    marks: 2,
    question: "A 4-pole, $50\\text{ Hz}$, 3-phase induction motor runs at a speed of $1440\\text{ rpm}$. The frequency of rotor induced EMF is:",
    options: ["2.0 Hz", "50 Hz", "48 Hz", "1.5 Hz"],
    correctAnswer: 0,
    explanation: "Synchronous speed $N_s = \\frac{120 \\times 50}{4} = 1500\\text{ rpm}$. Slip $s = \\frac{1500-1440}{1500} = 0.04$.",
    solution: "$$f_r = s \\times f = 0.04 \\times 50 = 2.0\\text{ Hz}$$"
  },

  // Analog Electronics
  {
    id: "ae_001",
    subject: "Analog Electronics",
    topic: "Operational Amplifiers",
    difficulty: "Medium",
    type: "NAT",
    marks: 2,
    question: "For the inverting amplifier circuit shown with $R_1 = 2\\text{ k}\\Omega$ and $R_f = 10\\text{ k}\\Omega$, calculate the magnitude of the closed-loop voltage gain $|A_v|$.",
    correctAnswer: 5.0,
    numericalTolerance: 0.01,
    diagram: "opamp_inv",
    explanation: "For an ideal inverting amplifier: $A_v = -\\frac{R_f}{R_1}$.",
    solution: "$$|A_v| = \\left|-\\frac{10\\text{ k}\\Omega}{2\\text{ k}\\Omega}\\right| = 5.0$$"
  },

  // Power Electronics
  {
    id: "pe_001",
    subject: "Power Electronics",
    topic: "DC-DC Converters",
    difficulty: "Hard",
    type: "NAT",
    marks: 2,
    question: "A step-down (buck) converter operates in continuous conduction mode with an input DC voltage of $48\\text{ V}$ and a duty cycle $D = 0.35$. Calculate the output voltage in Volts.",
    correctAnswer: 16.8,
    numericalTolerance: 0.1,
    explanation: "For continuous conduction buck converter: $V_o = D \\times V_s$.",
    solution: "$$V_o = 0.35 \\times 48 = 16.8\\text{ V}$$"
  },

  // Signals and Systems
  {
    id: "ss_001",
    subject: "Signals and Systems",
    topic: "Fourier & LTI Systems",
    difficulty: "Medium",
    type: "MCQ",
    marks: 1,
    question: "The continuous-time signal $x(t) = e^{-2t} u(t)$ is applied to an LTI system with impulse response $h(t) = e^{-3t} u(t)$. The system is:",
    options: ["Stable and Causal", "Unstable and Causal", "Stable and Non-causal", "Unstable and Non-causal"],
    correctAnswer: 0,
    explanation: "Both poles are in the left-half s-plane ($s = -2$ and $s = -3$), and $h(t) = 0$ for $t < 0$.",
    solution: "Poles are in LHP $\\implies$ BIBO Stable. Right-sided sequence $\\implies$ Causal."
  },

  // Digital Electronics
  {
    id: "de_001",
    subject: "Digital Electronics",
    topic: "Combinational Circuits",
    difficulty: "Easy",
    type: "MCQ",
    marks: 1,
    question: "The minimum number of 2-to-1 multiplexers required to realize a 2-input XOR gate is:",
    options: ["2", "1", "3", "4"],
    correctAnswer: 0,
    explanation: "One MUX with inverter or 2 standard 2:1 multiplexers without external inverters.",
    solution: "Using 2-to-1 MUX: $Y = A'B + AB'$. Implementation takes 2 MUX units."
  },

  // Electrical Measurements
  {
    id: "em_meas_001",
    subject: "Electrical Measurements",
    topic: "Bridges & Meters",
    difficulty: "Medium",
    type: "MCQ",
    marks: 1,
    question: "Maxwell's inductance-capacitance bridge is best suited for the measurement of inductance of coils having quality factor ($Q$):",
    options: ["$1 < Q < 10$ (Medium Q)", "$Q > 10$ (High Q)", "$Q < 1$ (Low Q)", "Any value of Q"],
    correctAnswer: 0,
    explanation: "Maxwell's bridge is suitable for medium Q coils ($1 < Q < 10$). Hay's bridge is used for $Q > 10$.",
    solution: "Maxwell bridge: $1 < Q < 10$."
  },

  // Electromagnetic Fields
  {
    id: "emft_001",
    subject: "Electromagnetic Theory",
    topic: "Maxwell Equations & Waves",
    difficulty: "Hard",
    type: "NAT",
    marks: 2,
    question: "A plane electromagnetic wave propagates in free space with magnetic field amplitude $H_0 = 0.5\\text{ A/m}$. Taking intrinsic impedance $\\eta_0 = 120\\pi\\ \\Omega \\approx 377\\ \\Omega$, find the electric field amplitude $E_0$ in V/m.",
    correctAnswer: 188.5,
    numericalTolerance: 1.0,
    explanation: "Relation between $E_0$ and $H_0$: $E_0 = \\eta_0 H_0$.",
    solution: "$$E_0 = 377 \\times 0.5 = 188.5\\text{ V/m}$$"
  },

  // Engineering Mathematics
  {
    id: "math_001",
    subject: "Engineering Mathematics",
    topic: "Linear Algebra",
    difficulty: "Medium",
    type: "NAT",
    marks: 2,
    question: "Find the largest eigenvalue of the matrix $A = \\begin{bmatrix} 4 & 2 \\\\ 2 & 1 \\end{bmatrix}$.",
    correctAnswer: 5.0,
    numericalTolerance: 0.05,
    explanation: "Trace $= 4 + 1 = 5$, Determinant $= 4(1) - 4 = 0$.",
    solution: "$$\\lambda^2 - 5\\lambda + 0 = 0 \\implies \\lambda = 0, 5$$ Largest eigenvalue is 5."
  },
  {
    id: "math_002",
    subject: "Engineering Mathematics",
    topic: "Calculus",
    difficulty: "Easy",
    type: "MCQ",
    marks: 1,
    question: "Evaluate $\\lim_{x \\to 0} \\frac{\\sin(3x)}{2x}$:",
    options: ["1.5", "0.67", "0", "Undefined"],
    correctAnswer: 0,
    explanation: "Using standard limit: $\\lim_{x \\to 0} \\frac{\\sin(ax)}{bx} = \\frac{a}{b}$.",
    solution: "$$\\frac{3}{2} = 1.5$$"
  },

  // General Aptitude
  {
    id: "apt_001",
    subject: "General Aptitude",
    topic: "Quantitative Aptitude",
    difficulty: "Easy",
    type: "NAT",
    marks: 1,
    question: "If $15\\%$ of $P$ is equal to $20\\%$ of $Q$, what is the ratio $P : Q$ expressed in decimal form ($P/Q$)?",
    correctAnswer: 1.333,
    numericalTolerance: 0.05,
    explanation: "$0.15 P = 0.20 Q \\implies \\frac{P}{Q} = \\frac{20}{15} = \\frac{4}{3} \\approx 1.333$.",
    solution: "$$\\frac{P}{Q} = \\frac{4}{3} = 1.333$$"
  },
  {
    id: "apt_002",
    subject: "General Aptitude",
    topic: "Verbal Ability",
    difficulty: "Easy",
    type: "MCQ",
    marks: 1,
    question: "Choose the word that is most nearly OPPOSITE in meaning to 'METICULOUS':",
    options: ["Careless", "Thorough", "Detailed", "Scrupulous"],
    correctAnswer: 0,
    explanation: "Meticulous means extremely careful and precise; careless is the exact antonym.",
    solution: "Antonym of Meticulous is Careless."
  }
];

/**
 * Procedural Dynamic Question Generator for 50 distinct full-length 65-Q tests.
 * Maintains realistic parametric variation and GATE subject proportions.
 */
const SUBJECT_LIST = [
  "General Aptitude",
  "Engineering Mathematics",
  "Network Theory",
  "Signals and Systems",
  "Control Systems",
  "Electrical Machines",
  "Power Systems",
  "Power Electronics",
  "Analog Electronics",
  "Digital Electronics",
  "Electrical Measurements",
  "Electromagnetic Theory"
];

function pseudoRandom(seed) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

function generateFullMock(testNumber) {
  const testId = `FLT_${String(testNumber).padStart(2, "0")}`;
  const questions = [];
  let seed = testNumber * 100;

  // 1. General Aptitude (Q1 to Q10) - 15 Marks
  for (let i = 1; i <= 10; i++) {
    const isTwoMark = i > 5;
    const valA = Math.floor(pseudoRandom(seed++) * 30) + 10;
    const valB = Math.floor(pseudoRandom(seed++) * 20) + 5;
    const ans = Number((valA / (valA + valB)).toFixed(3));
    
    questions.push({
      id: `${testId}_Q${i}`,
      subject: "General Aptitude",
      topic: isTwoMark ? "Analytical Reasoning" : "Quantitative Aptitude",
      difficulty: isTwoMark ? "Medium" : "Easy",
      type: i % 2 === 0 ? "MCQ" : "NAT",
      marks: isTwoMark ? 2 : 1,
      question: `In a mixture problem for Test #${testNumber}, container has ${valA} liters of liquid A and ${valB} liters of liquid B. What is the fraction of liquid A in the total mixture?`,
      options: i % 2 === 0 ? [
        `${(ans).toFixed(2)}`,
        `${(ans + 0.12).toFixed(2)}`,
        `${(ans - 0.08).toFixed(2)}`,
        `${(ans + 0.25).toFixed(2)}`
      ] : null,
      correctAnswer: i % 2 === 0 ? 0 : ans,
      numericalTolerance: 0.02,
      explanation: `Total volume = ${valA} + ${valB} = ${valA + valB} L. Fraction of
