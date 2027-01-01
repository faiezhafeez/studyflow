export const SUBJECTS = ['Biology', 'Physics', 'English', 'Mathematics', 'Computer Science'];

export const SUBJECT_DOT = {
  Biology: 'bg-emerald-500',
  Physics: 'bg-indigo-500',
  English: 'bg-amber-500',
  Mathematics: 'bg-slate-400',
  'Computer Science': 'bg-indigo-400',
};

export const topics = [
  {
    slug: 'photosynthesis',
    subject: 'Biology',
    title: 'Photosynthesis: How Plants Make Food',
    dek: 'A plain-language tour of how leaves turn sunlight, water and carbon dioxide into sugar.',
    readingMinutes: 4,
    level: 'Foundation',
    sections: [
      {
        id: 'the-big-idea',
        heading: 'The big idea',
        paragraphs: [
          'Plants are solar-powered chemists. Using energy from sunlight, they build sugars from carbon dioxide and water. The process releases oxygen as a by-product. Nearly every food chain on Earth starts here.',
          'Chlorophyll, the green pigment inside chloroplasts, absorbs mainly red and blue light and reflects green. That reflected light is why leaves look green to us.',
        ],
      },
      {
        id: 'two-linked-stages',
        heading: 'Two linked stages',
        paragraphs: [
          'The light-dependent reactions happen in the thylakoid membranes. Light energy splits water molecules, releases oxygen, and stores energy in ATP and NADPH. These molecules are short-lived carriers, not the final product.',
          'The Calvin cycle takes place in the stroma. It uses ATP and NADPH to fix carbon dioxide into a three-carbon sugar. No light is needed directly, but the cycle depends on the first stage for its energy supply.',
        ],
      },
      {
        id: 'what-changes-the-rate',
        heading: 'What changes the rate',
        paragraphs: [
          'Three factors limit how fast photosynthesis runs: light intensity, carbon dioxide concentration and temperature. Raise a limiting factor and the rate rises until another factor becomes the bottleneck.',
          'At very high temperatures, enzymes in the Calvin cycle lose shape and the rate falls. This explains why many crops close their leaf pores in the midday heat to save water.',
        ],
      },
    ],
    quiz: [
      {
        id: 'p1',
        question: 'Which gas do plants take in during photosynthesis?',
        options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'],
        answer: 1,
        explanation:
          'Plants take in carbon dioxide through small pores called stomata and release oxygen as a by-product.',
      },
      {
        id: 'p2',
        question: 'Where in the leaf do the light-dependent reactions take place?',
        options: ['Stroma', 'Thylakoid membranes', 'Cell wall', 'Mitochondria'],
        answer: 1,
        explanation:
          'Thylakoid membranes hold chlorophyll and the proteins that capture light energy.',
      },
      {
        id: 'p3',
        question: 'A plant is given more light, but the rate of photosynthesis stops rising. What is the most likely reason?',
        options: [
          'Another factor, such as carbon dioxide, is now limiting',
          'The plant has stopped making chlorophyll',
          'Light now damages the enzymes',
          'The plant no longer needs sugar',
        ],
        answer: 0,
        explanation:
          'When one factor is no longer limiting, another takes over as the bottleneck. Adding more light cannot help until carbon dioxide or temperature is raised.',
      },
    ],
  },
  {
    slug: 'cell-structure',
    subject: 'Biology',
    title: 'The Cell: Structure and Function',
    dek: 'Why the cell is called the basic unit of life, and what each of its main parts does.',
    readingMinutes: 4,
    level: 'Foundation',
    sections: [
      {
        id: 'basic-unit-of-life',
        heading: 'The basic unit of life',
        paragraphs: [
          'Every living thing is built from cells. Some organisms are a single cell; others, like humans, are made of trillions working together. A cell is the smallest unit that can carry out all the processes we call life.',
          'All cells share three basics: a plasma membrane that controls what enters and leaves, cytoplasm where reactions happen, and genetic material called DNA that carries instructions for building proteins.',
        ],
      },
      {
        id: 'control-and-power',
        heading: 'Control and power',
        paragraphs: [
          'The nucleus stores most of the cell\u2019s DNA and acts as its control centre. Pores in the nuclear envelope let messages move between the nucleus and the cytoplasm.',
          'Mitochondria release energy from glucose in a process called cellular respiration. They are often called the powerhouse of the cell, and cells that do heavy work, such as muscle cells, contain many of them.',
        ],
      },
      {
        id: 'making-and-moving-proteins',
        heading: 'Making and moving proteins',
        paragraphs: [
          'Ribosomes build proteins by following instructions copied from DNA. Some float freely in the cytoplasm; others sit on the rough endoplasmic reticulum, a folded membrane that helps fold and transport new proteins.',
          'The Golgi apparatus packages and sorts these proteins for delivery. Plant cells also have chloroplasts for photosynthesis and a rigid cell wall for support, which animal cells do not have.',
        ],
      },
    ],
    quiz: [
      {
        id: 'c1',
        question: 'Which organelle releases energy from glucose?',
        options: ['Nucleus', 'Ribosome', 'Mitochondrion', 'Golgi apparatus'],
        answer: 2,
        explanation:
          'Mitochondria carry out cellular respiration, releasing energy that the cell can use.',
      },
      {
        id: 'c2',
        question: 'What is the main job of the nucleus?',
        options: [
          'It stores DNA and controls the cell\u2019s activities',
          'It builds sugars from sunlight',
          'It breaks down waste',
          'It keeps the cell rigid',
        ],
        answer: 0,
        explanation:
          'The nucleus holds most of the cell\u2019s DNA and directs its activities through the instructions stored there.',
      },
      {
        id: 'c3',
        question: 'Which two structures are found in plant cells but not in animal cells?',
        options: [
          'Nucleus and cytoplasm',
          'Chloroplasts and cell wall',
          'Ribosomes and membrane',
          'Mitochondria and Golgi apparatus',
        ],
        answer: 1,
        explanation:
          'Plant cells have chloroplasts for photosynthesis and a rigid cell wall for support. Animal cells have neither.',
      },
    ],
  },
  {
    slug: 'newtons-laws',
    subject: 'Physics',
    title: 'Newton\u2019s Three Laws of Motion',
    dek: 'Three simple rules that explain why a ball rolls, a bus lurches and a rocket lifts off.',
    readingMinutes: 5,
    level: 'Foundation',
    sections: [
      {
        id: 'first-law',
        heading: 'First law: objects resist change',
        paragraphs: [
          'An object at rest stays at rest, and an object moving at a constant speed in a straight line keeps moving, unless a net force acts on it. This tendency to resist change in motion is called inertia.',
          'Inertia explains why you lurch forward when a bus stops suddenly: your body keeps moving even though the bus has stopped. Seat belts and headrests exist because of this law.',
        ],
      },
      {
        id: 'second-law',
        heading: 'Second law: force, mass and acceleration',
        paragraphs: [
          'The net force on an object equals its mass multiplied by its acceleration. In symbols, F = ma. The same force produces a bigger acceleration on a lighter object and a smaller one on a heavier object.',
          'This is why an empty shopping trolley is easier to push than a full one, and why a loaded truck needs a longer distance to stop than a small car.',
        ],
      },
      {
        id: 'third-law',
        heading: 'Third law: every push has a push back',
        paragraphs: [
          'For every action force, there is an equal and opposite reaction force. Forces always come in pairs, and each one acts on a different object.',
          'When you walk, your foot pushes backwards on the ground, and the ground pushes you forwards. A rocket works the same way: it throws hot gas backwards so the rocket is pushed forwards.',
        ],
      },
    ],
    quiz: [
      {
        id: 'n1',
        question: 'Why do you lurch forward when a bus stops suddenly?',
        options: [
          'The bus pushes you forward',
          'Your body keeps moving because of inertia',
          'Gravity pulls you forward',
          'Air pressure pushes from behind',
        ],
        answer: 1,
        explanation:
          'First law: your body keeps moving forward even after the bus slows down. Inertia is the tendency to resist a change in motion.',
      },
      {
        id: 'n2',
        question: 'A force of 20 N acts on a 5 kg mass. What is its acceleration?',
        options: ['2 m/s\u00B2', '4 m/s\u00B2', '25 m/s\u00B2', '100 m/s\u00B2'],
        answer: 1,
        explanation: 'Using F = ma, acceleration a = F \u00F7 m = 20 \u00F7 5 = 4 m/s\u00B2.',
      },
      {
        id: 'n3',
        question: 'When you push a wall, the wall pushes back with an equal and opposite force. Which law is this?',
        options: ['First law', 'Second law', 'Third law', 'Law of gravitation'],
        answer: 2,
        explanation:
          'The third law says that every action force has an equal and opposite reaction force.',
      },
    ],
  },
  {
    slug: 'clear-paragraph',
    subject: 'English',
    title: 'Building a Clear Paragraph',
    dek: 'A practical pattern for paragraphs that stay on one idea and read smoothly.',
    readingMinutes: 3,
    level: 'Foundation',
    sections: [
      {
        id: 'one-idea',
        heading: 'One paragraph, one idea',
        paragraphs: [
          'A clear paragraph develops a single main idea. The topic sentence usually comes first and tells the reader what the paragraph is about. Every other sentence should support, explain or give an example of that idea.',
          'If you find yourself moving to a new idea, start a new paragraph. Short, focused paragraphs are easier to read than one long block of mixed thoughts.',
        ],
      },
      {
        id: 'support-with-details',
        heading: 'Support with details',
        paragraphs: [
          'After the topic sentence, add two or three supporting sentences. Use facts, reasons or examples. For instance, instead of writing \u201CExercise is good\u201D, write \u201CThirty minutes of walking a day can improve sleep and mood.\u201D',
          'Specific details make writing believable. General words such as good, bad or many are weak on their own. Replace them with clear facts or examples.',
        ],
      },
      {
        id: 'close-and-connect',
        heading: 'Close and connect',
        paragraphs: [
          'End the paragraph with a closing sentence that wraps up the idea, or with a bridge that leads into the next paragraph. Words like \u201Chowever\u201D, \u201Cas a result\u201D and \u201Cfor example\u201D help show how ideas are linked.',
          'Read the paragraph aloud when you finish. If a sentence feels out of place, cut it or move it. Clear writing is mostly careful editing.',
        ],
      },
    ],
    quiz: [
      {
        id: 'e1',
        question: 'What is the job of a topic sentence?',
        options: [
          'It gives the main idea of the paragraph',
          'It gives a list of references',
          'It ends the paragraph',
          'It replaces examples',
        ],
        answer: 0,
        explanation:
          'The topic sentence tells the reader what the paragraph is about. The rest of the paragraph supports it.',
      },
      {
        id: 'e2',
        question: 'Which sentence is the most specific and useful as support?',
        options: [
          'Exercise is good.',
          'Many people like sport.',
          'Thirty minutes of walking a day can improve sleep and mood.',
          'Health is important.',
        ],
        answer: 2,
        explanation:
          'Specific details such as a time and a clear benefit make the point believable. The other options are too general.',
      },
      {
        id: 'e3',
        question: 'Which word best shows a contrast between two ideas?',
        options: ['Also', 'However', 'For example', 'Therefore'],
        answer: 1,
        explanation:
          'However signals a contrast. Also adds an idea, for example gives an example, and therefore shows a result.',
      },
    ],
  },
  {
    slug: 'percentages',
    subject: 'Mathematics',
    title: 'Percentages Without the Panic',
    dek: 'Turn any percentage problem into one simple question: percent of what?',
    readingMinutes: 4,
    level: 'Foundation',
    sections: [
      {
        id: 'out-of-100',
        heading: 'Percent means \u201Cout of 100\u201D',
        paragraphs: [
          'The word percent means \u201Cper hundred\u201D. So 25% is 25 out of 100, or the fraction 25/100. Converting percentages to fractions or decimals is often the easiest first step.',
          'To turn a percentage into a decimal, divide by 100. For example, 40% = 0.40. To go back, multiply by 100.',
        ],
      },
      {
        id: 'percentage-of-a-number',
        heading: 'Finding a percentage of a number',
        paragraphs: [
          'To find a percentage of an amount, change the percentage to a decimal and multiply. For example, 15% of 200 = 0.15 \u00D7 200 = 30.',
          'Some percentages are easy to do mentally. 10% is one tenth, so 10% of 80 is 8. 5% is half of that, which is 4. Use these to check your answers quickly.',
        ],
      },
      {
        id: 'real-life',
        heading: 'Percentages in real life',
        paragraphs: [
          'If a jacket costs Rs 2,000 and is discounted by 20%, the discount is 0.20 \u00D7 2000 = Rs 400, so the sale price is Rs 1,600.',
          'When a value increases from 40 to 50, the increase is 10 out of the original 40, which is 10/40 = 25%. Always divide by the original value when finding a percentage change.',
        ],
      },
    ],
    quiz: [
      {
        id: 'm1',
        question: 'What is 10% of 250?',
        options: ['2.5', '25', '50', '250'],
        answer: 1,
        explanation: '10% means one tenth, and 250 \u00F7 10 = 25.',
      },
      {
        id: 'm2',
        question: 'A book costs Rs 800 and is discounted by 25%. What is the sale price?',
        options: ['Rs 200', 'Rs 600', 'Rs 750', 'Rs 1,000'],
        answer: 1,
        explanation:
          'Discount = 25% of 800 = 200. Sale price = 800 \u2212 200 = Rs 600.',
      },
      {
        id: 'm3',
        question: 'A value grows from 40 to 50. What is the percentage increase?',
        options: ['10%', '20%', '25%', '40%'],
        answer: 2,
        explanation:
          'The increase is 10. Divide by the original value: 10/40 = 0.25 = 25%.',
      },
    ],
  },
  {
    slug: 'how-the-internet-works',
    subject: 'Computer Science',
    title: 'How a Web Page Reaches Your Screen',
    dek: 'From a typed address to pixels on screen: the short version of a long journey.',
    readingMinutes: 5,
    level: 'Foundation',
    sections: [
      {
        id: 'names-and-numbers',
        heading: 'Names and numbers',
        paragraphs: [
          'Every device on the internet has an address called an IP address, a string of numbers such as 203.0.113.7. Because numbers are hard to remember, we use domain names such as example.com.',
          'When you type an address, a system called DNS looks up the name and returns the matching IP address, much like a phone book.',
        ],
      },
      {
        id: 'journey-of-a-request',
        heading: 'The journey of a request',
        paragraphs: [
          'Your browser sends a request to the server using a set of rules called HTTP. The request travels through several networks and routers, each one forwarding it nearer to its destination.',
          'Large files and web pages are broken into small packets. Packets can take different paths, and they are put back in order when they reach the other end.',
        ],
      },
      {
        id: 'answer-comes-back',
        heading: 'The answer comes back',
        paragraphs: [
          'The server replies with a status code and the content. A code like 200 means success, 404 means the page was not found, and 500 means the server had a problem.',
          'Your browser then reads the HTML, loads stylesheets, images and scripts, and draws the finished page on your screen. A secure connection uses HTTPS, which encrypts the data in both directions.',
        ],
      },
    ],
    quiz: [
      {
        id: 'i1',
        question: 'What does DNS do?',
        options: [
          'Encrypts your web traffic',
          'Finds the IP address for a domain name',
          'Stores your browser history',
          'Draws the web page',
        ],
        answer: 1,
        explanation:
          'DNS turns a name people can remember, such as example.com, into the numeric IP address of the server.',
      },
      {
        id: 'i2',
        question: 'What does a 404 status code mean?',
        options: [
          'The page loaded correctly',
          'The server crashed',
          'The page was not found',
          'The connection is encrypted',
        ],
        answer: 2,
        explanation:
          'A 404 code means the server could not find the page you asked for. A 200 code means success.',
      },
      {
        id: 'i3',
        question: 'What does HTTPS add to a connection?',
        options: [
          'Faster downloads',
          'Encryption of data in both directions',
          'More storage on the server',
          'Automatic translation',
        ],
        answer: 1,
        explanation:
          'HTTPS encrypts the data sent between your browser and the server, so others cannot easily read or change it.',
      },
    ],
  },
];

export function getTopic(slug) {
  return topics.find((topic) => topic.slug === slug);
}
