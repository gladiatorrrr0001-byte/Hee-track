// Complete JEE Main Syllabus Organized by Subject, Weightage & Trending Subtopics
const syllabusData = {
  Physics: {
    High: [
      {
        id: 'p1', name: 'Current Electricity', subtopics: [
          'Ohm’s Law & Resistance/Temperature Dependence',
          'Kirchhoff’s Laws & Wheatstone Bridge',
          'Series/Parallel Combinations & Power Dissipation',
          'Galvanometer into Ammeter/Voltmeter'
        ]
      },
      {
        id: 'p2', name: 'Electrostatics & Capacitance', subtopics: [
          'Coulomb’s Law & Electric Field Calculations',
          'Gauss’s Law Applications (Spheres, Sheets, Wires)',
          'Electric Potential & Potential Energy',
          'Dielectrics in Capacitors & Energy Stored'
        ]
      },
      {
        id: 'p3', name: 'Rotational Motion', subtopics: [
          'Moment of Inertia (Parallel & Perpendicular Axes)',
          'Torque & Angular Momentum Conservation',
          'Pure Rolling Motion on Incline/Horizontal Surface'
        ]
      },
      {
        id: 'p4', name: 'Thermodynamics & KTG', subtopics: [
          'First Law of Thermodynamics & PV Diagrams',
          'Isothermal, Adiabatic, Isochoric, Isobaric Processes',
          'Degrees of Freedom, Molar Heat Capacities (Cp, Cv)'
        ]
      },
      {
        id: 'p5', name: 'Modern Physics (Atoms & Nuclei, Dual Nature)', subtopics: [
          'Photoelectric Effect Equation & Stopping Potential',
          'de-Broglie Wavelength Relations',
          'Bohr’s Model & Hydrogen Emission Spectrum',
          'Binding Energy, Q-Value & Nuclear Reactions'
        ]
      },
      {
        id: 'p6', name: 'Ray Optics & Optical Instruments', subtopics: [
          'Refraction at Spherical Surfaces & Lens Formula',
          'Total Internal Reflection & Critical Angle',
          'Prisms (Minimum Deviation)',
          'Compound Microscope & Astronomical Telescope'
        ]
      },
      {
        id: 'p7', name: 'Magnetic Effects of Current & EMI', subtopics: [
          'Biot-Savart Law & Ampere’s Circuital Law',
          'Moving Coil Galvanometer',
          'Faraday’s Law & Lenz’s Law',
          'Motional EMF & Self/Mutual Inductance'
        ]
      }
    ],
    Moderate: [
      {
        id: 'p8', name: 'Kinematics & Laws of Motion', subtopics: [
          'Projectile Motion (Horizontal & Incline)',
          'Relative Velocity in 2D (River-Boat, Rain-Man)',
          'Friction (Static, Kinetic & Two-Block Problems)',
          'Newton’s Laws with Pulleys & Constrained Motion'
        ]
      },
      {
        id: 'p9', name: 'Work, Energy & Power', subtopics: [
          'Work-Energy Theorem Application',
          'Conservation of Mechanical Energy',
          'Power Calculations & Elastic/Inelastic Collisions'
        ]
      },
      {
        id: 'p10', name: 'Oscillations (SHM) & Waves', subtopics: [
          'Equations of Simple Harmonic Motion (x, v, a)',
          'Spring-Mass System & Simple Pendulum',
          'Standing Waves on Strings & Organ Pipes',
          'Beats & Sound Wave Speed'
        ]
      },
      {
        id: 'p11', name: 'Alternating Current (AC)', subtopics: [
          'LCR Series Circuit & Phasor Diagrams',
          'Resonance & Quality Factor',
          'Power in AC Circuits & Power Factor'
        ]
      },
      {
        id: 'p12', name: 'Semiconductors', subtopics: [
          'p-n Junction Diode Characteristics (Forward/Reverse)',
          'Half-Wave & Full-Wave Rectifiers',
          'Zener Diode as Voltage Regulator'
        ]
      },
      {
        id: 'p13', name: 'Gravitation', subtopics: [
          'Acceleration Due to Gravity Variation with Height/Depth',
          'Gravitational Potential & Escape Velocity',
          'Orbital Velocity & Kepler’s Laws'
        ]
      }
    ],
    Low: [
      {
        id: 'p14', name: 'Units & Measurements', subtopics: [
          'Dimensional Analysis Applications',
          'Error Propagation & Significant Figures',
          'Vernier Caliper & Screw Gauge Calculations'
        ]
      },
      {
        id: 'p15', name: 'Properties of Solids & Fluids', subtopics: [
          'Young’s Modulus & Stress-Strain Curves',
          'Bernoulli’s Equation & Continuity Equation',
          'Terminal Velocity & Stokes Law',
          'Surface Tension & Capillary Action'
        ]
      },
      {
        id: 'p16', name: 'Electromagnetic Waves & Wave Optics', subtopics: [
          'Properties & Equations of EM Waves',
          'Young’s Double Slit Experiment (YDSE)',
          'Diffraction through a Single Slit'
        ]
      },
      {
        id: 'p17', name: 'Magnetism & Matter', subtopics: [
          'Magnetic Dipole Moment & Earth’s Magnetism',
          'Dia-, Para- and Ferromagnetic Materials'
        ]
      }
    ]
  },
  Chemistry: {
    High: [
      {
        id: 'c1', name: 'General Organic Chemistry (GOC) & Isomerism', subtopics: [
          'Electronic Effects (Inductive, Resonance, Hyperconjugation)',
          'Carbocation, Carbanion & Radical Stabilities',
          'Acidic & Basic Strength Order Comparisons',
          'Structural & Stereoisomerism (Geometrical, Optical)'
        ]
      },
      {
        id: 'c2', name: 'Chemical Bonding & Molecular Structure', subtopics: [
          'VSEPR Theory & Molecular Geometry',
          'Hybridization Calculations & Dipole Moment',
          'Molecular Orbital Theory (MOT) & Bond Orders',
          'Hydrogen Bonding & Fajan’s Rule'
        ]
      },
      {
        id: 'c3', name: 'Coordination Compounds', subtopics: [
          'IUPAC Nomenclature & Isomerism in Complexes',
          'Valence Bond Theory (VBT) & Magnetic Moments',
          'Crystal Field Theory (CFT) - Octahedral/Tetrahedral'
        ]
      },
      {
        id: 'c4', name: 'Aldehydes, Ketones & Carboxylic Acids', subtopics: [
          'Nucleophilic Addition Reactions (Aldol, Cannizzaro)',
          'Haloform Test & Tollens/Fehling Reactions',
          'Grignard Synthesis & Decarboxylation'
        ]
      },
      {
        id: 'c5', name: 'Electrochemistry & Solutions', subtopics: [
          'Nernst Equation & Cell Potential Calculations',
          'Kohlrausch’s Law & Conductance',
          'Raoult’s Law & Colligative Properties (van ’t Hoff factor)'
        ]
      },
      {
        id: 'c6', name: 'Chemical & Ionic Equilibrium', subtopics: [
          'Le Chatelier’s Principle Applications',
          'pH Calculation (Weak/Strong Acids, Bases, Buffers)',
          'Solubility Product (Ksp) & Salt Hydrolysis'
        ]
      }
    ],
    Moderate: [
      {
        id: 'c7', name: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)', subtopics: [
          'Electrophilic Addition to Alkenes (Markovnikov/Anti-Markovnikov)',
          'Ozonolysis & Free Radical Halogenation',
          'Electrophilic Aromatic Substitution (Nitration, Friedel-Crafts)'
        ]
      },
      {
        id: 'c8', name: 'd- and f-Block Elements', subtopics: [
          'Electronic Configurations & Variable Oxidation States',
          'Lanthanoid Contraction Consequences',
          'Preparation & Properties of KMnO4 and K2Cr2O7'
        ]
      },
      {
        id: 'c9', name: 'Chemical Kinetics', subtopics: [
          'Rate Laws, Integrated Rate Equations (0th & 1st Order)',
          'Half-Life Period Calculations',
          'Arrhenius Equation & Activation Energy'
        ]
      },
      {
        id: 'c10', name: 'Chemical Thermodynamics', subtopics: [
          'Internal Energy, Enthalpy (H), Entropy (S)',
          'Gibbs Free Energy & Spontaneity Condition',
          'Hess’s Law & Bond Enthalpies'
        ]
      },
      {
        id: 'c11', name: 'Alcohols, Phenols & Ethers', subtopics: [
          'Preparation & Reactions of Phenols (Reimer-Tiemann, Kolbe)',
          'Lucas Test & Dehydration of Alcohols',
          'Williamson Ether Synthesis & Cleavage with HI'
        ]
      },
      {
        id: 'c12', name: 'Organic Compounds Containing Nitrogen (Amines)', subtopics: [
          'Hoffmann Bromamide Degradation & Gabriel Phthalimide',
          'Basicity Order of Amines (Gas vs Aqueous phase)',
          'Diazonium Salt Reactions (Sandmeyer, Coupling)'
        ]
      }
    ],
    Low: [
      {
        id: 'c13', name: 'Some Basic Concepts of Chemistry (Mole Concept)', subtopics: [
          'Limiting Reagent & Stoichiometric Calculations',
          'Concentration Terms (Molarity, Molality, Mole Fraction)'
        ]
      },
      {
        id: 'c14', name: 'Atomic Structure & Periodic Table', subtopics: [
          'Quantum Numbers & Electronic Configuration Rules',
          'Periodic Trends (IE, Electron Affinity, Radius)',
          'Photoelectric Effect & Planck’s Equation'
        ]
      },
      {
        id: 'c15', name: 'p-Block Elements', subtopics: [
          'Anomalous Properties of 2nd Period Elements',
          'Oxoacids of Phosphorus, Sulphur, and Halogens',
          'Inert Pair Effect'
        ]
      },
      {
        id: 'c16', name: 'Biomolecules & Practical Chemistry', subtopics: [
          'Carbohydrates Classification & Reducing/Non-reducing Sugars',
          'Amino Acids, Zwitterion & Peptide Bond',
          'Salt Analysis (Qualitative Analysis of Cations/Anions)'
        ]
      }
    ]
  },
  Mathematics: {
    High: [
      {
        id: 'm1', name: 'Three Dimensional Geometry (3D) & Vectors', subtopics: [
          'Direction Cosines & Direction Ratios',
          'Equation of Lines & Shortest Distance between Skew Lines',
          'Dot Product, Cross Product & Scalar/Vector Triple Products'
        ]
      },
      {
        id: 'm2', name: 'Matrices and Determinants', subtopics: [
          'Properties of Determinants & System of Linear Equations (Cramer’s Rule)',
          'Adjoint & Inverse of Matrices',
          'Matrix Multiplications & Characteristic Equations'
        ]
      },
      {
        id: 'm3', name: 'Definite Integrals & Area Under Curves', subtopics: [
          'Properties of Definite Integrals (King’s Rule, Periodic)',
          'Leibnitz Rule of Differentiation Under Integral Sign',
          'Area Bounded Between Curves & Straight Lines'
        ]
      },
      {
        id: 'm4', name: 'Sequence and Series (AP, GP, Special Series)', subtopics: [
          'Arithmetic & Geometric Progressions',
          'Sum of Infinite GP & Telescoping Series',
          'AM-GM Inequality Applications'
        ]
      },
      {
        id: 'm5', name: 'Coordinate Geometry (Circles & Conic Sections)', subtopics: [
          'Equations of Tangents, Normals & Chords of Circles',
          'Standard Equations & Properties of Parabola',
          'Standard Ellipse & Hyperbola (Eccentricity, Directrix, Foci)'
        ]
      }
    ],
    Moderate: [
      {
        id: 'm6', name: 'Limits, Continuity and Differentiability', subtopics: [
          'Standard Limits & L’Hopital’s Rule',
          'Continuity Checking & Intermediate Value Theorem',
          'Differentiability Conditions at Sharp Points/Corners'
        ]
      },
      {
        id: 'm7', name: 'Application of Derivatives (AOD)', subtopics: [
          'Monotonicity (Increasing/Decreasing Intervals)',
          'Maxima and Minima (Local/Global)',
          'Tangents and Normals, Rate of Measure'
        ]
      },
      {
        id: 'm8', name: 'Differential Equations', subtopics: [
          'Variable Separable Method',
          'Homogeneous Differential Equations',
          'Linear Differential Equations (Integrating Factor Method)'
        ]
      },
      {
        id: 'm9', name: 'Permutations, Combinations & Probability', subtopics: [
          'Circular Permutations & Selection with Repetition',
          'Total Probability Theorem & Bayes’ Theorem',
          'Binomial Distribution & Expectation'
        ]
      },
      {
        id: 'm10', name: 'Complex Numbers & Quadratic Equations', subtopics: [
          'Modulus, Argument & Polar Form of Complex Numbers',
          'Cube Roots of Unity & Geometry of Complex Numbers',
          'Relation between Roots and Coefficients, Common Roots'
        ]
      },
      {
        id: 'm11', name: 'Binomial Theorem', subtopics: [
          'General Term & Middle Term Calculations',
          'Binomial Coefficients Properties & Series',
          'Divisibility & Remainder Problems'
        ]
      }
    ],
    Low: [
      {
        id: 'm12', name: 'Sets, Relations and Functions', subtopics: [
          'Equivalence Relations & Domain/Range Calculations',
          'Types of Functions (One-One, Onto, Composite, Inverse)',
          'Periodic and Even/Odd Functions'
        ]
      },
      {
        id: 'm13', name: 'Trigonometry & Inverse Trigonometric Functions', subtopics: [
          'Trigonometric Identities & Multiple/Submultiple Angles',
          'Principal Values & Domain/Range of ITF',
          'Properties & Transformations of ITF'
        ]
      },
      {
        id: 'm14', name: 'Indefinite Integrals', subtopics: [
          'Integration by Substitution & by Parts',
          'Partial Fractions Integration',
          'Standard Algebraic and Trigonometric Forms'
        ]
      },
      {
        id: 'm15', name: 'Statistics', subtopics: [
          'Mean, Median and Mode of Grouped Data',
          'Variance and Standard Deviation Calculations'
        ]
      }
    ]
  }
};

