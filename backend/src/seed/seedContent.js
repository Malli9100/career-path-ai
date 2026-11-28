// Curated Learning Materials & Mock Interviews seed templates

export const TOPIC_YOUTUBE_RESOURCES = {
  // Java & Programming
  'collections-framework': {
    url: 'https://www.youtube.com/watch?v=viTHc_4XfCA',
    title: 'Java Collections Framework Complete Tutorial',
    channel: 'Telusko',
  },
  'core-java': {
    url: 'https://www.youtube.com/watch?v=eIrMbAQSU34',
    title: 'Java Tutorial for Beginners (Full Course)',
    channel: 'Programming with Mosh',
  },
  'oop-concepts': {
    url: 'https://www.youtube.com/watch?v=pTB0EiLXUC8',
    title: 'Object Oriented Programming (OOP) in Java',
    channel: 'freeCodeCamp.org',
  },
  'dsa': {
    url: 'https://www.youtube.com/watch?v=8hly31xKli0',
    title: 'Data Structures and Algorithms in Java Full Course',
    channel: 'freeCodeCamp.org',
  },
  'exception-handling': {
    url: 'https://www.youtube.com/watch?v=1XAfapkNyjk',
    title: 'Java Exception Handling Tutorial with Examples',
    channel: 'Telusko',
  },
  'sql': {
    url: 'https://www.youtube.com/watch?v=HXV3zeRR3h4',
    title: 'SQL Tutorial - Full Database Course for Beginners',
    channel: 'freeCodeCamp.org',
  },
  'java-interview-concepts': {
    url: 'https://www.youtube.com/watch?v=mQmsRkL_sYg',
    title: 'Top Java Interview Questions and Answers',
    channel: 'Java Guides',
  },

  // Python
  'python-core': {
    url: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc',
    title: 'Python Tutorial for Beginners - Full Course',
    channel: 'Programming with Mosh',
  },
  'python-ds': {
    url: 'https://www.youtube.com/watch?v=R-HLU9Fl5ug',
    title: 'Python Data Structures & Collections Complete Guide',
    channel: 'Corey Schafer',
  },
  'python-oop': {
    url: 'https://www.youtube.com/watch?v=ZDa-Z5JzLYM',
    title: 'Python OOP Tutorials - Classes and Instances',
    channel: 'Corey Schafer',
  },

  // Frontend & React
  'html-css': {
    url: 'https://www.youtube.com/watch?v=G3e-cpL7ofc',
    title: 'HTML & CSS Full Course for Beginners',
    channel: 'SuperSimpleDev',
  },
  'js-core': {
    url: 'https://www.youtube.com/watch?v=PkZNo7MFNFg',
    title: 'Learn JavaScript - Full Course for Beginners',
    channel: 'freeCodeCamp.org',
  },
  'react-hooks': {
    url: 'https://www.youtube.com/watch?v=TNhaISOUy6Q',
    title: 'React Hooks Course - Learn React Hooks in Depth',
    channel: 'PedroTech',
  },
  'react-basics': {
    url: 'https://www.youtube.com/watch?v=bMknfKXIFA8',
    title: 'React Course - Beginner to Pro',
    channel: 'freeCodeCamp.org',
  },

  // Backend & System Design
  'rest-http': {
    url: 'https://www.youtube.com/watch?v=-MTSQjw5DrM',
    title: 'REST API Concepts and Examples',
    channel: 'Web Dev Simplified',
  },
  'auth-security': {
    url: 'https://www.youtube.com/watch?v=7Q17ubqL20o',
    title: 'JWT Authentication Tutorial with Node.js',
    channel: 'Web Dev Simplified',
  },
  'system-scale': {
    url: 'https://www.youtube.com/watch?v=xpDnVSmNFX0',
    title: 'System Design for Beginners Course',
    channel: 'freeCodeCamp.org',
  },

  // Govt Exams & General Studies
  'indian-polity': {
    url: 'https://www.youtube.com/watch?v=u3g7c6jMflQ',
    title: 'Indian Polity by M. Laxmikanth Complete Summary',
    channel: 'StudyIQ IAS',
  },
  'indian-history': {
    url: 'https://www.youtube.com/watch?v=zHn1UfX-J6Q',
    title: 'Modern Indian History Complete Marathon',
    channel: 'StudyIQ IAS',
  },
  'ap-history': {
    url: 'https://www.youtube.com/watch?v=yY_vD5qLh6c',
    title: 'Andhra Pradesh History Complete APPSC Group 2 Classes',
    channel: 'APPSC Preparation Hub',
  },
  'ap-economy': {
    url: 'https://www.youtube.com/watch?v=N4tL71Yc10M',
    title: 'AP Economy & Socio-Economic Survey APPSC Special',
    channel: 'APPSC Study Academy',
  },
  'general-studies': {
    url: 'https://www.youtube.com/watch?v=8VwQ9fT2aB0',
    title: 'General Studies Complete Science & GK Revision',
    channel: 'Adda247',
  },
  'ssc-quant': {
    url: 'https://www.youtube.com/watch?v=cM3wQk_bB90',
    title: 'Quantitative Aptitude Complete Fast Track for SSC & Banking',
    channel: 'Careerwill',
  },
  'ssc-reasoning': {
    url: 'https://www.youtube.com/watch?v=u6B93_uE4kQ',
    title: 'Reasoning Masterclass Complete Course',
    channel: 'Adda247',
  },
};

