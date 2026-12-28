// Edit announcements, fee values, per-subject mock-routine rows and quiz questions here.
// Add notices at the bottom; set active to false to hide one.
window.IONIQ_TEACHER_SETTINGS = {
  announcements: [
    {
      category: 'Admissions',
      title: 'Admissions open',
      message: 'Contact the academy to ask about current batches.',
      active: true
    }
  ],
  fees: [
    { level: 'IGCSE / O Level', value: '4,000 BDT (Chemistry)' },
    { level: 'AS Level', value: '4,500 BDT (Chemistry)' },
    { level: 'A2 Level', value: '5,000 BDT (Chemistry)' }
  ],
  mockRoutines: {
    chemistry: [
      { date: 'To be announced', day: 'To be announced', paper: 'To be announced', time: 'To be announced' }
    ],
    physics: [
      { date: 'To be announced', day: 'To be announced', paper: 'To be announced', time: 'To be announced' }
    ],
    mathematics: [
      { date: 'To be announced', day: 'To be announced', paper: 'To be announced', time: 'To be announced' }
    ],
    biology: [
      { date: 'To be announced', day: 'To be announced', paper: 'To be announced', time: 'To be announced' }
    ]
  },
  videos: {
    chemistry: [
      {
        title: 'Exothermic vs Endothermic Reactions',
        duration: '2:33',
        src: '../../../assets/videos/exothermic-endothermic.mp4',
        poster: '../../../assets/img/videos/exothermic-endothermic.jpg'
      },
      {
        title: 'Mass Spectrometry',
        duration: '2:18',
        src: '../../../assets/videos/mass-spectrometry.mp4',
        poster: '../../../assets/img/videos/mass-spectrometry.jpg'
      },
      {
        title: 'Maxwell-Boltzmann Distribution Curve',
        duration: '3:00',
        src: '../../../assets/videos/maxwell-boltzmann.mp4',
        poster: '../../../assets/img/videos/maxwell-boltzmann.jpg'
      },
      {
        title: 'Sn1 and Sn2',
        duration: '3:20',
        src: '../../../assets/videos/sn1-and-sn2.mp4',
        poster: '../../../assets/img/videos/sn1-and-sn2.jpg'
      },
      {
        title: '7 Essential Organic Reactions',
        duration: '1:46',
        src: '../../../assets/videos/7-organic-reactions.mp4',
        poster: '../../../assets/img/videos/7-organic-reactions.jpg'
      }
    ]
  },
  quizzes: {
    chemistry: [
      {
        question: 'Which number identifies an element?',
        options: ['The number of neutrons', 'The number of protons', 'The number of shells', 'The total number of particles'],
        answer: 'B',
        explanation: 'An element is defined by its proton number, also called its atomic number.'
      },
      {
        question: 'What happens to electrons when a covalent bond forms?',
        options: ['They are shared between atoms', 'They disappear', 'They become protons', 'They move into the nucleus'],
        answer: 'A',
        explanation: 'A covalent bond is formed when atoms share a pair of electrons.'
      },
      {
        question: 'A solution has pH 3. What is it?',
        options: ['Neutral', 'Acidic', 'Alkaline', 'A pure element'],
        answer: 'B',
        explanation: 'A pH below 7 is acidic.'
      },
      {
        question: 'What is the chemical formula for table salt?',
        options: ['NaCl', 'H2O', 'CO2', 'O2'],
        answer: 'A',
        explanation: 'Table salt is sodium chloride, with the formula NaCl.'
      },
      {
        question: 'What is true of atoms of the same element in different isotopes?',
        options: ['They have different proton numbers', 'They have the same number of neutrons', 'They have the same proton number but different neutron numbers', 'They have no electrons'],
        answer: 'C',
        explanation: 'Isotopes share the same proton number but have different numbers of neutrons.'
      },
      {
        question: 'How does a catalyst affect a chemical reaction?',
        options: ['It raises the activation energy', 'It lowers the activation energy', 'It is used up completely', 'It changes the products into elements'],
        answer: 'B',
        explanation: 'A catalyst provides a pathway with lower activation energy and is not used up overall.'
      },
      {
        question: 'What are the usual products when an acid reacts with an alkali?',
        options: ['Oxygen and hydrogen', 'A metal and water', 'Salt and water', 'Carbon and oxygen'],
        answer: 'C',
        explanation: 'Neutralisation between an acid and an alkali produces a salt and water.'
      },
      {
        question: 'Why can an ionic compound conduct electricity when molten?',
        options: ['Its ions are free to move', 'Its atoms gain extra protons', 'Its electrons stop moving', 'It contains no charged particles'],
        answer: 'A',
        explanation: 'In a molten ionic compound, mobile ions carry electric charge.'
      },
      {
        question: 'What happens during an exothermic reaction?',
        options: ['Energy is taken in from the surroundings', 'No energy is transferred', 'The temperature must always fall', 'Energy is transferred to the surroundings'],
        answer: 'D',
        explanation: 'An exothermic reaction transfers energy to its surroundings, often warming them.'
      },
      {
        question: 'How do you calculate the amount of substance in moles from mass?',
        options: ['Moles = mass x Mr', 'Moles = mass / Mr', 'Moles = Mr / mass', 'Moles = mass + Mr'],
        answer: 'B',
        explanation: 'The amount in moles is the mass divided by the relative formula mass, Mr.'
      }
    ],
    physics: [
      {
        question: 'How is average speed calculated?',
        options: ['Distance travelled / time taken', 'Time taken / distance travelled', 'Distance travelled x time taken', 'Mass / volume'],
        answer: 'A',
        explanation: 'Average speed equals the total distance travelled divided by the time taken.'
      },
      {
        question: 'What is the SI unit of force?',
        options: ['Joule', 'Watt', 'Newton', 'Pascal'],
        answer: 'C',
        explanation: 'Force is measured in newtons, symbol N.'
      },
      {
        question: 'Which unit is used for acceleration?',
        options: ['m/s', 'kg/m³', 'm/s²', 'N/m'],
        answer: 'C',
        explanation: 'Acceleration is change in velocity per unit time, measured in metres per second squared.'
      },
      {
        question: 'In a series circuit, what is the same through each component?',
        options: ['The current', 'The resistance', 'The power', 'The energy stored'],
        answer: 'A',
        explanation: 'In a series circuit there is one path, so the current is the same through each component.'
      },
      {
        question: 'Which statement describes conservation of energy?',
        options: ['Energy is destroyed by friction', 'Energy can be created from nothing', 'Only moving objects have energy', 'Energy is transferred or transformed, not created or destroyed'],
        answer: 'D',
        explanation: 'Energy can change form or be transferred, but the total amount is conserved.'
      },
      {
        question: 'A wave has a period of 0.25 seconds. What is its frequency?',
        options: ['0.25 Hz', '4 Hz', '25 Hz', '250 Hz'],
        answer: 'B',
        explanation: 'Frequency is 1 divided by period, so 1 / 0.25 s = 4 Hz.'
      },
      {
        question: 'How is density calculated?',
        options: ['Volume / mass', 'Mass x volume', 'Mass / volume', 'Mass + volume'],
        answer: 'C',
        explanation: 'Density is mass per unit volume.'
      },
      {
        question: 'Which type of wave can travel through a vacuum?',
        options: ['Sound wave', 'Light wave', 'Water wave', 'Seismic wave'],
        answer: 'B',
        explanation: 'Light is an electromagnetic wave and does not need a material medium.'
      },
      {
        question: 'Newton’s third law says that interacting objects exert:',
        options: ['Equal forces in the same direction on one object', 'A force only on the lighter object', 'Forces that cancel because they act on one object', 'Equal and opposite forces on each other'],
        answer: 'D',
        explanation: 'The paired forces are equal in size, opposite in direction, and act on different objects.'
      },
      {
        question: 'How is pressure on a surface calculated?',
        options: ['Force / area', 'Area / force', 'Force x area', 'Mass / area'],
        answer: 'A',
        explanation: 'Pressure is the normal force divided by the area over which it acts.'
      }
    ],
    mathematics: [
      {
        question: 'Solve 3x - 5 = 10.',
        options: ['3', '4', '5', '15'],
        answer: 'C',
        explanation: 'Add 5 to get 3x = 15, then divide by 3 to get x = 5.'
      },
      {
        question: 'What is 0.75 as a fraction in its simplest form?',
        options: ['1/4', '3/4', '7/5', '75/10'],
        answer: 'B',
        explanation: '0.75 = 75/100, which simplifies to 3/4.'
      },
      {
        question: 'What is the sum of the interior angles of a triangle?',
        options: ['90 degrees', '120 degrees', '360 degrees', '180 degrees'],
        answer: 'D',
        explanation: 'The interior angles of every triangle sum to 180 degrees.'
      },
      {
        question: 'What is the area of a rectangle 7 cm long and 4 cm wide?',
        options: ['28 cm²', '22 cm²', '11 cm²', '14 cm²'],
        answer: 'A',
        explanation: 'Area = length x width = 7 x 4 = 28 cm².'
      },
      {
        question: 'What is the gradient of the line through (1, 2) and (3, 6)?',
        options: ['1', '2', '3', '4'],
        answer: 'B',
        explanation: 'Gradient = change in y / change in x = (6 - 2) / (3 - 1) = 2.'
      },
      {
        question: 'A right triangle has shorter sides 6 and 8. What is its hypotenuse?',
        options: ['9', '12', '10', '14'],
        answer: 'C',
        explanation: 'By Pythagoras, the hypotenuse is sqrt(6^2 + 8^2) = sqrt(100) = 10.'
      },
      {
        question: 'A fair six-sided die is rolled. What is the probability of an even number?',
        options: ['1/2', '1/3', '2/3', '1/6'],
        answer: 'A',
        explanation: 'There are three even outcomes out of six, so the probability is 3/6 = 1/2.'
      },
      {
        question: 'If x² = 49 and x is real, which values can x have?',
        options: ['7 only', '-7 only', '0 and 7', '7 and -7'],
        answer: 'D',
        explanation: 'Both 7² and (-7)² equal 49.'
      },
      {
        question: 'What is 20% of 150?',
        options: ['15', '30', '75', '120'],
        answer: 'B',
        explanation: '20% = 0.2, and 0.2 x 150 = 30.'
      },
      {
        question: 'Where is the vertex of the graph y = x²?',
        options: ['(1, 0)', '(0, 1)', '(0, 0)', '(-1, 1)'],
        answer: 'C',
        explanation: 'The parabola y = x² has its minimum point, or vertex, at (0, 0).'
      }
    ],
    biology: [
      {
        question: 'What is one main function of the cell membrane?',
        options: ['To control movement of substances into and out of the cell', 'To make all the cell’s proteins', 'To store the cell’s chromosomes', 'To release energy from food'],
        answer: 'A',
        explanation: 'The cell membrane is selectively permeable and helps regulate exchange with the surroundings.'
      },
      {
        question: 'Which organelle is a major site of aerobic respiration?',
        options: ['Ribosome', 'Vacuole', 'Cell wall', 'Mitochondrion'],
        answer: 'D',
        explanation: 'Mitochondria are a major site of aerobic respiration in eukaryotic cells.'
      },
      {
        question: 'Which raw materials are used in photosynthesis?',
        options: ['Oxygen and glucose', 'Carbon dioxide and water', 'Nitrogen and oxygen', 'Protein and mineral salts'],
        answer: 'B',
        explanation: 'Plants use carbon dioxide and water, with light energy, to make sugars during photosynthesis.'
      },
      {
        question: 'What does DNA mainly carry?',
        options: ['Energy for muscle contraction', 'Oxygen for respiration', 'Genetic information', 'Digestive enzymes'],
        answer: 'C',
        explanation: 'DNA stores genetic information used in the development and functioning of organisms.'
      },
      {
        question: 'What is a key role of red blood cells?',
        options: ['Transporting oxygen using haemoglobin', 'Producing bile', 'Digesting starch', 'Making antibodies in the lungs'],
        answer: 'A',
        explanation: 'Haemoglobin in red blood cells binds and transports oxygen.'
      },
      {
        question: 'What is an enzyme?',
        options: ['A type of blood cell', 'A biological catalyst', 'A stored form of genetic information', 'A mineral ion'],
        answer: 'B',
        explanation: 'Enzymes are biological catalysts that speed up reactions by lowering activation energy.'
      },
      {
        question: 'Where does gas exchange take place in human lungs?',
        options: ['The trachea', 'The diaphragm', 'The alveoli', 'The ribs'],
        answer: 'C',
        explanation: 'Alveoli provide a large, thin surface where oxygen and carbon dioxide diffuse.'
      },
      {
        question: 'What is osmosis?',
        options: ['Movement of oxygen using energy', 'Breakdown of glucose without enzymes', 'Movement of particles from low to high concentration using ATP', 'Net movement of water through a partially permeable membrane from a dilute to a more concentrated solution'],
        answer: 'D',
        explanation: 'Osmosis is the net movement of water across a partially permeable membrane down its water potential gradient.'
      },
      {
        question: 'What does an ecosystem include?',
        options: ['Only the animals in an area', 'Organisms and their physical environment', 'Only plants and fungi', 'One population of a single species'],
        answer: 'B',
        explanation: 'An ecosystem includes a community of organisms and the non-living environment with which they interact.'
      },
      {
        question: 'Natural selection makes an inherited advantageous trait more common when its carriers:',
        options: ['Are more likely to survive and reproduce', 'Choose to change their genes', 'Stop competing for resources', 'Always become a new species immediately'],
        answer: 'A',
        explanation: 'Individuals with advantageous inherited traits tend to leave more offspring, so those traits can become more common.'
      }
    ]
  }
};