// --- State Management ---
let userProgress = JSON.parse(localStorage.getItem('jee_tracker_progress')) || {};
let currentSubject = 'Physics';
let targetDate = localStorage.getItem('jee_target_date') || '';

// --- DOM Elements ---
const targetDateInput = document.getElementById('target-date');
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const remainingChaptersEl = document.getElementById('remaining-chapters');
const dailyTargetEl = document.getElementById('daily-target');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const syllabusView = document.getElementById('syllabus-view');
const tabButtons = document.querySelectorAll('.tab-btn');

// --- Countdown & Daily Pace Logic ---
function updateCountdownAndPace() {
  let totalChapters = 0;
  let completedChapters = 0;

  // Calculate chapter completion across all subjects
  Object.keys(syllabusData).forEach((subject) => {
    ['High', 'Moderate', 'Low'].forEach((weight) => {
      syllabusData[subject][weight].forEach((chapter) => {
        totalChapters++;
        const chapterStatus = userProgress[chapter.id];
        if (chapterStatus && chapterStatus.completed) {
          completedChapters++;
        }
      });
    });
  });

  const remainingChapters = totalChapters - completedChapters;
  remainingChaptersEl.textContent = remainingChapters;

  if (!targetDate) {
    dailyTargetEl.textContent = 'Set Date';
    return;
  }

  const target = new Date(targetDate).getTime();
  const now = new Date().getTime();
  const diff = target - now;

  if (diff <= 0) {
    daysEl.textContent = '0';
    hoursEl.textContent = '0';
    minutesEl.textContent = '0';
    secondsEl.textContent = '0';
    dailyTargetEl.textContent = remainingChapters > 0 ? 'Exam Over' : '0.0';
    return;
  }

  const exactDaysLeft = diff / (1000 * 60 * 60 * 24);
  const d = Math.floor(exactDaysLeft);
  const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((diff % (1000 * 60)) / 1000);

  daysEl.textContent = d;
  hoursEl.textContent = h;
  minutesEl.textContent = m;
  secondsEl.textContent = s;

  if (exactDaysLeft > 0) {
    dailyTargetEl.textContent = (remainingChapters / exactDaysLeft).toFixed(2);
  } else {
    dailyTargetEl.textContent = remainingChapters;
  }
}