export const LEARNING_MATERIALS_BY_SLUG = {
  'java-developer': [
    {
      topicSlug: 'collections-framework',
      title: 'Java Collections Framework Mastery',
      summary:
        'Understand List vs Set vs Map, ArrayList vs LinkedList, and internal HashMap mechanics for fast problem solving and interviews.',
      content: `What is the Java Collections Framework?
The Java Collections Framework (JCF) in java.util provides standardized interfaces and high-performance implementations for storing and manipulating groups of objects.

1. List vs Set vs Map:
- List (ArrayList, LinkedList): Ordered collection, allows duplicates, supports index-based access.
- Set (HashSet, LinkedHashSet, TreeSet): Disallows duplicate elements. HashSet is O(1) unordered; LinkedHashSet preserves insertion order; TreeSet keeps elements sorted (O(log n)).
- Map (HashMap, LinkedHashMap, TreeMap, ConcurrentHashMap): Key-value pairs where keys are unique.

2. ArrayList vs LinkedList:
- ArrayList uses a dynamic resizing array: O(1) random access via get(i), amortized O(1) append, O(n) middle insert/remove.
- LinkedList uses a doubly-linked list: O(n) random access, O(1) insert/delete at head/tail or via iterator, higher per-node memory overhead.

3. How HashMap Works Internally:
HashMap computes hash(key.hashCode()) to map a key to a bucket array index. Collisions in a bucket form a linked list—and in Java 8+, when a bucket exceeds 8 nodes (and table capacity >= 64), it converts into a balanced Red-Black Tree for O(log n) worst-case lookup.`,
      realWorldExamples: [
        'E-commerce shopping cart items preserving order with duplicates allowed -> ArrayList.',
        'Tracking unique active user session IDs -> HashSet or ConcurrentHashMap.newKeySet().',
        'In-memory user profile cache keyed by userId -> HashMap / ConcurrentHashMap.',
      ],
      keyTakeaways: [
        'Always program to interfaces (List, Set, Map) rather than concrete classes.',
        'Override both equals() and hashCode() whenever using custom objects as HashMap keys.',
        'Prefer ConcurrentHashMap over Hashtable or synchronizedMap in multithreaded backends.',
      ],
      interviewQuestions: [
        {
          question: 'Why must you override both equals() and hashCode() for HashMap keys?',
          answer:
            'HashMap uses hashCode() to locate the bucket and equals() to match the exact key inside that bucket. If two equal objects have different hashCodes, get() will search the wrong bucket and return null.',
        },
        {
          question: 'When would you pick ArrayList over LinkedList?',
          answer:
            'In 95% of real-world cases ArrayList is faster due to CPU cache locality and O(1) index access, unless you perform frequent deque operations at both ends (where ArrayDeque is even better).',
        },
      ],
      difficulty: 'beginner',
      estimatedMinutes: 12,
    },
    {
      topicSlug: 'core-java',
      title: 'JVM, JRE, JDK & String Immutability',
      summary:
        'Master Java platform architecture, memory areas (Heap, Stack, Metaspace), and why Strings are immutable.',
      content: `JVM vs JRE vs JDK:
- JVM (Java Virtual Machine): Executes compiled .class bytecode and manages garbage collection.
- JRE (Java Runtime Environment): JVM + standard runtime libraries needed to run Java apps.
- JDK (Java Development Kit): JRE + development tools (javac compiler, debugger, javadoc).

String Pool & Immutability:
String literals are interned in the String Constant Pool on the Heap. Because Strings are immutable, multiple references can safely share the same literal without accidental mutation, and String hashCodes can be cached safely.`,
      realWorldExamples: [
        'Database connection URLs and class names passed to Class.forName() stay tamper-proof because Strings are immutable.',
        'Using StringBuilder inside loops instead of "+" avoids creating thousands of temporary String objects.',
      ],
      keyTakeaways: [
        'Use StringBuilder for mutable string concatenation inside loops.',
        '== compares references; .equals() compares content.',
      ],
      interviewQuestions: [
        {
          question: 'What is the difference between String, StringBuilder, and StringBuffer?',
          answer:
            'String is immutable and thread-safe. StringBuilder is mutable and fast (not synchronized). StringBuffer is mutable and thread-safe via synchronized methods.',
        },
      ],
      difficulty: 'beginner',
      estimatedMinutes: 10,
    },
    {
      topicSlug: 'oop-concepts',
      title: 'OOP Pillars: Encapsulation, Polymorphism & Abstraction',
      summary:
        'Learn how Java designs clean, extensible architectures using interfaces, abstract classes, overloading, and overriding.',
      content: `The 4 Pillars of OOP in Java:
1. Encapsulation: Private fields + public/protected getters/setters or domain methods protect invariants.
2. Inheritance: Reuse and specialize behavior via extends (prefer composition when "has-a" fits better than "is-a").
3. Polymorphism: Compile-time (method overloading) vs Runtime (method overriding via dynamic dispatch).
4. Abstraction: Hide implementation details behind interfaces or abstract classes.`,
      realWorldExamples: [
        'PaymentGateway interface with RazorpayGateway and StripeGateway implementations switched seamlessly at runtime.',
      ],
      keyTakeaways: [
        'Favor composition over inheritance for flexible backend services.',
        'Use @Override so the compiler catches signature mismatches.',
      ],
      interviewQuestions: [
        {
          question: 'Can a private or static method be overridden in Java?',
          answer:
            'No. Private methods are invisible to subclasses, and static methods belong to the class (defining the same static method hides it rather than overriding).',
        },
      ],
      difficulty: 'beginner',
      estimatedMinutes: 10,
    },
    {
      topicSlug: 'dsa',
      title: 'Essential Data Structures & Complexity Patterns',
      summary:
        'Big-O analysis, two pointers, sliding window, stacks, queues, trees, and graph traversal essentials.',
      content: `High-Yield Patterns for Interviews:
- Two Pointers & Sliding Window: Solve subarray and sorted-array pair problems in O(n).
- HashMap / HashSet Lookup: Trade O(n) space to drop O(n²) nested loops down to O(n).
- Binary Search: O(log n) on monotonic predicates or sorted arrays.
- Trees & Graphs: BFS uses a Queue for shortest unweighted paths; DFS uses recursion/Stack.`,
      realWorldExamples: [
        'Rate limiters use sliding-window logs or token buckets.',
        'Autocomplete prefixes use Tries; social network friend recommendations use BFS.',
      ],
      keyTakeaways: [
        'Always state Time and Space Complexity after explaining your approach.',
        'Check edge cases: empty input, single element, duplicates, negative values.',
      ],
      interviewQuestions: [
        {
          question: 'How do you detect a cycle in a linked list in O(1) space?',
          answer:
            'Use Floyd’s slow and fast pointers: move slow by 1 and fast by 2; if they meet, a cycle exists.',
        },
      ],
      difficulty: 'intermediate',
      estimatedMinutes: 15,
    },
  ],
  'appsc-group-2': [
    {
      topicSlug: 'indian-polity',
      title: 'Indian Constitution: Fundamental Rights, DPSP & Amendments',
      summary:
        'High-weightage APPSC Group 2 Polity guide covering Articles 12-51A, 73rd/74th Amendments, and Constitutional Bodies.',
      content: `Key Pillars of Indian Polity for APPSC Group 2:
1. Fundamental Rights (Part III, Articles 12–35):
- Right to Equality (Art 14–18), including Abolition of Untouchability (Art 17).
- Right to Freedom (Art 19–22), Protection of Life & Personal Liberty (Art 21).
- Right to Constitutional Remedies (Art 32) — Writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto.

2. Panchayati Raj (73rd Amendment Act, 1992):
- Added Part IX and the 11th Schedule (29 subjects).
- Created a three-tier system with Gram Sabha at the base and 1/3rd women reservation (Art 243D).`,
      realWorldExamples: [
        'Public Interest Litigation (PIL) filed under Article 32 or Article 226 enforces Fundamental Rights for marginalized citizens.',
      ],
      keyTakeaways: [
        'Memorize landmark amendments: 42nd, 44th, 52nd (Anti-defection), 73rd, 74th, 86th, 101st (GST).',
        'Distinguish Fundamental Rights (justiciable) from DPSP (non-justiciable guidelines).',
      ],
      interviewQuestions: [
        {
          question: 'What is the difference between Article 32 and Article 226?',
          answer:
            'Article 32 empowers the Supreme Court to issue writs solely for Fundamental Rights, whereas Article 226 empowers High Courts for both Fundamental Rights and other legal rights.',
        },
      ],
      difficulty: 'beginner',
      estimatedMinutes: 12,
    },
    {
      topicSlug: 'ap-history',
      title: 'Andhra Pradesh History: Satavahanas, Kakatiyas & Freedom Movement',
      summary:
        'Concise AP History notes from ancient Satavahana rule through the 1953 Andhra State formation.',
      content: `High-Scoring AP History Timeline:
- Satavahanas (c. 230 BCE – 220 CE): Founded by Simuka; Gautamiputra Satakarni revived power; Amaravati Stupa flourished.
- Kakatiyas: Ganapatideva and Rani Rudrama Devi consolidated Telugu-speaking regions with Orugallu (Warangal) as capital and built iconic irrigation tanks.
- Freedom Struggle in Andhra: Vandemataram & Home Rule movements; Alluri Sitarama Raju led the Rampa Rebellion (1922–24); Duggirala Gopalakrishnayya led Chirala-Perala movement.
- Separate Andhra State: Potti Sriramulu’s sacrifice led to the creation of Andhra State on Oct 1, 1953 (Kurnool capital, Tanguturi Prakasam as first CM).`,
      realWorldExamples: [
        'Kakatiya chain-tank irrigation models still inspire modern minor irrigation restoration in Andhra & Telangana.',
      ],
      keyTakeaways: [
        'Link rulers to their inscriptions & capitals (Satavahanas -> Dharanikota/Pratishthana; Kakatiyas -> Orugallu).',
        'Remember key dates: Oct 1, 1953 (Andhra State) and Nov 1, 1956 (Andhra Pradesh).',
      ],
      interviewQuestions: [
        {
          question: 'Who led the Rampa Rebellion and why was it fought?',
          answer:
            'Alluri Sitarama Raju led the Rampa Rebellion (1922-1924) to defend tribal communities against oppressive British Madras Forest Act restrictions.',
        },
      ],
      difficulty: 'beginner',
      estimatedMinutes: 14,
    },
    {
      topicSlug: 'ap-economy',
      title: 'Andhra Pradesh Economy: Ports, Polavaram & Sectoral Growth',
      summary:
        'Understand AP’s agricultural transition, aquaculture leadership, coastal industrial corridors, and fiscal indicators.',
      content: `Core Pillars of AP Economy:
- Agriculture & Allied: AP leads India in aquaculture/shrimp production and ranks highly in horticulture (mango, chillies, banana).
- Irrigation & Infrastructure: Polavaram Multi-purpose Project on the Godavari; Visakhapatnam–Chennai Industrial Corridor (VCIC).
- Ports & Blue Economy: Visakhapatnam Port (major port) plus Krishnapatnam, Gangavaram, and Kakinada ports along a ~974 km coastline.`,
      realWorldExamples: [
        'Coastal port-led industrialization around Visakhapatnam and Sri City attracts electronics and manufacturing investments.',
      ],
      keyTakeaways: [
        'Compare GSDP sectoral shares: Services > Agriculture & Allied > Industry.',
        'Track flagship welfare and rural employment schemes alongside AP Socio-Economic Survey data.',
      ],
      interviewQuestions: [
        {
          question: 'Why is Andhra Pradesh strategically positioned for blue-economy exports?',
          answer:
            'AP possesses India’s second-longest coastline (~974 km), deep-water major/non-major ports, and leadership in marine/inland aquaculture.',
        },
      ],
      difficulty: 'beginner',
      estimatedMinutes: 10,
    },
  ],
};