// --- Overall Progress Bar ---
function updateOverallProgress() {
  let totalSubtopics = 0;
  let completedSubtopics = 0;

  Object.keys(syllabusData).forEach((subject) => {
    ['High', 'Moderate', 'Low'].forEach((weight) => {
      syllabusData[subject][weight].forEach((chapter) => {
        totalSubtopics += chapter.subtopics.length;
        const saved = userProgress[chapter.id];
        if (saved && saved.subtopics) {
          completedSubtopics += Object.values(saved.subtopics).filter(Boolean).length;
        }
      });
    });
  });

  const percent = totalSubtopics === 0 ? 0 : Math.round((completedSubtopics / totalSubtopics) * 100);
  progressBar.style.width = `${percent}%`;
  progressBar.textContent = `${percent}%`;
  progressText.textContent = `${percent}% Overall Completed`;
}

// --- Syllabus View Rendering ---
function renderSyllabus() {
  const subjectData = syllabusData[currentSubject];
  let html = '';

  const weightLevels = [
    { key: 'High', label: 'High Weightage Chapters', class: 'badge-high' },
    { key: 'Moderate', label: 'Moderate Weightage Chapters', class: 'badge-mod' },
    { key: 'Low', label: 'Low Weightage Chapters', class: 'badge-low' }
  ];

  weightLevels.forEach(({ key, label, class: badgeClass }) => {
    const chapters = subjectData[key];
    if (!chapters || chapters.length === 0) return;

    html += `
      <div class="weightage-group">
        <div class="weightage-header ${badgeClass}">
          <span>●</span> ${label}
        </div>
    `;

    chapters.forEach((chapter) => {
      const saved = userProgress[chapter.id] || { completed: false, subtopics: {} };
      const isChapterComplete = saved.completed;

      html += `
        <div class="chapter-accordion" data-chapter-id="${chapter.id}">
          <div class="chapter-header">
            <div class="chapter-title-group">
              <input type="checkbox" class="chapter-checkbox" data-id="${chapter.id}" ${isChapterComplete ? 'checked' : ''} />
              <span class="chapter-title ${isChapterComplete ? 'completed' : ''}">${chapter.name}</span>
            </div>
            <span class="toggle-arrow">▼</span>
          </div>
          <ul class="subtopics-list">
      `;

      chapter.subtopics.forEach((subtopic, idx) => {
        const isSubCompleted = saved.subtopics && saved.subtopics[idx];
        html += `
          <li class="subtopic-item">
            <input type="checkbox" class="subtopic-checkbox" data-chapter-id="${chapter.id}" data-sub-idx="${idx}" ${isSubCompleted ? 'checked' : ''} />
            <span class="subtopic-text ${isSubCompleted ? 'completed' : ''}">${subtopic}</span>
          </li>
        `;
      });

      html += `
          </ul>
        </div>
      `;
    });

    html += `</div>`;
  });

  syllabusView.innerHTML = html;
}