export const MOCK_INTERVIEWS_SEED = [
  // Java Developer
  {
    targetSlug: 'java-developer',
    targetType: 'role',
    title: 'JVM, JRE & JDK Architecture',
    roundType: 'Technical',
    difficulty: 'easy',
    question: 'Explain the difference between JVM, JRE, and JDK, and how Java achieves platform independence.',
    sampleAnswer:
      'JDK (Java Development Kit) is the complete developer toolkit containing the compiler (javac), debugger, and JRE. JRE (Java Runtime Environment) provides the JVM plus standard class libraries needed to run Java programs. JVM (Java Virtual Machine) executes compiled platform-neutral bytecode (.class files) and translates it to native machine instructions. Because bytecode runs on any OS that has a JVM implementation, Java achieves "Write Once, Run Anywhere."',
    keyPoints: ['JDK includes compiler and JRE', 'JRE contains JVM and standard libraries', 'JVM executes bytecode', 'Platform independence via bytecode'],
    tips: ['Draw a quick mental concentric diagram: JDK > JRE > JVM.', 'Mention JIT compilation for extra depth.'],
  },
  {
    targetSlug: 'java-developer',
    targetType: 'role',
    title: 'ArrayList vs LinkedList & HashMap Internals',
    roundType: 'Technical',
    difficulty: 'medium',
    question: 'What is the difference between ArrayList and LinkedList, and when should you choose each?',
    sampleAnswer:
      'ArrayList is backed by a dynamically resizing array, giving O(1) random access by index and good CPU cache locality, while insertions or deletions in the middle take O(n) due to element shifting. LinkedList uses a doubly-linked list of nodes, giving O(1) insertion/deletion at the ends or via an iterator, but O(n) random index lookup and higher memory overhead per node. In practice, ArrayList is preferred for most workloads unless frequent head/tail queue operations are needed.',
    keyPoints: ['dynamic array', 'O(1) random access', 'doubly-linked list', 'memory overhead', 'cache locality'],
    tips: ['Always mention Big-O time complexities for get, add, and remove.', 'Mention ArrayDeque if asked about queue/stack usage.'],
  },
  {
    targetSlug: 'java-developer',
    targetType: 'role',
    title: 'Polymorphism & Inheritance in Real Projects',
    roundType: 'Technical',
    difficulty: 'easy',
    question: 'Explain inheritance and polymorphism in Java with a practical backend example.',
    sampleAnswer:
      'Inheritance allows a subclass to reuse fields and methods from a parent class via extends. Polymorphism lets one interface or parent reference represent multiple concrete forms: compile-time polymorphism uses method overloading, while runtime polymorphism uses method overriding resolved dynamically by the JVM. For example, a PaymentProcessor interface with CreditCardProcessor and UpiProcessor implementations lets a checkout service invoke processor.pay() without hardcoding payment logic.',
    keyPoints: ['overloading compile-time', 'overriding runtime', 'interface or base reference', 'practical example'],
    tips: ['Connect OOP concepts directly to maintainable code or Spring services.'],
  },
  {
    targetSlug: 'java-developer',
    targetType: 'role',
    title: 'Debugging a Production Bug (HR / Behavioral)',
    roundType: 'HR',
    difficulty: 'medium',
    question: 'Tell me about a challenging technical bug or project obstacle you solved using the STAR method.',
    sampleAnswer:
      'Situation: During my final-year Java REST API project, response latency spiked under concurrent load. Task: I needed to isolate the bottleneck before demo day. Action: I added request timing logs, spotted N+1 SQL queries inside a loop, and replaced them with a JOIN query plus connection pooling. Result: Average endpoint latency dropped by over 70% and passed load testing cleanly.',
    keyPoints: ['Situation', 'Task', 'Action', 'Result', 'measurable outcome'],
    tips: ['Use STAR (Situation, Task, Action, Result) and quantify your impact.'],
  },

  // Python Developer
  {
    targetSlug: 'python-developer',
    targetType: 'role',
    title: 'Python GIL, Lists vs Tuples & Decorators',
    roundType: 'Technical',
    difficulty: 'medium',
    question: 'What is the Global Interpreter Lock (GIL) in Python, and how do you handle CPU-bound vs I/O-bound concurrency?',
    sampleAnswer:
      'The GIL is a mutex in CPython that allows only one thread to execute Python bytecode at a time, protecting internal object reference counting. Because threads still release the GIL during blocking I/O, threading or asyncio works great for I/O-bound tasks like HTTP calls. For CPU-bound workloads like image processing or ML preprocessing, we use the multiprocessing module or C-extensions (NumPy) to achieve true multi-core parallelism.',
    keyPoints: ['CPython mutex', 'one thread bytecode', 'I/O bound threading/asyncio', 'CPU bound multiprocessing'],
    tips: ['Clarify that GIL is specific to CPython and distinguishes I/O vs CPU workloads.'],
  },
  {
    targetSlug: 'python-developer',
    targetType: 'role',
    title: 'HR: Why Python & Career Goals',
    roundType: 'HR',
    difficulty: 'easy',
    question: 'Why are you targeting a Python Developer role and how do you stay up to date?',
    sampleAnswer:
      'Python lets me move rapidly from clean prototypes to production services using FastAPI or Django while seamlessly integrating data processing libraries. I sharpen my skills by building REST APIs with automated PyTest suites, reading PEPs/release notes, and solving DSA problems regularly.',
    keyPoints: ['frameworks', 'testing', 'continuous learning', 'project mindset'],
    tips: ['Tie your answer to real projects you built or plan to showcase.'],
  },

  // Frontend / React
  {
    targetSlug: 'react-developer',
    targetType: 'role',
    title: 'React Reconciliation, Keys & Hooks',
    roundType: 'Technical',
    difficulty: 'medium',
    question: 'How do React Hooks and Virtual DOM reconciliation work together, and why are stable list keys critical?',
    sampleAnswer:
      'React maintains an internal fiber tree (Virtual DOM) representing UI state. When state updates via useState or useReducer, React diffs the new element tree against the previous one and batches minimal real DOM mutations. During list rendering, stable unique keys tell React which items moved, stayed, or were removed—using array indexes as keys can cause mismatched component state when items are reordered or deleted.',
    keyPoints: ['Virtual DOM / fiber', 'diffing', 'minimal DOM updates', 'stable keys prevent state bugs'],
    tips: ['Give a concrete example of why index keys break controlled inputs on delete/reorder.'],
  },
  {
    targetSlug: 'frontend-developer',
    targetType: 'role',
    title: 'JavaScript Event Loop & Closures',
    roundType: 'Technical',
    difficulty: 'medium',
    question: 'Explain the JavaScript Event Loop, distinguishing between the Call Stack, Microtask Queue, and Macrotask Queue.',
    sampleAnswer:
      'JavaScript executes synchronous code on a single Call Stack. Async callbacks from Promises (.then/async-await) enter the Microtask Queue, while timers like setTimeout and DOM events enter the Macrotask Queue. Whenever the Call Stack becomes empty, the Event Loop drains ALL pending microtasks before picking the next single macrotask.',
    keyPoints: ['call stack', 'microtask queue promises', 'macrotask queue setTimeout', 'microtasks drain first'],
    tips: ['Walk through a small setTimeout vs Promise.resolve() output order example.'],
  },

  // Full Stack & Backend
  {
    targetSlug: 'full-stack-developer',
    targetType: 'role',
    title: 'End-to-End JWT Authentication Flow',
    roundType: 'Technical',
    difficulty: 'medium',
    question: 'Walk through how you design secure authentication and authorization in a MERN full-stack application.',
    sampleAnswer:
      'Passwords are never stored in plaintext—we hash them with bcrypt using a strong salt cost factor. On login, the server verifies the hash and signs a short-lived JWT containing userId and role. Protected Express routes verify the JWT in an Authorization middleware, attach req.user, and enforce role-based access control (RBAC). Sensitive operations like quiz scoring always happen server-side.',
    keyPoints: ['bcrypt hashing', 'JWT verification middleware', 'RBAC', 'never trust client'],
    tips: ['Mention input validation (Zod/Joi), rate limiting, and keeping secrets in env variables.'],
  },
  {
    targetSlug: 'backend-developer',
    targetType: 'role',
    title: 'API Performance & Database Indexing',
    roundType: 'System & Problem Solving',
    difficulty: 'hard',
    question: 'An API endpoint serving student analytics suddenly slows down as the database grows. How do you diagnose and optimize it?',
    sampleAnswer:
      'First I measure where time is spent using query profiling / EXPLAIN plans and application logs. Common fixes include adding compound indexes on frequent filter/sort fields, projecting only needed fields instead of fetching huge documents, fixing N+1 queries with aggregation or batch lookups, paginating responses, and caching hot read-heavy summaries with Redis or in-memory TTL caches.',
    keyPoints: ['profile / EXPLAIN', 'compound indexes', 'pagination & projection', 'fix N+1', 'caching'],
    tips: ['Always start with measurement/profiling before guessing optimizations!'],
  },

  // APPSC Group 2 Personality / Interview Prep
  {
    targetSlug: 'appsc-group-2',
    targetType: 'exam',
    title: 'AP Administration & Governance Scenario',
    roundType: 'Personality Test',
    difficulty: 'medium',
    question: 'How do decentralized Grama/Ward Sachivalayams and Digital Public Infrastructure improve last-mile citizen delivery in Andhra Pradesh?',
    sampleAnswer:
      'Decentralized secretariats bring government services within walking distance of rural and urban households, reducing middlemen and travel costs. When paired with Aadhaar-enabled authentication and UPI/DBT rails, welfare pensions, land records, and certificates are processed transparently with clear turnaround SLAs and digital audit trails.',
    keyPoints: ['last-mile delivery', 'transparency', 'reduced middlemen', 'digital audit trail'],
    tips: ['Stay balanced, citizen-centric, and cite constitutional/administrative principles.'],
  },
];