// --- Event Listeners ---

// Subject Tab Switching
tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentSubject = btn.dataset.subject;
    renderSyllabus();
  });
});

// Accordion & Checkbox Interactions
syllabusView.addEventListener('click', (e) => {
  // 1. Accordion Toggle
  const header = e.target.closest('.chapter-header');
  if (header && !e.target.classList.contains('chapter-checkbox')) {
    const accordion = header.parentElement;
    accordion.classList.toggle('open');
    return;
  }

  // 2. Full Chapter Checkbox Toggle
  if (e.target.classList.contains('chapter-checkbox')) {
    e.stopPropagation();
    const chapterId = e.target.dataset.id;
    const isChecked = e.target.checked;

    if (!userProgress[chapterId]) {
      userProgress[chapterId] = { completed: false, subtopics: {} };
    }

    userProgress[chapterId].completed = isChecked;

    // Find all subtopics for this chapter and sync
    let targetChapter = null;
    ['High', 'Moderate', 'Low'].forEach((w) => {
      const found = syllabusData[currentSubject][w].find((c) => c.id === chapterId);
      if (found) targetChapter = found;
    });

    if (targetChapter) {
      targetChapter.subtopics.forEach((_, idx) => {
        userProgress[chapterId].subtopics[idx] = isChecked;
      });
    }

    saveAndRefresh();
    return;
  }

  // 3. Subtopic Checkbox Toggle
  if (e.target.classList.contains('subtopic-checkbox')) {
    const chapterId = e.target.dataset.chapterId;
    const subIdx = e.target.dataset.subIdx;
    const isChecked = e.target.checked;

    if (!userProgress[chapterId]) {
      userProgress[chapterId] = { completed: false, subtopics: {} };
    }

    userProgress[chapterId].subtopics[subIdx] = isChecked;

    // If all subtopics completed, mark chapter complete
    let targetChapter = null;
    ['High', 'Moderate', 'Low'].forEach((w) => {
      const found = syllabusData[currentSubject][w].find((c) => c.id === chapterId);
      if (found) targetChapter = found;
    });

    if (targetChapter) {
      const allDone = targetChapter.subtopics.every((_, idx) => userProgress[chapterId].subtopics[idx]);
      userProgress[chapterId].completed = allDone;
    }

    saveAndRefresh();
  }
});

function saveAndRefresh() {
  localStorage.setItem('jee_tracker_progress', JSON.stringify(userProgress));
  renderSyllabus();
  updateOverallProgress();
  updateCountdownAndPace();
}

// Date Picker
if (targetDate) {
  targetDateInput.value = targetDate;
}

targetDateInput.addEventListener('change', (e) => {
  targetDate = e.target.value;
  localStorage.setItem('jee_target_date', targetDate);
  updateCountdownAndPace();
});

// Initialize
setInterval(updateCountdownAndPace, 1000);
renderSyllabus();
updateOverallProgress();
updateCountdownAndPace();
