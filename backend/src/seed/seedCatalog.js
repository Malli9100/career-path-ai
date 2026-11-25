// Rich domain-specific seed catalog for all 8 Government Exams and 12 Software Job Roles.
// Each track defines its subjects, topics, quizDistribution (summing to 10), and a deep question bank.

const q = (topicSlug, difficulty, prompt, options, correctOptionIndex, explanation) => ({
  topicSlug,
  difficulty,
  prompt,
  options,
  correctOptionIndex,
  explanation,
});

export const SOFTWARE_ROLES_DATA = [
  {
    name: 'Java Developer',
    slug: 'java-developer',
    description:
      'Master Core Java, OOP, Collections, Multithreading, SQL, DSA, and Spring Boot fundamentals for backend engineering roles.',
    icon: 'Coffee',
    skills: [
      'Core Java',
      'OOP Concepts',
      'Collections Framework',
      'Exception Handling',
      'Multithreading',
      'Java 8 Features',
      'JDBC',
      'SQL',
      'Data Structures',
      'Problem Solving',
      'Basic Spring Boot',
      'Interview Questions',
    ],
    quizDistribution: [
      { topicSlug: 'core-java', topicName: 'Core Java', count: 2 },
      { topicSlug: 'oop-concepts', topicName: 'OOP Concepts', count: 2 },
      { topicSlug: 'collections-framework', topicName: 'Collections Framework', count: 1 },
      { topicSlug: 'exception-handling', topicName: 'Exception Handling', count: 1 },
      { topicSlug: 'sql', topicName: 'SQL', count: 1 },
      { topicSlug: 'dsa', topicName: 'Data Structures & Problem Solving', count: 2 },
      { topicSlug: 'java-interview-concepts', topicName: 'Java Interview Concepts', count: 1 },
    ],
    subjects: [
      {
        name: 'Core Java & OOP',
        topics: [
          { name: 'Core Java', slug: 'core-java' },
          { name: 'OOP Concepts', slug: 'oop-concepts' },
          { name: 'Exception Handling', slug: 'exception-handling' },
        ],
      },
      {
        name: 'Collections, Concurrency & Modern Java',
        topics: [
          { name: 'Collections Framework', slug: 'collections-framework' },
          { name: 'Java 8 & Multithreading', slug: 'java-interview-concepts' },
        ],
      },
      {
        name: 'Databases & Problem Solving',
        topics: [
          { name: 'SQL', slug: 'sql' },
          { name: 'Data Structures & Problem Solving', slug: 'dsa' },
        ],
      },
    ],
    questions: [
      // Core Java (5)
      q('core-java', 'easy', 'Which component of the Java platform actually executes compiled bytecode?', ['JDK', 'JVM', 'javac', 'JAR'], 1, 'The Java Virtual Machine (JVM) loads and executes .class bytecode files.'),
      q('core-java', 'medium', 'Why are String objects immutable in Java?', ['To reduce memory via String Pool caching and guarantee thread safety & security', 'Because String extends Integer', 'To prevent Garbage Collection', 'Because char arrays cannot be modified in C++'], 0, 'Immutability allows String Pool sharing, safe hashcode caching, and security for class loading/URLs.'),
      q('core-java', 'easy', 'Which keyword prevents a variable from being reassigned after initialization?', ['static', 'final', 'volatile', 'transient'], 1, 'The final keyword makes primitive variables constant and object references un-reassignable.'),
      q('core-java', 'medium', 'What is the main difference between == and .equals() on Java Strings?', ['== compares memory references while .equals() compares character content', '== compares content while .equals() compares hashCode', 'They are identical for all objects', '.equals() only works on primitives'], 0, '== checks reference equality; String overrides .equals() to compare character sequences.'),
      q('core-java', 'hard', 'Which memory area stores class metadata and static variables in modern HotSpot JVMs (Java 8+)?', ['Stack', 'Metaspace', 'Program Counter Register', 'Eden Space'], 1, 'PermGen was replaced by Metaspace in Java 8 for class metadata.'),

      // OOP Concepts (5)
      q('oop-concepts', 'easy', 'Which OOP principle hides internal state and exposes controlled access via methods?', ['Inheritance', 'Encapsulation', 'Polymorphism', 'Abstraction'], 1, 'Encapsulation bundles data with methods and restricts direct access using access modifiers.'),
      q('oop-concepts', 'medium', 'Method overloading in Java is an example of which type of polymorphism?', ['Runtime polymorphism', 'Compile-time polymorphism', 'Dynamic dispatch', 'Multiple inheritance'], 1, 'Method overloading is resolved at compile time based on method signature.'),
      q('oop-concepts', 'medium', 'Which statement about Java abstract classes vs interfaces (Java 8+) is true?', ['Abstract classes can have instance fields and constructors; interfaces cannot have instance state', 'Interfaces can have constructors', 'A class can extend multiple abstract classes', 'Abstract classes cannot have concrete methods'], 0, 'Abstract classes hold state and constructors, whereas interfaces define contracts and allow default/static methods.'),
      q('oop-concepts', 'easy', 'Which keyword is used by a subclass to invoke its parent class constructor?', ['this()', 'super()', 'extends()', 'parent()'], 1, 'super() calls the immediate parent class constructor.'),
      q('oop-concepts', 'hard', 'If a subclass defines a static method with the same signature as a static method in the superclass, what occurs?', ['Method overriding', 'Method hiding', 'Compilation error', 'Runtime polymorphism'], 1, 'Static methods are bound at compile time to the class, resulting in method hiding rather than overriding.'),

      // Collections Framework (5)
      q('collections-framework', 'easy', 'Which Java Collection guarantees unique elements and preserves insertion order?', ['HashSet', 'TreeSet', 'LinkedHashSet', 'PriorityQueue'], 2, 'LinkedHashSet maintains a doubly-linked list across entries to preserve insertion order while disallowing duplicates.'),
      q('collections-framework', 'medium', 'What is the average time complexity of get(key) and put(key, value) in a Java HashMap?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 0, 'With a good hash function, HashMap get and put operate in O(1) average time.'),
      q('collections-framework', 'medium', 'How does ArrayList differ from LinkedList in Java?', ['ArrayList uses a dynamic array (O(1) random access); LinkedList uses a doubly-linked list (O(1) ends insert/delete)', 'LinkedList supports O(1) index lookup', 'ArrayList does not allow null values', 'LinkedList is synchronized by default'], 0, 'ArrayList is backed by a resizable array; LinkedList stores nodes with prev/next pointers.'),
      q('collections-framework', 'hard', 'In Java 8+, what happens inside a HashMap bucket when collisions exceed TREEIFY_THRESHOLD (8) and table capacity >= 64?', ['The bucket converts from a linked list to a balanced red-black tree', 'The HashMap throws ConcurrentModificationException', 'Old entries are evicted LRU-style', 'The bucket turns into an ArrayList'], 0, 'Java 8 converts high-collision buckets to balanced trees to improve worst-case lookup from O(n) to O(log n).'),
      q('collections-framework', 'medium', 'Which Map implementation should you use in high-concurrency multithreaded environments?', ['HashMap', 'TreeMap', 'ConcurrentHashMap', 'WeakHashMap'], 2, 'ConcurrentHashMap uses fine-grained bucket synchronization and CAS operations for thread safety.'),

      // Exception Handling (4)
      q('exception-handling', 'easy', 'Which exceptions are checked at compile time in Java?', ['RuntimeException subclasses', 'Checked exceptions (direct subclasses of Exception excluding RuntimeException)', 'Error subclasses', 'NullPointerException'], 1, 'Checked exceptions like IOException and SQLException must be caught or declared with throws.'),
      q('exception-handling', 'medium', 'When does a finally block NOT execute in Java?', ['When an exception is caught', 'When return is executed in try', 'When System.exit(0) is called or the JVM crashes', 'When no exception occurs'], 2, 'finally runs after try/catch unless the JVM terminates abruptly via System.exit() or fatal crash.'),
      q('exception-handling', 'easy', 'Which construct automatically closes resources implementing AutoCloseable?', ['try-catch-finally', 'try-with-resources', 'throws declaration', 'finalize()'], 1, 'try-with-resources guarantees deterministic closing of AutoCloseable resources.'),
      q('exception-handling', 'medium', 'Which keyword is used inside a method body to explicitly raise an exception instance?', ['throws', 'throw', 'catch', 'raise'], 1, 'throw triggers an exception instance; throws declares exceptions in a method signature.'),

      // SQL (4)
      q('sql', 'easy', 'Which SQL clause filters grouped rows AFTER aggregation (e.g., COUNT, SUM)?', ['WHERE', 'HAVING', 'ORDER BY', 'GROUP BY'], 1, 'WHERE filters individual rows before grouping; HAVING filters aggregated groups.'),
      q('sql', 'medium', 'What does a LEFT JOIN return when no matching row exists in the right table?', ['Only matching rows', 'All left table rows with NULLs for right table columns', 'Cartesian product', 'An error'], 1, 'LEFT JOIN preserves every row from the left table and fills unmatched right columns with NULL.'),
      q('sql', 'medium', 'Which SQL command removes all rows from a table quickly without logging individual row deletions?', ['DELETE', 'TRUNCATE', 'DROP', 'REMOVE'], 1, 'TRUNCATE deallocates data pages quickly while retaining table structure.'),
      q('sql', 'hard', 'Which database index structure is most commonly used in RDBMS for range queries and equality lookups?', ['Hash Table only', 'B+ Tree', 'Stack', 'Adjacency List'], 1, 'B+ Trees keep keys sorted in leaf nodes, making both equality and range queries efficient.'),

      // DSA (5)
      q('dsa', 'easy', 'Which data structure follows Last-In, First-Out (LIFO) ordering?', ['Queue', 'Stack', 'Heap', 'Graph'], 1, 'A Stack pushes and pops elements from the top in LIFO order.'),
      q('dsa', 'medium', 'What is the time complexity of Binary Search on a sorted array of n elements?', ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], 1, 'Binary Search halves the search space each step, yielding O(log n) time.'),
      q('dsa', 'medium', 'Which traversal of a Binary Search Tree (BST) yields elements in sorted ascending order?', ['Preorder', 'Inorder', 'Postorder', 'Level-order'], 1, 'Inorder traversal (Left, Root, Right) visits BST nodes in ascending order.'),
      q('dsa', 'hard', 'Which algorithm finds the shortest path from a single source in a graph with non-negative edge weights?', ['Prim’s algorithm', 'Dijkstra’s algorithm', 'Kruskal’s algorithm', 'Topological sort'], 1, 'Dijkstra’s algorithm computes single-source shortest paths when edge weights are non-negative.'),
      q('dsa', 'medium', 'How can you detect a cycle in a singly linked list in O(1) extra space?', ['Use a HashSet', 'Floyd’s Tortoise and Hare (slow/fast pointers)', 'Sort the list', 'Reverse every node twice'], 1, 'Slow and fast pointers moving at 1 and 2 steps meet inside a cycle using O(1) space.'),

      // Java Interview Concepts (4)
      q('java-interview-concepts', 'easy', 'What is the primary benefit of Java 8 Lambda Expressions and Streams?', ['Enables concise functional-style collection processing and declarative pipelines', 'Replaces the JVM', 'Removes garbage collection', 'Compiles Java to Python'], 0, 'Lambdas and Streams simplify filtering, mapping, and reducing data declaratively.'),
      q('java-interview-concepts', 'medium', 'In Spring Boot, what does the @SpringBootApplication annotation combine?', ['@Configuration, @EnableAutoConfiguration, and @ComponentScan', '@Entity, @Table, and @Id', '@RestController and @Service', '@Autowired and @Qualifier'], 0, '@SpringBootApplication bundles configuration, auto-configuration, and component scanning.'),
      q('java-interview-concepts', 'hard', 'What does the volatile keyword guarantee for a shared variable in Java?', ['Atomicity of compound operations like i++', 'Visibility of writes across threads directly from main memory', 'Mutual exclusion like synchronized', 'Serialization to disk'], 1, 'volatile guarantees happens-before visibility across threads, though not compound atomicity.'),
      q('java-interview-concepts', 'medium', 'What is the purpose of Optional<T> introduced in Java 8?', ['To explicitly represent nullable return values and reduce NullPointerExceptions', 'To speed up loops', 'To replace all arrays', 'To enforce checked exceptions'], 0, 'Optional encourages callers to handle absent values explicitly.'),
    ],
  },
  {
    name: 'Python Developer',
    slug: 'python-developer',
    description:
      'Build strong foundations in Python internals, data structures, OOP, decorators, Django/FastAPI, and problem solving.',
    icon: 'Terminal',
    skills: ['Python Core', 'Data Structures', 'OOP & Decorators', 'APIs & Flask/FastAPI', 'SQL & Databases', 'Problem Solving'],
    quizDistribution: [
      { topicSlug: 'python-core', topicName: 'Python Core & Internals', count: 3 },
      { topicSlug: 'python-ds', topicName: 'Lists, Dicts & Comprehensions', count: 2 },
      { topicSlug: 'python-oop', topicName: 'OOP, Decorators & Generators', count: 2 },
      { topicSlug: 'python-web-db', topicName: 'APIs & Databases', count: 2 },
      { topicSlug: 'python-dsa', topicName: 'Problem Solving', count: 1 },
    ],
    subjects: [
      {
        name: 'Python Language Mastery',
        topics: [
          { name: 'Python Core & Internals', slug: 'python-core' },
          { name: 'Lists, Dicts & Comprehensions', slug: 'python-ds' },
          { name: 'OOP, Decorators & Generators', slug: 'python-oop' },
        ],
      },
      {
        name: 'Backend & Algorithms',
        topics: [
          { name: 'APIs & Databases', slug: 'python-web-db' },
          { name: 'Problem Solving', slug: 'python-dsa' },
        ],
      },
    ],
    questions: [
      q('python-core', 'easy', 'Which Python data type is immutable?', ['list', 'dict', 'tuple', 'set'], 2, 'Tuples cannot be modified after creation, unlike lists, dicts, and sets.'),
      q('python-core', 'medium', 'What is the Global Interpreter Lock (GIL) in CPython?', ['A mutex allowing only one thread to execute Python bytecode at a time', 'A package manager', 'A memory garbage collector only for lists', 'A database lock'], 0, 'The GIL serializes Python bytecode execution in CPython threads.'),
      q('python-core', 'medium', 'What does `is` compare compared to `==` in Python?', ['`is` checks object identity (memory address); `==` checks value equality', '`is` checks value equality', 'They are identical', '`is` only works for strings'], 0, '`is` evaluates `id(a) == id(b)`, whereas `==` invokes `__eq__`.'),
      q('python-ds', 'easy', 'What is the average time complexity of checking `key in my_dict` in Python?', ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'], 0, 'Python dictionaries use hash tables for O(1) average lookup.'),
      q('python-ds', 'medium', 'What does `[x*x for x in range(4) if x % 2 == 0]` evaluate to?', ['[0, 4]', '[0, 1, 4, 9]', '[4, 16]', '[2, 4]'], 0, 'Even numbers in range(4) are 0 and 2, squared to [0, 4].'),
      q('python-ds', 'hard', 'Why should mutable objects like `[]` never be used as default function arguments?', ['Default arguments are evaluated once at function definition and shared across calls', 'Python forbids mutable defaults with SyntaxError', 'It slows down imports', 'Lists become tuples'], 0, 'A mutable default persists mutations across subsequent function calls.'),
      q('python-oop', 'medium', 'What keyword turns a Python function into a lazy iterator yielding values one at a time?', ['return', 'yield', 'async', 'lambda'], 1, 'yield produces a generator that pauses and resumes state lazily.'),
      q('python-oop', 'medium', 'What is a Python decorator?', ['A function/callable that wraps another function to extend its behavior', 'A CSS rule', 'A class constructor only', 'A type hint'], 0, 'Decorators take a function and return an enhanced callable using @syntax.'),
      q('python-oop', 'easy', 'What is `__init__` in a Python class?', ['The initializer method called after an instance is created', 'The destructor', 'A static method', 'A module loader'], 0, '__init__ initializes instance attributes on newly constructed objects.'),
      q('python-web-db', 'easy', 'Which Python web framework is known for automatic OpenAPI docs and Pydantic type validation?', ['FastAPI', 'Tkinter', 'NumPy', 'PyTest'], 0, 'FastAPI uses Python type hints and Pydantic for validation and OpenAPI docs.'),
      q('python-web-db', 'medium', 'In Django ORM, how do you avoid the N+1 query problem on ForeignKey relations?', ['Use select_related() or prefetch_related()', 'Use print()', 'Disable migrations', 'Use raw strings'], 0, 'select_related performs SQL JOINs; prefetch_related batches related lookups.'),
      q('python-dsa', 'medium', 'Which built-in Python module provides `deque` for O(1) appends and pops from both ends?', ['collections', 'itertools', 'functools', 'os'], 0, 'collections.deque is implemented as a doubly-linked block list.'),
      q('python-dsa', 'hard', 'What is the time complexity of Python’s `list.sort()` (Timsort) in the worst case?', ['O(n log n)', 'O(n^2)', 'O(n)', 'O(log n)'], 0, 'Timsort guarantees O(n log n) worst-case and O(n) best-case on nearly sorted data.'),
      q('python-core', 'easy', 'Which statement properly opens a file and ensures automatic closing?', ['with open("a.txt") as f:', 'open("a.txt").close_later()', 'file = read("a.txt")', 'try open("a.txt")'], 0, 'Context managers (`with`) close resources reliably even on exceptions.'),
    ],
  },
  {
    name: 'Frontend Developer',
    slug: 'frontend-developer',
    description:
      'Prepare for modern Frontend roles covering HTML5, CSS3/Tailwind, JavaScript ES6+, DOM, browser performance, and accessibility.',
    icon: 'Layout',
    skills: ['HTML5 & Semantics', 'CSS3 & Flexbox/Grid', 'JavaScript ES6+', 'Async JS & Event Loop', 'Web Performance & Accessibility'],
    quizDistribution: [
      { topicSlug: 'html-css', topicName: 'HTML5 & CSS3 Layout', count: 3 },
      { topicSlug: 'js-core', topicName: 'JavaScript ES6+ & Closures', count: 3 },
      { topicSlug: 'async-dom', topicName: 'Event Loop & DOM', count: 2 },
      { topicSlug: 'web-perf', topicName: 'Accessibility & Performance', count: 2 },
    ],
    subjects: [
      {
        name: 'Markup & Styling',
        topics: [{ name: 'HTML5 & CSS3 Layout', slug: 'html-css' }],
      },
      {
        name: 'JavaScript & Browser',
        topics: [
          { name: 'JavaScript ES6+ & Closures', slug: 'js-core' },
          { name: 'Event Loop & DOM', slug: 'async-dom' },
          { name: 'Accessibility & Performance', slug: 'web-perf' },
        ],
      },
    ],
    questions: [
      q('html-css', 'easy', 'Which HTML5 tag best represents self-contained content such as a blog post or news card?', ['<div>', '<article>', '<span>', '<b>'], 1, '<article> semantically represents an independent, self-contained composition.'),
      q('html-css', 'medium', 'In CSS Flexbox, which property aligns flex items along the cross axis?', ['justify-content', 'align-items', 'flex-direction', 'order'], 1, 'align-items controls cross-axis alignment; justify-content controls the main axis.'),
      q('html-css', 'medium', 'What does `box-sizing: border-box` do?', ['Includes padding and border inside the element’s specified width and height', 'Removes margins', 'Hides overflow', 'Centers text'], 0, 'border-box prevents padding/borders from expanding total element dimensions.'),
      q('html-css', 'easy', 'Which CSS Grid unit distributes available remaining space proportionally?', ['px', 'fr', 'em', 'vh'], 1, 'The `fr` unit represents a fraction of available space in a grid container.'),
      q('js-core', 'medium', 'What is a closure in JavaScript?', ['A function bundled together with references to its surrounding lexical scope', 'A syntax error', 'A CSS animation', 'A promise rejection'], 0, 'Closures allow inner functions to retain access to outer variables after the outer function returns.'),
      q('js-core', 'easy', 'How do `let` and `const` differ from `var`?', ['let/const are block-scoped; var is function-scoped and hoisted with undefined', 'var is block-scoped', 'const cannot hold objects', 'let is global only'], 0, 'let and const have block scope and reside in the Temporal Dead Zone before declaration.'),
      q('js-core', 'medium', 'What does `Array.prototype.map()` return?', ['A new array of the same length with transformed elements', 'The original mutated array', 'A single reduced value', 'undefined'], 0, 'map() creates a new array without mutating the source array.'),
      q('async-dom', 'hard', 'In the JavaScript Event Loop, which queue has higher priority after the call stack empties?', ['Macrotask queue (setTimeout)', 'Microtask queue (Promise.then)', 'Rendering queue', 'Network thread'], 1, 'All microtasks (Promises) drain completely before the next macrotask runs.'),
      q('async-dom', 'medium', 'What is event delegation in the DOM?', ['Attaching a single listener to a parent element to handle events bubbling from children', 'Stopping all clicks', 'Cloning DOM nodes', 'Using inline onclick'], 0, 'Event delegation leverages event bubbling to reduce memory and handle dynamic child elements.'),
      q('async-dom', 'easy', 'Which method stops an event from bubbling up to ancestor elements?', ['event.preventDefault()', 'event.stopPropagation()', 'event.cancel()', 'return false'], 1, 'stopPropagation() halts bubbling/capturing further up or down the DOM tree.'),
      q('web-perf', 'medium', 'Why should images below the fold use `loading="lazy"`?', ['To defer fetching offscreen images until the user scrolls near them, improving initial load speed', 'To convert PNG to SVG', 'To disable caching', 'To blur images'], 0, 'Lazy loading reduces initial network payload and speeds up Largest Contentful Paint.'),
      q('web-perf', 'easy', 'Which HTML attribute improves accessibility for icon-only buttons for screen readers?', ['title-only', 'aria-label', 'data-icon', 'placeholder'], 1, 'aria-label provides an accessible name when visible text is absent.'),
      q('web-perf', 'hard', 'What does Core Web Vitals CLS (Cumulative Layout Shift) measure?', ['Visual stability — unexpected layout movement during page load', 'Time to First Byte', 'JavaScript bundle size', 'CPU usage'], 0, 'CLS quantifies unexpected layout shifts that hurt user experience.'),
    ],
  },
  {
    name: 'Backend Developer',
    slug: 'backend-developer',
    description:
      'Build scalable APIs, authentication, databases, caching, message queues, and system design skills.',
    icon: 'Server',
    skills: ['REST APIs & HTTP', 'Auth & Security', 'Databases & Indexing', 'Caching & System Design'],
    quizDistribution: [
      { topicSlug: 'rest-http', topicName: 'REST APIs & HTTP', count: 3 },
      { topicSlug: 'auth-security', topicName: 'Authentication & Security', count: 3 },
      { topicSlug: 'db-design', topicName: 'Databases & Indexing', count: 2 },
      { topicSlug: 'system-scale', topicName: 'Caching & Scalability', count: 2 },
    ],
    subjects: [
      {
        name: 'APIs & Security',
        topics: [
          { name: 'REST APIs & HTTP', slug: 'rest-http' },
          { name: 'Authentication & Security', slug: 'auth-security' },
        ],
      },
      {
        name: 'Data & Architecture',
        topics: [
          { name: 'Databases & Indexing', slug: 'db-design' },
          { name: 'Caching & Scalability', slug: 'system-scale' },
        ],
      },
    ],
    questions: [
      q('rest-http', 'easy', 'Which HTTP status code indicates a new resource was successfully created?', ['200 OK', '201 Created', '204 No Content', '304 Not Modified'], 1, '201 Created indicates successful resource creation.'),
      q('rest-http', 'medium', 'Which HTTP methods are idempotent by specification?', ['POST and PATCH', 'GET, PUT, and DELETE', 'Only POST', 'CONNECT and POST'], 1, 'Repeating GET, PUT, or DELETE yields the same server resource state.'),
      q('rest-http', 'easy', 'Which HTTP status code represents "Too Many Requests" from rate limiting?', ['401', '403', '429', '503'], 2, '429 Too Many Requests signals rate limit exhaustion.'),
      q('auth-security', 'medium', 'Why do we salt and hash passwords with bcrypt instead of plain SHA-256?', ['Bcrypt is intentionally slow (adaptive work factor) and embeds per-user salts to resist brute-force and rainbow tables', 'SHA-256 cannot hash strings', 'Bcrypt encrypts passwords so they can be decrypted later', 'Bcrypt only works on Node.js'], 0, 'Adaptive key-stretching algorithms like bcrypt/argon2 resist GPU cracking.'),
      q('auth-security', 'easy', 'In JWT authentication, which part carries claims like user ID and expiration?', ['Header', 'Payload', 'Signature', 'Footer'], 1, 'A JWT consists of Header.Payload.Signature; claims live in the Payload.'),
      q('auth-security', 'medium', 'What is the purpose of CORS on a backend API?', ['To control which browser origins are permitted to read responses from the API', 'To encrypt database backups', 'To compress images', 'To replace TLS'], 0, 'CORS headers instruct browsers which cross-origin domains can access responses.'),
      q('auth-security', 'hard', 'How do parameterized queries prevent SQL Injection?', ['They separate SQL structure from user-supplied data parameters', 'They strip all vowels', 'They run queries on the client', 'They convert SQL to JSON'], 0, 'Prepared statements treat input strictly as literal values, never executable SQL.'),
      q('db-design', 'medium', 'What is the trade-off of adding many indexes to a write-heavy table?', ['Reads become faster, but INSERT/UPDATE/DELETE operations slow down because indexes must also be updated', 'Reads become slower', 'Disk usage drops', 'Foreign keys break'], 0, 'Every write must maintain each index structure.'),
      q('db-design', 'easy', 'What does ACID stand for in relational databases?', ['Atomicity, Consistency, Isolation, Durability', 'Availability, Caching, Indexing, Distribution', 'Async, Concurrent, Idempotent, Durable', 'Access, Control, Identity, Data'], 0, 'ACID properties guarantee reliable transaction processing.'),
      q('system-scale', 'medium', 'Which caching strategy writes to the cache and database simultaneously?', ['Cache-Aside', 'Write-Through', 'Write-Behind', 'Cold Cache'], 1, 'Write-Through keeps cache and backing store synchronized on every write.'),
      q('system-scale', 'hard', 'Why are message queues (like RabbitMQ or Kafka) used in backend microservices?', ['To decouple producers/consumers, smooth traffic spikes, and process async tasks reliably', 'To replace HTTP GET requests', 'To render HTML templates', 'To store passwords'], 0, 'Queues absorb bursts and enable resilient asynchronous processing.'),
      q('system-scale', 'medium', 'What is horizontal scaling?', ['Adding more server instances behind a load balancer', 'Upgrading CPU/RAM on a single machine', 'Compressing CSS', 'Removing indexes'], 0, 'Horizontal scaling adds nodes; vertical scaling increases single-node capacity.'),
    ],
  },
  {
    name: 'Full Stack Developer',
    slug: 'full-stack-developer',
    description:
      'End-to-end MERN/Web engineering: React UI, Node/Express APIs, MongoDB schema design, auth, and deployment.',
    icon: 'Layers',
    skills: ['React & State', 'Node.js & Express', 'MongoDB & Mongoose', 'Auth & Deployment'],
    quizDistribution: [
      { topicSlug: 'fs-react', topicName: 'React & State Management', count: 3 },
      { topicSlug: 'fs-node', topicName: 'Node.js & Express APIs', count: 3 },
      { topicSlug: 'fs-mongo', topicName: 'MongoDB & Data Modeling', count: 2 },
      { topicSlug: 'fs-deploy', topicName: 'Security & Deployment', count: 2 },
    ],
    subjects: [
      {
        name: 'Frontend & Backend Stack',
        topics: [
          { name: 'React & State Management', slug: 'fs-react' },
          { name: 'Node.js & Express APIs', slug: 'fs-node' },
        ],
      },
      {
        name: 'Database & Production',
        topics: [
          { name: 'MongoDB & Data Modeling', slug: 'fs-mongo' },
          { name: 'Security & Deployment', slug: 'fs-deploy' },
        ],
      },
    ],
    questions: [
      q('fs-react', 'easy', 'Which React hook is used to perform side effects such as fetching API data?', ['useState', 'useEffect', 'useMemo', 'useRef'], 1, 'useEffect synchronizes components with external systems like APIs.'),
      q('fs-react', 'medium', 'Why should list items in React have stable unique `key` props?', ['So React reconciliation accurately tracks added, removed, or reordered elements', 'For SEO ranking', 'To style borders', 'To avoid JSX compilation'], 0, 'Stable keys prevent unnecessary DOM destruction and state bugs.'),
      q('fs-react', 'medium', 'What problem does React Context API solve?', ['Avoids prop drilling by sharing global state like auth or theme across the component tree', 'Compiles TypeScript', 'Replaces Express', 'Caches MongoDB queries'], 0, 'Context provides a way to pass values through the tree without manual props at every level.'),
      q('fs-node', 'easy', 'In Express.js, what is the signature of an error-handling middleware?', ['(req, res)', '(req, res, next)', '(err, req, res, next)', '(err, next)'], 2, 'Express identifies error-handling middleware by its 4-argument signature.'),
      q('fs-node', 'medium', 'Why should CPU-intensive synchronous work be avoided on the main Node.js event loop?', ['Node.js runs JS on a single thread, so blocking it stalls all concurrent requests', 'Node.js only runs on Windows', 'Express deletes cookies', 'JSON.parse fails'], 0, 'Blocking the event loop degrades throughput for every connected client.'),
      q('fs-node', 'medium', 'What does `next()` do inside an Express middleware?', ['Passes control to the next matching middleware or route handler', 'Terminates the server', 'Restarts MongoDB', 'Sends 404'], 0, 'Calling next() continues the request pipeline.'),
      q('fs-mongo', 'easy', 'In Mongoose, what does `populate()` do?', ['Replaces stored ObjectId references with the referenced documents from another collection', 'Deletes duplicate rows', 'Creates a backup', 'Encrypts fields'], 0, 'populate() resolves referenced documents automatically.'),
      q('fs-mongo', 'medium', 'When should you embed subdocuments vs reference another collection in MongoDB?', ['Embed tightly coupled 1-to-few data read together; reference large/unbounded or shared entities', 'Always embed everything', 'Never use ObjectIds', 'MongoDB does not support references'], 0, 'Embedding speeds reads for bounded sub-objects; referencing prevents document bloat.'),
      q('fs-deploy', 'easy', 'Why must secrets like `JWT_SECRET` and `AI_API_KEY` never be prefixed with `VITE_` in frontend code?', ['`VITE_` variables are bundled into client JavaScript and visible to anyone in the browser', 'Vite crashes with underscores', 'Vercel deletes them', 'They slow down CSS'], 0, 'Only public config like `VITE_API_BASE_URL` belongs in client bundles.'),
      q('fs-deploy', 'medium', 'In a split deployment (React on Vercel + Express on Render), how should the frontend locate the backend?', ['Via an environment variable like VITE_API_BASE_URL configured per environment', 'Hardcode http://localhost:5000', 'Store it in CSS', 'Ask the user to type the IP'], 0, 'Environment-based API URLs allow seamless local dev and production deploys.'),
      q('fs-deploy', 'hard', 'What HTTP header prevents clickjacking by restricting iframe embedding?', ['X-Frame-Options / CSP frame-ancestors', 'Content-Type', 'ETag', 'Accept-Encoding'], 0, 'Helmet sets X-Frame-Options / CSP frame-ancestors to block clickjacking.'),
      q('fs-react', 'hard', 'When is `useCallback` genuinely useful in React?', ['When passing a function prop to a memoized (`React.memo`) child or as a useEffect dependency', 'On every single button click', 'Instead of useState', 'To call REST APIs'], 0, 'useCallback preserves function reference identity across renders.'),
    ],
  },
  {
    name: 'React Developer',
    slug: 'react-developer',
    description:
      'Deep-dive React mastery: Hooks, Virtual DOM, Context, performance optimization, routing, and forms.',
    icon: 'Atom',
    skills: ['JSX & Components', 'Hooks & Lifecycle', 'State & Context', 'Performance & Routing'],
    quizDistribution: [
      { topicSlug: 'react-basics', topicName: 'Components & JSX', count: 2 },
      { topicSlug: 'react-hooks', topicName: 'React Hooks', count: 4 },
      { topicSlug: 'react-perf', topicName: 'Performance & Rendering', count: 2 },
      { topicSlug: 'react-routing', topicName: 'Routing & Forms', count: 2 },
    ],
    subjects: [
      {
        name: 'React Core',
        topics: [
          { name: 'Components & JSX', slug: 'react-basics' },
          { name: 'React Hooks', slug: 'react-hooks' },
        ],
      },
      {
        name: 'Architecture & Optimization',
        topics: [
          { name: 'Performance & Rendering', slug: 'react-perf' },
          { name: 'Routing & Forms', slug: 'react-routing' },
        ],
      },
    ],
    questions: [
      q('react-basics', 'easy', 'What is a controlled component in React?', ['A form element whose value is driven by React state via props and onChange', 'A component with no props', 'A component using document.getElementById', 'A CSS module'], 0, 'Controlled inputs keep React state as the single source of truth.'),
      q('react-basics', 'medium', 'Why must React state updates use immutable patterns (e.g., `[...arr, item]`)?', ['React uses shallow reference comparison (Object.is) to detect state changes and trigger re-renders', 'Mutable updates throw SyntaxError', 'Arrays cannot be pushed in JS', 'JSX forbids push()'], 0, 'Mutating in place keeps the same object reference, skipping re-renders.'),
      q('react-hooks', 'easy', 'What happens if you pass an empty dependency array `[]` to `useEffect`?', ['The effect runs once after initial mount (and cleanup runs on unmount)', 'It runs on every render', 'It never runs', 'It crashes React'], 0, 'An empty dependency array mirrors componentDidMount / componentWillUnmount.'),
      q('react-hooks', 'medium', 'Which hook stores a mutable value across renders WITHOUT triggering a re-render when updated?', ['useState', 'useRef', 'useMemo', 'useReducer'], 1, 'useRef returns a mutable `.current` container that persists without re-rendering.'),
      q('react-hooks', 'medium', 'When is `useReducer` preferred over `useState`?', ['When state logic involves complex transitions or multiple related sub-values', 'For simple boolean toggles', 'To fetch CSS files', 'To replace React Router'], 0, 'useReducer centralizes multi-action state transitions cleanly.'),
      q('react-hooks', 'hard', 'Why must React Hooks never be called inside loops or conditional `if` statements?', ['React relies on consistent hook call order across renders to match state slots', 'JavaScript blocks functions in if statements', 'Babel removes them', 'They slow down CSS'], 0, 'React indexes hook state by call sequence on each render.'),
      q('react-perf', 'medium', 'What does `React.lazy` combined with `<Suspense>` enable?', ['Code-splitting components so bundles load on demand', 'Automatic database caching', 'Server-side rendering only', 'Inline styling'], 0, 'Route/component code-splitting shrinks initial JS bundle size.'),
      q('react-perf', 'hard', 'What is the purpose of `useMemo`?', ['Memoizing an expensive computed value between renders unless dependencies change', 'Running side effects', 'Mutating DOM nodes', 'Sending network requests'], 0, 'useMemo skips expensive recomputations when inputs are unchanged.'),
      q('react-routing', 'easy', 'In React Router v6, which component renders the first matching child `<Route>`?', ['<Switch>', '<Routes>', '<RouterLink>', '<OutletMap>'], 1, 'React Router v6 replaced <Switch> with <Routes>.'),
      q('react-routing', 'medium', 'How does `<Navigate to="/login" replace />` help in protected routes?', ['Redirects unauthenticated users while replacing the history entry so Back doesn’t loop', 'Refreshes the whole browser tab', 'Clears localStorage', 'Opens a popup'], 0, '`replace` swaps the current history stack entry cleanly.'),
      q('react-hooks', 'easy', 'What does the cleanup function returned from `useEffect` prevent?', ['Memory leaks from lingering timers, event listeners, or stale subscriptions', 'CSS conflicts', '404 errors', 'JSON parsing'], 0, 'Cleanups teardown subscriptions before re-running or unmounting.'),
      q('react-perf', 'medium', 'Why does React use a Virtual DOM?', ['To diff minimal UI changes in memory and batch efficient real DOM updates', 'To replace HTML completely', 'To bypass HTTP', 'To compile Python'], 0, 'Reconciliation minimizes costly direct DOM mutations.'),
    ],
  },
  {
    name: 'Software Tester',
    slug: 'software-tester',
    description:
      'QA Engineering, Manual & Automation Testing, Selenium/Playwright, API testing, STLC, and defect lifecycle.',
    icon: 'CheckCircle2',
    skills: ['SDLC & STLC', 'Test Design Techniques', 'Automation (Selenium/Playwright)', 'API Testing'],
    quizDistribution: [
      { topicSlug: 'qa-fundamentals', topicName: 'STLC & Testing Types', count: 3 },
      { topicSlug: 'test-design', topicName: 'Test Design & Bug Lifecycle', count: 3 },
      { topicSlug: 'qa-automation', topicName: 'Automation Testing', count: 2 },
      { topicSlug: 'api-testing', topicName: 'API & Performance Testing', count: 2 },
    ],
    subjects: [
      {
        name: 'QA Foundations',
        topics: [
          { name: 'STLC & Testing Types', slug: 'qa-fundamentals' },
          { name: 'Test Design & Bug Lifecycle', slug: 'test-design' },
        ],
      },
      {
        name: 'Automation & API QA',
        topics: [
          { name: 'Automation Testing', slug: 'qa-automation' },
          { name: 'API & Performance Testing', slug: 'api-testing' },
        ],
      },
    ],
    questions: [
      q('qa-fundamentals', 'easy', 'What is Regression Testing?', ['Re-testing existing functionality to confirm recent code changes did not introduce defects', 'Testing only new UI colors', 'Testing database backups only', 'Production deployment'], 0, 'Regression ensures new changes haven’t broken previously working features.'),
      q('qa-fundamentals', 'medium', 'How does Smoke Testing differ from Sanity Testing?', ['Smoke verifies broad critical build stability; Sanity checks a specific changed area deeply', 'Smoke is done in production only', 'Sanity tests the entire OS', 'They are unrelated to builds'], 0, 'Smoke is wide and shallow on a new build; Sanity is narrow and focused after a fix.'),
      q('qa-fundamentals', 'easy', 'Which testing phase involves end users validating business requirements before release?', ['Unit Testing', 'User Acceptance Testing (UAT)', 'Static Analysis', 'Mutation Testing'], 1, 'UAT confirms the system satisfies real-world user requirements.'),
      q('test-design', 'medium', 'For an input field accepting ages 18 to 60, what are the Boundary Value Analysis (BVA) test values?', ['17, 18, 60, 61', '25, 35, 45', '0, 100', '18, 30, 60'], 0, 'BVA targets just below, at, and just above valid boundaries.'),
      q('test-design', 'easy', 'What is the difference between Bug Severity and Priority?', ['Severity measures technical impact on the system; Priority measures business urgency to fix', 'They mean the exact same thing', 'Priority is set only by customers', 'Severity means how fast it can be coded'], 0, 'A typo on the homepage logo has low severity but high priority.'),
      q('test-design', 'medium', 'What is Equivalence Partitioning?', ['Dividing input domains into valid/invalid classes where one representative tests the group', 'Running tests in parallel', 'Testing only negative cases', 'Writing unit tests in SQL'], 0, 'Equivalence partitioning reduces redundant test cases while preserving coverage.'),
      q('qa-automation', 'medium', 'In Selenium/Playwright, why is an Explicit Wait preferred over `Thread.sleep()`?', ['Explicit waits poll until a specific condition is met, avoiding flaky or wasted fixed delays', 'Thread.sleep is faster', 'Explicit waits disable JavaScript', 'Thread.sleep runs in the browser'], 0, 'Smart condition waits minimize test flakiness and execution time.'),
      q('qa-automation', 'easy', 'What does the Page Object Model (POM) pattern achieve in test automation?', ['Separates UI locators/actions from test assertions for better maintainability', 'Generates HTML reports', 'Replaces Git', 'Runs SQL migrations'], 0, 'POM keeps UI changes isolated to page classes instead of every test script.'),
      q('api-testing', 'easy', 'In Postman/REST API testing, what should be verified beyond the HTTP 200 status code?', ['Response schema, data values, headers, error codes, and response time', 'Only the URL string', 'Browser font size', 'CSS margin'], 0, 'Complete API assertions validate payload correctness, contracts, and latency.'),
      q('api-testing', 'medium', 'What type of testing measures how an API behaves under expected and peak concurrent users?', ['Load & Stress Testing', 'Unit Testing', 'Accessibility Testing', 'Static Linting'], 0, 'Load/stress testing reveals throughput limits and bottlenecks.'),
      q('qa-fundamentals', 'hard', 'What is the Testing Pyramid recommendation?', ['Many fast Unit tests at the base, fewer Integration tests, and targeted E2E UI tests at the top', 'Only E2E UI tests', 'Zero unit tests', 'Manual testing only'], 0, 'The Testing Pyramid balances speed, reliability, and cost.'),
      q('test-design', 'medium', 'Which defect status indicates QA verified the developer’s fix works?', ['Assigned', 'Closed / Verified', 'Deferred', 'Rejected'], 1, 'After retesting passes, the bug transitions from Fixed/Retest to Closed.'),
    ],
  },
  {
    name: 'Data Analyst',
    slug: 'data-analyst',
    description:
      'Analyze business data using SQL, Excel, Python/Pandas, statistics, and BI dashboards (Power BI / Tableau).',
    icon: 'BarChart3',
    skills: ['SQL & Aggregations', 'Excel & Pivot Tables', 'Statistics & EDA', 'Data Visualization (BI)'],
    quizDistribution: [
      { topicSlug: 'da-sql', topicName: 'SQL for Analytics', count: 3 },
      { topicSlug: 'da-stats', topicName: 'Statistics & Probability', count: 3 },
      { topicSlug: 'da-tools', topicName: 'Excel & Pandas EDA', count: 2 },
      { topicSlug: 'da-viz', topicName: 'Dashboards & Storytelling', count: 2 },
    ],
    subjects: [
      {
        name: 'Querying & Data Prep',
        topics: [
          { name: 'SQL for Analytics', slug: 'da-sql' },
          { name: 'Excel & Pandas EDA', slug: 'da-tools' },
        ],
      },
      {
        name: 'Stats & Visualization',
        topics: [
          { name: 'Statistics & Probability', slug: 'da-stats' },
          { name: 'Dashboards & Storytelling', slug: 'da-viz' },
        ],
      },
    ],
    questions: [
      q('da-sql', 'medium', 'Which SQL window function assigns a unique sequential rank even when values tie?', ['RANK()', 'DENSE_RANK()', 'ROW_NUMBER()', 'SUM()'], 2, 'ROW_NUMBER() assigns distinct integers 1, 2, 3... regardless of ties.'),
      q('da-sql', 'easy', 'What does `COUNT(*)` count compared to `COUNT(column_name)`?', ['COUNT(*) counts all rows including NULLs; COUNT(col) ignores NULL values in that column', 'Both ignore NULLs', 'COUNT(*) only counts numeric columns', 'COUNT(col) counts distinct values automatically'], 0, 'COUNT(column) skips NULL entries in that column.'),
      q('da-sql', 'hard', 'What is a CTE (Common Table Expression) in SQL?', ['A temporary named result set defined via WITH to simplify complex queries', 'A physical table stored permanently', 'A trigger', 'A database backup'], 0, 'CTEs improve readability and modularity for multi-step analytical queries.'),
      q('da-stats', 'easy', 'Which measure of central tendency is least affected by extreme outliers?', ['Mean', 'Median', 'Range', 'Standard Deviation'], 1, 'Median depends on middle position rather than extreme magnitudes.'),
      q('da-stats', 'medium', 'What does a p-value < 0.05 typically indicate in hypothesis testing?', ['Strong evidence against the null hypothesis at the 5% significance level', '100% proof the null hypothesis is true', 'The dataset has 5% missing values', 'Correlation equals causation'], 0, 'A small p-value indicates observed data is unlikely under the null hypothesis.'),
      q('da-stats', 'medium', 'If variable A and B have correlation r = -0.92, what does that mean?', ['Strong negative linear relationship', 'No relationship', 'A causes B', 'Positive relationship'], 0, 'Values near -1 indicate a strong inverse linear association.'),
      q('da-tools', 'easy', 'In Excel, which modern lookup function overcomes VLOOKUP’s left-column limitation?', ['SUMIF', 'XLOOKUP', 'CONCAT', 'TRIM'], 1, 'XLOOKUP searches in any direction and defaults to exact matching.'),
      q('da-tools', 'medium', 'In Pandas, which method groups rows and computes aggregate metrics like mean or sum?', ['df.groupby()', 'df.melt()', 'df.dropna()', 'df.head()'], 0, 'groupby() implements split-apply-combine aggregation.'),
      q('da-viz', 'easy', 'Which chart type is best for showing a continuous metric trend over monthly dates?', ['Pie chart', 'Line chart', 'Scatter plot', 'Radar chart'], 1, 'Line charts highlight trends and slopes cleanly over time.'),
      q('da-viz', 'medium', 'Why should 3D pie charts with 15 categories be avoided in executive dashboards?', ['Perspective distortion and too many slices make angle/area comparisons inaccurate', 'They are illegal in Power BI', 'They cannot be exported', 'They require SQL'], 0, 'Sorted horizontal bar charts communicate multi-category comparisons far more accurately.'),
      q('da-stats', 'hard', 'What is Survivorship Bias in data analysis?', ['Drawing conclusions only from entities that passed a selection process while ignoring failures', 'Missing timestamps', 'Duplicate primary keys', 'Normal distribution'], 0, 'Ignoring dropped/failed observations skews real-world success metrics.'),
      q('da-tools', 'medium', 'How should missing numerical values be handled during Exploratory Data Analysis?', ['Investigate why they are missing first, then choose imputation (median/mean), flagging, or removal based on context', 'Always replace with 0 blindly', 'Delete the entire database', 'Convert to strings'], 0, 'Understanding missingness (MCAR/MAR/MNAR) prevents distorted analytics.'),
    ],
  },
  {
    name: 'SQL Developer',
    slug: 'sql-developer',
    description:
      'Database design, normalization, complex joins, window functions, stored procedures, and query optimization.',
    icon: 'Database',
    skills: ['DDL & DML', 'Joins & Subqueries', 'Window Functions & CTEs', 'Normalization & Indexing'],
    quizDistribution: [
      { topicSlug: 'sql-basics', topicName: 'Queries & Joins', count: 3 },
      { topicSlug: 'sql-advanced', topicName: 'Window Functions & CTEs', count: 3 },
      { topicSlug: 'sql-modeling', topicName: 'Normalization & Keys', count: 2 },
      { topicSlug: 'sql-tuning', topicName: 'Indexing & Performance', count: 2 },
    ],
    subjects: [
      {
        name: 'SQL Querying',
        topics: [
          { name: 'Queries & Joins', slug: 'sql-basics' },
          { name: 'Window Functions & CTEs', slug: 'sql-advanced' },
        ],
      },
      {
        name: 'Design & Tuning',
        topics: [
          { name: 'Normalization & Keys', slug: 'sql-modeling' },
          { name: 'Indexing & Performance', slug: 'sql-tuning' },
        ],
      },
    ],
    questions: [
      q('sql-basics', 'easy', 'What is the logical execution order of SQL clauses?', ['SELECT -> FROM -> WHERE -> GROUP BY', 'FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY', 'WHERE -> SELECT -> FROM', 'ORDER BY -> FROM -> SELECT'], 1, 'SQL evaluates FROM/JOIN first, filters with WHERE, groups, filters HAVING, projects SELECT, then sorts ORDER BY.'),
      q('sql-basics', 'medium', 'How does `UNION` differ from `UNION ALL`?', ['UNION removes duplicate rows (requires sorting/hashing); UNION ALL keeps all rows and is faster', 'UNION ALL removes duplicates', 'UNION joins columns horizontally', 'They are identical'], 0, 'UNION ALL avoids deduplication overhead when duplicates are impossible or acceptable.'),
      q('sql-basics', 'medium', 'Which join produces every combination of rows between two tables?', ['INNER JOIN', 'CROSS JOIN', 'LEFT JOIN', 'SELF JOIN'], 1, 'CROSS JOIN computes the Cartesian product of both tables.'),
      q('sql-advanced', 'medium', 'Which clause inside `OVER (...)` defines subgroups for a window calculation?', ['GROUP BY', 'PARTITION BY', 'SPLIT BY', 'CLUSTER BY'], 1, 'PARTITION BY divides rows into partitions without collapsing rows like GROUP BY.'),
      q('sql-advanced', 'hard', 'Which window function accesses a value from a previous row in the same result set?', ['LEAD()', 'LAG()', 'NTILE()', 'FIRST_VALUE()'], 1, 'LAG() looks backward; LEAD() looks forward.'),
      q('sql-advanced', 'medium', 'What is the difference between a correlated subquery and a non-correlated subquery?', ['A correlated subquery references columns from the outer query and runs per outer row', 'A correlated subquery runs only once', 'Non-correlated subqueries cannot use IN', 'Correlated subqueries require triggers'], 0, 'Correlated subqueries depend on outer query values.'),
      q('sql-modeling', 'easy', 'What does Third Normal Form (3NF) eliminate?', ['Repeating groups only', 'Transitive dependencies of non-key attributes on the primary key', 'All foreign keys', 'Primary keys'], 1, 'In 3NF, every non-key attribute depends on the key, the whole key, and nothing but the key.'),
      q('sql-modeling', 'medium', 'What is a Composite Primary Key?', ['A primary key formed by combining two or more columns to uniquely identify a row', 'A key stored as JSON', 'A nullable key', 'An auto-increment integer'], 0, 'Composite keys are common in many-to-many junction tables.'),
      q('sql-tuning', 'medium', 'What command displays how the database engine plans to execute a query (scans vs index seeks)?', ['EXPLAIN / EXPLAIN ANALYZE', 'DESCRIBE TABLE', 'SHOW GRANTS', 'COMMIT'], 0, 'EXPLAIN reveals join algorithms, index usage, and estimated row costs.'),
      q('sql-tuning', 'hard', 'Why does wrapping an indexed column in a function like `WHERE YEAR(created_at) = 2026` hurt performance?', ['It makes the predicate non-SARGable, often forcing a full index/table scan instead of an index seek', 'SQL forbids YEAR() in WHERE', 'It deletes the index', 'It locks the table permanently'], 0, 'Range predicates like `created_at >= "2026-01-01" AND created_at < "2027-01-01"` preserve index seeks.'),
      q('sql-basics', 'easy', 'Which operator checks whether a value is missing?', ['= NULL', 'IS NULL', '== NULL', 'EQUALS NULL'], 1, 'NULL is unknown, so `= NULL` evaluates to UNKNOWN; use `IS NULL`.'),
      q('sql-tuning', 'medium', 'What is a Covering Index?', ['An index that includes all columns needed by a query so the engine avoids reading the base table', 'An index on every column', 'A unique constraint only', 'A temporary view'], 0, 'Covering indexes satisfy queries via index-only scans.'),
    ],
  },
  {
    name: 'Data Scientist',
    slug: 'data-scientist',
    description:
      'Master Machine Learning, Statistics, Feature Engineering, Model Evaluation, and Python ML libraries.',
    icon: 'BrainCircuit',
    skills: ['Supervised & Unsupervised ML', 'Statistics & Probability', 'Feature Engineering', 'Model Evaluation'],
    quizDistribution: [
      { topicSlug: 'ds-ml', topicName: 'Machine Learning Algorithms', count: 4 },
      { topicSlug: 'ds-eval', topicName: 'Model Evaluation & Metrics', count: 3 },
      { topicSlug: 'ds-features', topicName: 'Feature Engineering & Bias-Variance', count: 3 },
    ],
    subjects: [
      {
        name: 'Machine Learning & Modeling',
        topics: [
          { name: 'Machine Learning Algorithms', slug: 'ds-ml' },
          { name: 'Model Evaluation & Metrics', slug: 'ds-eval' },
          { name: 'Feature Engineering & Bias-Variance', slug: 'ds-features' },
        ],
      },
    ],
    questions: [
      q('ds-ml', 'easy', 'Which algorithm is supervised?', ['K-Means Clustering', 'PCA', 'Random Forest Classifier', 'DBSCAN'], 2, 'Random Forest learns from labeled target data.'),
      q('ds-ml', 'medium', 'How does Random Forest reduce variance compared to a single Decision Tree?', ['By bagging (bootstrap aggregating) and random feature subsets across many trees', 'By removing all features', 'By increasing tree depth to infinity', 'By using linear regression'], 0, 'Averaging decorrelated trees lowers variance significantly.'),
      q('ds-ml', 'medium', 'What is the role of the sigmoid function in Logistic Regression?', ['Maps linear log-odds into a probability between 0 and 1', 'Sorts features', 'Clusters unlabeled points', 'Computes R-squared'], 0, 'Sigmoid squashes real numbers into (0, 1).'),
      q('ds-ml', 'hard', 'How does Gradient Boosting differ from Bagging (Random Forest)?', ['Boosting trains trees sequentially to correct prior residual errors; Bagging trains independent trees in parallel', 'Bagging is sequential', 'Boosting cannot do regression', 'They are identical'], 0, 'Boosting reduces bias via sequential error correction.'),
      q('ds-eval', 'medium', 'On a highly imbalanced fraud dataset (1% fraud), why is Accuracy misleading?', ['Predicting "not fraud" for every case already gets 99% accuracy while catching 0% of fraud', 'Accuracy requires deep learning', 'Accuracy only works for regression', 'Accuracy cannot exceed 50%'], 0, 'Precision, Recall, F1-score, and PR-AUC are far more informative on imbalanced classes.'),
      q('ds-eval', 'easy', 'What does Recall (Sensitivity) measure?', ['TP / (TP + FN) — the proportion of actual positives correctly identified', 'TP / (TP + FP)', 'TN / Total', 'MSE'], 0, 'Recall captures how few actual positives were missed.'),
      q('ds-eval', 'medium', 'Which metric penalizes large regression errors most heavily?', ['MAE', 'RMSE', 'R-squared', 'Accuracy'], 1, 'Squaring residuals before averaging amplifies large outliers in RMSE.'),
      q('ds-features', 'medium', 'What causes Overfitting?', ['A model with too much capacity memorizing training noise, performing poorly on unseen data', 'Too much training data', 'High bias', 'Feature scaling'], 0, 'Overfitting exhibits low training error and high validation error.'),
      q('ds-features', 'easy', 'Why must scaling (`StandardScaler`) be fit ONLY on training data and then applied to test data?', ['To prevent data leakage from the test distribution into training', 'Because test sets have no columns', 'To speed up CSV loading', 'Scikit-learn requires it syntactically'], 0, 'Fitting scalers on test data leaks future distribution statistics.'),
      q('ds-features', 'hard', 'How does L1 (Lasso) regularization differ from L2 (Ridge)?', ['L1 can shrink less useful weights to exactly zero (feature selection); L2 shrinks weights smoothly toward zero', 'L2 sets weights to zero', 'L1 increases overfitting', 'Neither affects weights'], 0, 'L1 induces sparsity via absolute-value penalties.'),
      q('ds-eval', 'medium', 'What is k-fold Cross-Validation used for?', ['Reliably estimating generalization performance and tuning hyperparameters across multiple splits', 'Encoding text', 'Removing outliers', 'Deploying APIs'], 0, 'k-fold CV reduces variance of a single train/val split.'),
      q('ds-ml', 'easy', 'Which technique reduces high-dimensional correlated features into orthogonal principal components?', ['PCA (Principal Component Analysis)', 'KNN', 'Naive Bayes', 'AdaBoost'], 0, 'PCA projects data onto directions of maximum variance.'),
    ],
  },
  {
    name: 'AI/ML Engineer',
    slug: 'ai-ml-engineer',
    description:
      'Deep Learning, Transformers, LLMs, RAG architectures, MLOps, and production AI deployment.',
    icon: 'Sparkles',
    skills: ['Deep Learning & Neural Nets', 'NLP & Transformers', 'LLMs & RAG', 'MLOps & Serving'],
    quizDistribution: [
      { topicSlug: 'aiml-dl', topicName: 'Neural Networks & Deep Learning', count: 3 },
      { topicSlug: 'aiml-nlp', topicName: 'Transformers & LLMs', count: 4 },
      { topicSlug: 'aiml-ops', topicName: 'RAG & MLOps', count: 3 },
    ],
    subjects: [
      {
        name: 'Deep Learning & Transformers',
        topics: [
          { name: 'Neural Networks & Deep Learning', slug: 'aiml-dl' },
          { name: 'Transformers & LLMs', slug: 'aiml-nlp' },
        ],
      },
      {
        name: 'Production AI',
        topics: [{ name: 'RAG & MLOps', slug: 'aiml-ops' }],
      },
    ],
    questions: [
      q('aiml-dl', 'easy', 'Why do neural networks need non-linear activation functions like ReLU?', ['Without non-linearity, stacked layers collapse into a single linear transformation', 'To make weights integers', 'To avoid GPU usage', 'To sort outputs'], 0, 'Non-linear activations allow networks to approximate complex functions.'),
      q('aiml-dl', 'medium', 'What problem do Residual Connections (skip connections) in ResNets solve?', ['Vanishing gradients and degradation in very deep networks', 'Lack of GPUs', 'Tokenization', 'SQL injection'], 0, 'Skip connections let gradients flow directly through identity shortcuts.'),
      q('aiml-dl', 'medium', 'What is Dropout during neural network training?', ['Randomly zeroing a fraction of activations during training to prevent co-adaptation and overfitting', 'Deleting the test set', 'Removing the optimizer', 'Increasing batch size'], 0, 'Dropout acts as an ensemble regularizer during training.'),
      q('aiml-nlp', 'medium', 'What mechanism allows Transformer models to weigh relationships across all tokens in parallel?', ['Self-Attention', 'Recurrent hidden states', 'Convolutional pooling', 'Bag of Words'], 0, 'Self-attention computes Query-Key-Value interactions across sequence positions in parallel.'),
      q('aiml-nlp', 'easy', 'In LLM generation, what does increasing the `temperature` parameter do?', ['Increases randomness/creativity by flattening the next-token probability distribution', 'Makes responses deterministic', 'Shortens context window', 'Retrains weights'], 0, 'Lower temperature makes outputs focused; higher temperature increases diversity.'),
      q('aiml-nlp', 'hard', 'Why do Transformers require Positional Encodings?', ['Because self-attention is permutation-invariant and lacks inherent token order awareness', 'To compress images', 'To encrypt prompts', 'To quantize FP32'], 0, 'Positional encodings inject sequence order into token embeddings.'),
      q('aiml-nlp', 'medium', 'What is LoRA (Low-Rank Adaptation) in LLM fine-tuning?', ['Injecting small trainable low-rank matrices while freezing base weights to cut memory/compute cost', 'Deleting attention heads', 'Training from scratch', 'A database engine'], 0, 'LoRA enables parameter-efficient fine-tuning on consumer hardware.'),
      q('aiml-ops', 'easy', 'What does RAG (Retrieval-Augmented Generation) do?', ['Retrieves relevant external documents via embeddings/search and grounds LLM responses in that context', 'Trains an LLM from scratch daily', 'Compresses PNGs', 'Replaces HTTP'], 0, 'RAG reduces hallucinations and adds up-to-date private knowledge without retraining.'),
      q('aiml-ops', 'medium', 'Which database type stores dense vector embeddings for semantic similarity search?', ['Vector Database (e.g., Pinecone, pgvector, Qdrant)', 'CSV file only', 'DNS server', 'SMTP server'], 0, 'Vector DBs index high-dimensional embeddings using ANN algorithms like HNSW.'),
      q('aiml-ops', 'hard', 'What is Model Quantization (e.g., FP16 to INT4)?', ['Reducing numerical precision of weights to shrink memory footprint and speed up inference', 'Adding more layers', 'Increasing learning rate', 'Splitting train/test'], 0, 'Quantization lowers VRAM requirements with minimal accuracy drop.'),
      q('aiml-dl', 'easy', 'Which optimizer combines momentum with adaptive per-parameter learning rates?', ['Adam', 'SGD without momentum', 'K-Means', 'Apriori'], 0, 'Adam tracks first and second moments of gradients.'),
      q('aiml-ops', 'medium', 'What is Data Drift in production ML monitoring?', ['Statistical shift in incoming live feature distributions compared to training data', 'Server reboot', 'Git merge conflict', 'CSS overflow'], 0, 'Monitoring feature drift warns when models need retraining.'),
    ],
  },
  {
    name: 'DevOps Engineer',
    slug: 'devops-engineer',
    description:
      'Linux, Git, Docker, Kubernetes, CI/CD pipelines, Cloud (AWS/GCP), and Infrastructure as Code.',
    icon: 'Container',
    skills: ['Linux & Networking', 'Docker & Containers', 'Kubernetes', 'CI/CD & Cloud IaC'],
    quizDistribution: [
      { topicSlug: 'devops-linux', topicName: 'Linux, Git & Networking', count: 3 },
      { topicSlug: 'devops-docker', topicName: 'Docker & Kubernetes', count: 4 },
      { topicSlug: 'devops-cicd', topicName: 'CI/CD & Infrastructure as Code', count: 3 },
    ],
    subjects: [
      {
        name: 'Systems & Containers',
        topics: [
          { name: 'Linux, Git & Networking', slug: 'devops-linux' },
          { name: 'Docker & Kubernetes', slug: 'devops-docker' },
        ],
      },
      {
        name: 'Automation & Cloud',
        topics: [{ name: 'CI/CD & Infrastructure as Code', slug: 'devops-cicd' }],
      },
    ],
    questions: [
      q('devops-linux', 'easy', 'Which Linux command displays active listening TCP/UDP sockets and ports?', ['ss -tulnp', 'mkdir -p', 'chmod 777', 'cat /etc/hosts'], 0, '`ss` (or `netstat`) inspects network sockets and listening ports.'),
      q('devops-linux', 'medium', 'What does `chmod 750 script.sh` set?', ['Owner: rwx (7), Group: r-x (5), Others: --- (0)', 'Owner: r-- only', 'Everyone: rwx', 'Deletes the file'], 0, '7=4+2+1 (rwx), 5=4+1 (r-x), 0=none.'),
      q('devops-linux', 'medium', 'How does `git rebase` differ from `git merge`?', ['Rebase replays commits linearly onto a new base; merge preserves branch history with a merge commit', 'Rebase deletes commits permanently', 'Merge removes commit messages', 'They are identical'], 0, 'Rebase creates a clean linear commit history.'),
      q('devops-docker', 'easy', 'How does a Docker Container differ from a Virtual Machine?', ['Containers share the host OS kernel via namespaces/cgroups, whereas VMs emulate full guest OS kernels', 'Containers require separate hypervisors per app', 'VMs are lighter than containers', 'Containers only run Java'], 0, 'Sharing the host kernel makes containers start in milliseconds with minimal overhead.'),
      q('devops-docker', 'medium', 'In a Dockerfile, why should `COPY package*.json ./` and `npm ci` come BEFORE `COPY . .`?', ['To leverage Docker layer caching so dependencies aren’t reinstalled when only source code changes', 'Docker requires JSON first syntactically', 'To delete node_modules', 'To expose port 80'], 0, 'Ordering stable layers first maximizes build cache hits.'),
      q('devops-docker', 'medium', 'In Kubernetes, what is the smallest deployable computing unit?', ['Node', 'Pod', 'Cluster', 'Ingress'], 1, 'A Pod wraps one or more tightly coupled containers sharing network/storage.'),
      q('devops-docker', 'hard', 'What Kubernetes object maintains a stable virtual IP and load-balances traffic across dynamic Pods?', ['ConfigMap', 'Service', 'Secret', 'DaemonSet'], 1, 'A Service abstracts ephemeral Pod IPs behind a stable endpoint.'),
      q('devops-cicd', 'easy', 'What is Continuous Integration (CI)?', ['Automatically building and running tests on every code commit/PR to catch regressions early', 'Manually FTPing files once a year', 'Writing SQL queries', 'Creating mockups'], 0, 'CI automates build and test verification on every push.'),
      q('devops-cicd', 'medium', 'What is Blue-Green Deployment?', ['Running two identical environments and switching router traffic from old (Blue) to verified new (Green) for near-zero downtime', 'Using blue terminal themes', 'Deleting production before testing', 'Scaling down to zero'], 0, 'Blue-Green enables instant traffic cutover and fast rollback.'),
      q('devops-cicd', 'medium', 'What does Terraform provide in DevOps?', ['Declarative Infrastructure as Code (IaC) to provision and version cloud resources', 'Container runtime', 'Java compiler', 'Email server'], 0, 'Terraform manages cloud infrastructure declaratively via state files.'),
      q('devops-cicd', 'hard', 'Why should Terraform state files be stored remotely (e.g., S3 with locking) in team workflows?', ['To share single source-of-truth state and prevent concurrent conflicting applies', 'To reduce RAM usage', 'To speed up DNS', 'Local state cannot create VPCs'], 0, 'Remote backends with state locking prevent race conditions across engineers.'),
      q('devops-linux', 'easy', 'Which HTTP reverse proxy / web server is widely used for TLS termination and load balancing?', ['Nginx', 'SQLite', 'Jest', 'Babel'], 0, 'Nginx excels at reverse proxying, static serving, and TLS termination.'),
    ],
  },
];

export const GOVERNMENT_EXAMS_DATA = [
  {
    name: 'APPSC Group 2',
    slug: 'appsc-group-2',
    description:
      'Complete Andhra Pradesh Public Service Commission Group 2 preparation covering Screening & Mains subjects including AP History & Economy.',
    icon: 'Landmark',
    eligibility: 'Any Bachelor’s Degree',
    quizDistribution: [
      { topicSlug: 'indian-history', topicName: 'Indian History', count: 1 },
      { topicSlug: 'indian-polity', topicName: 'Indian Polity', count: 2 },
      { topicSlug: 'indian-economy', topicName: 'Indian Economy', count: 1 },
      { topicSlug: 'geography', topicName: 'Geography', count: 1 },
      { topicSlug: 'general-studies', topicName: 'General Studies', count: 1 },
      { topicSlug: 'current-affairs', topicName: 'Current Affairs', count: 1 },
      { topicSlug: 'ap-history', topicName: 'Andhra Pradesh History', count: 2 },
      { topicSlug: 'ap-economy', topicName: 'Andhra Pradesh Economy', count: 1 },
    ],
    subjects: [
      {
        name: 'General Studies & National Subjects',
        topics: [
          { name: 'General Studies', slug: 'general-studies' },
          { name: 'Indian History', slug: 'indian-history' },
          { name: 'Indian Polity', slug: 'indian-polity' },
          { name: 'Indian Economy', slug: 'indian-economy' },
          { name: 'Geography', slug: 'geography' },
          { name: 'Current Affairs', slug: 'current-affairs' },
        ],
      },
      {
        name: 'Andhra Pradesh Special',
        topics: [
          { name: 'Andhra Pradesh History', slug: 'ap-history' },
          { name: 'Andhra Pradesh Economy', slug: 'ap-economy' },
        ],
      },
    ],
    questions: [
      // Indian History (4)
      q('indian-history', 'easy', 'Who founded the Satavahana dynasty in the Deccan?', ['Simuka', 'Gautamiputra Satakarni', 'Pulakeshin II', 'Ashoka'], 0, 'Simuka is regarded as the founder of the Satavahana dynasty.'),
      q('indian-history', 'medium', 'During which movement did Mahatma Gandhi give the slogan "Do or Die"?', ['Non-Cooperation Movement', 'Civil Disobedience Movement', 'Quit India Movement (1942)', 'Swadeshi Movement'], 2, 'The Quit India Movement launched in August 1942 carried the "Do or Die" call.'),
      q('indian-history', 'medium', 'Which session of the Indian National Congress adopted the resolution for Poorna Swaraj?', ['Lahore Session, 1929', 'Surat Session, 1907', 'Calcutta Session, 1920', 'Belgaum Session, 1924'], 0, 'Presided by Jawaharlal Nehru in December 1929, the Lahore Session declared Poorna Swaraj.'),
      q('indian-history', 'hard', 'Who wrote the famous work "Gathasaptasati" in Prakrit?', ['Hala', 'Nagarjuna', 'Banabhatta', 'Kalidasa'], 0, 'Satavahana king Hala compiled the Prakrit anthology Gathasaptasati.'),

      // Indian Polity (4)
      q('indian-polity', 'easy', 'Which Article of the Indian Constitution abolishes Untouchability?', ['Article 14', 'Article 17', 'Article 21', 'Article 32'], 1, 'Article 17 abolishes untouchability and forbids its practice in any form.'),
      q('indian-polity', 'medium', 'Which Constitutional Amendment introduced Panchayati Raj institutions in Part IX?', ['42nd Amendment', '44th Amendment', '73rd Amendment', '86th Amendment'], 2, 'The 73rd Constitutional Amendment Act, 1992 gave constitutional status to Panchayati Raj.'),
      q('indian-polity', 'medium', 'Who called Article 32 (Right to Constitutional Remedies) the "heart and soul" of the Constitution?', ['Dr. Rajendra Prasad', 'Dr. B.R. Ambedkar', 'Jawaharlal Nehru', 'Sardar Patel'], 1, 'Dr. B.R. Ambedkar described Article 32 as the heart and soul of the Constitution.'),
      q('indian-polity', 'hard', 'Under which Schedule of the Constitution are Anti-Defection provisions placed?', ['8th Schedule', '9th Schedule', '10th Schedule', '11th Schedule'], 2, 'Added by the 52nd Amendment (1985), the 10th Schedule covers anti-defection.'),

      // Indian Economy (3)
      q('indian-economy', 'easy', 'Which institution serves as the central bank and monetary authority of India?', ['SEBI', 'NABARD', 'Reserve Bank of India (RBI)', 'NITI Aayog'], 2, 'RBI regulates currency issuance, monetary policy, and banking.'),
      q('indian-economy', 'medium', 'What does Repo Rate refer to in RBI monetary policy?', ['The rate at which RBI lends short-term funds to commercial banks against securities', 'The rate banks pay on savings accounts', 'The corporate income tax rate', 'The foreign exchange reserve ratio'], 0, 'Repo rate is the policy rate for short-term RBI liquidity injection to banks.'),
      q('indian-economy', 'medium', 'Which Constitutional Amendment introduced the Goods and Services Tax (GST) in India?', ['99th Amendment', '101st Amendment', '103rd Amendment', '105th Amendment'], 1, 'The 101st Amendment Act enabled nationwide GST implementation from July 2017.'),

      // Geography (3)
      q('geography', 'easy', 'Which river is known as the "Dakshina Ganga" and flows through Andhra Pradesh into the Bay of Bengal?', ['Krishna', 'Godavari', 'Penna', 'Tungabhadra'], 1, 'The Godavari is India’s second-longest river and is called Dakshina Ganga.'),
      q('geography', 'medium', 'Which coastal region of Andhra Pradesh lies between the Godavari and Krishna deltas?', ['Konaseema / Kolleru basin', 'Rann of Kutch', 'Malabar Coast', 'Konkan Coast'], 0, 'Kolleru Lake is a major freshwater lake situated between the Krishna and Godavari deltas.'),
      q('geography', 'medium', 'Which soil type is best suited for cotton cultivation in the Deccan plateau?', ['Alluvial soil', 'Black Cotton (Regur) soil', 'Laterite soil', 'Peaty soil'], 1, 'Regur/Black soil retains moisture well and is ideal for cotton.'),

      // General Studies (3)
      q('general-studies', 'easy', 'Which gas makes up approximately 78% of Earth’s atmosphere?', ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Argon'], 1, 'Nitrogen accounts for ~78% of dry atmospheric air.'),
      q('general-studies', 'medium', 'Which vitamin deficiency causes Scurvy?', ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'], 2, 'Vitamin C (ascorbic acid) deficiency leads to scurvy.'),
      q('general-studies', 'medium', 'What is the SI unit of electrical resistance?', ['Volt', 'Ampere', 'Ohm', 'Watt'], 2, 'Electrical resistance is measured in Ohms (Ω).'),

      // Current Affairs (3)
      q('current-affairs', 'easy', 'Which Indian space agency successfully landed Chandrayaan-3 near the lunar south pole?', ['DRDO', 'ISRO', 'BARC', 'HAL'], 1, 'ISRO’s Chandrayaan-3 Vikram lander achieved a historic lunar south pole soft landing.'),
      q('current-affairs', 'medium', 'What does India’s Digital Public Infrastructure (DPI) flagship payment rail stand for?', ['UPI – Unified Payments Interface', 'RTGS – Retail Tax Gateway', 'IFSC – Indian Finance Standard', 'SWIFT'], 0, 'UPI powers real-time interoperable digital payments across India.'),
      q('current-affairs', 'medium', 'Which international grouping did India host the 2023 Summit for under "Vasudhaiva Kutumbakam"?', ['G7', 'G20', 'ASEAN', 'SAARC'], 1, 'India held the G20 Presidency and hosted the New Delhi Leaders’ Summit in 2023.'),

      // AP History (4)
      q('ap-history', 'medium', 'Who was the prominent Kakatiya ruler who shifted the capital to Orugallu (Warangal) and strengthened administration?', ['Ganapatideva', 'Rudradeva', 'Prataparudra II', 'Prola I'], 0, 'Ganapatideva consolidated the Kakatiya empire and completed the Warangal fort.'),
      q('ap-history', 'easy', 'Who fasted unto death in 1952 demanding a separate Telugu-speaking Andhra State?', ['Tanguturi Prakasam', 'Potti Sriramulu', 'Kandukuri Veeresalingam', 'Alluri Sitarama Raju'], 1, 'Potti Sriramulu’s 58-day fast led to the formation of Andhra State on October 1, 1953.'),
      q('ap-history', 'medium', 'Who led the Rampa Rebellion (1922–1924) against British forest laws in Andhra?', ['Alluri Sitarama Raju', 'Duggirala Gopalakrishnayya', 'Pingali Venkayya', 'Unnava Lakshminarayana'], 0, 'Alluri Sitarama Raju led the tribal uprising in the Manyam/Rampa region.'),
      q('ap-history', 'hard', 'Which social reformer from Rajahmundry championed widow remarriage and founded Hitakarini Samaj?', ['Gurajada Apparao', 'Kandukuri Veeresalingam Pantulu', 'Raghupati Venkataratnam Naidu', 'Komarraju Lakshmana Rao'], 1, 'Kandukuri Veeresalingam is hailed as the pioneer of the Telugu renaissance.'),

      // AP Economy (3)
      q('ap-economy', 'easy', 'Which major deep-water port in Andhra Pradesh is one of India’s largest cargo-handling ports?', ['Visakhapatnam Port', 'Kandla Port', 'Haldia Port', 'Mormugao Port'], 0, 'Visakhapatnam Port is a premier major port on India’s east coast.'),
      q('ap-economy', 'medium', 'What is the primary goal of the Polavaram Multi-purpose Project in Andhra Pradesh?', ['Irrigation, drinking water, and hydroelectric power utilizing Godavari waters', 'Solar power generation only', 'Metro rail transit', 'Coal mining'], 0, 'Polavaram is a National Project on the Godavari river providing irrigation and power.'),
      q('ap-economy', 'medium', 'Which sector employs the largest share of Andhra Pradesh’s workforce while agriculture transitions toward horticulture and aquaculture?', ['Agriculture & Allied sectors (including aquaculture)', 'Aerospace manufacturing', 'Diamond mining', 'Shipbuilding only'], 0, 'AP leads India in aquaculture/fisheries and has a high workforce share in agriculture & allied activities.'),
    ],
  },
  {
    name: 'APPSC Group 1',
    slug: 'appsc-group-1',
    description:
      'Premier civil services preparation for APPSC Group 1 covering History, Polity, Economy, Science & Tech, and Ethics.',
    icon: 'Award',
    eligibility: 'Bachelor’s Degree',
    quizDistribution: [
      { topicSlug: 'g1-polity', topicName: 'Constitution & Governance', count: 3 },
      { topicSlug: 'g1-history', topicName: 'Modern History & Culture', count: 3 },
      { topicSlug: 'g1-economy', topicName: 'Economy & AP Development', count: 2 },
      { topicSlug: 'g1-scitech', topicName: 'Science, Tech & Environment', count: 2 },
    ],
    subjects: [
      {
        name: 'Prelims & Mains Core',
        topics: [
          { name: 'Constitution & Governance', slug: 'g1-polity' },
          { name: 'Modern History & Culture', slug: 'g1-history' },
          { name: 'Economy & AP Development', slug: 'g1-economy' },
          { name: 'Science, Tech & Environment', slug: 'g1-scitech' },
        ],
      },
    ],
    questions: [
      q('g1-polity', 'medium', 'Which doctrine did the Supreme Court establish in Kesavananda Bharati (1973)?', ['Basic Structure Doctrine', 'Doctrine of Eclipse only', 'Presidential Supremacy', 'Unitary Federalism'], 0, 'Parliament cannot alter the Basic Structure of the Constitution under Article 368.'),
      q('g1-polity', 'hard', 'Under which Article can the President proclaim a Financial Emergency in India?', ['Article 352', 'Article 356', 'Article 360', 'Article 368'], 2, 'Article 360 empowers proclamation of Financial Emergency (never invoked so far).'),
      q('g1-polity', 'easy', 'Who appoints the Chairman of a State Public Service Commission (like APPSC)?', ['Prime Minister', 'Governor of the State', 'Chief Justice of India', 'Speaker'], 1, 'The Governor appoints SPSC members, though removal is by the President.'),
      q('g1-polity', 'medium', 'Which Constitutional body recommends tax devolution between the Union and States?', ['NITI Aayog', 'Finance Commission (Article 280)', 'GST Council', 'CAG'], 1, 'The Finance Commission recommends vertical and horizontal tax sharing.'),
      q('g1-history', 'medium', 'Who presided over the First Session of the Indian National Congress in Bombay (1885)?', ['A.O. Hume', 'W.C. Bonnerjee', 'Dadabhai Naoroji', 'Surendranath Banerjee'], 1, 'Womesh Chandra Bonnerjee was the first President of INC.'),
      q('g1-history', 'easy', 'Which Satavahana ruler is praised in the Nasik Prashasti by his mother Gautami Balasri?', ['Simuka', 'Gautamiputra Satakarni', 'Yajna Sri Satakarni', 'Vashishtiputra Pulamavi'], 1, 'The Nasik inscription celebrates Gautamiputra Satakarni’s victories.'),
      q('g1-history', 'hard', 'Who wrote "Andhra Pradesh Darshini" / "Kanyasulkam", a landmark social play in Telugu?', ['Gurajada Apparao', 'Sri Sri', 'Viswanatha Satyanarayana', 'C. Narayana Reddy'], 0, 'Gurajada Apparao authored Kanyasulkam in spoken Telugu dialect.'),
      q('g1-economy', 'medium', 'What does Fiscal Deficit represent in government budgeting?', ['Total expenditure minus total receipts excluding borrowings', 'Total exports minus imports', 'RBI profit minus taxes', 'Revenue receipts minus subsidies'], 0, 'Fiscal deficit reflects the government’s total borrowing requirement.'),
      q('g1-economy', 'easy', 'What is the primary mandate of NITI Aayog?', ['Cooperative federalism and strategic policy think-tank guidance', 'Issuing currency notes', 'Conducting UPSC exams', 'Auditing PSU accounts'], 0, 'NITI Aayog serves as the Government of India’s premier policy think-tank.'),
      q('g1-scitech', 'medium', 'Which orbit is used by communication satellites like INSAT/GSAT to stay fixed above a point on Earth?', ['Low Earth Orbit (LEO)', 'Geostationary Orbit (~35,786 km)', 'Sun-Synchronous Orbit', 'Lunar Transfer Orbit'], 1, 'Geostationary satellites match Earth’s rotational period over the equator.'),
      q('g1-scitech', 'easy', 'Which international agreement focuses on phasing down ozone-depleting substances?', ['Kyoto Protocol', 'Montreal Protocol', 'Basel Convention', 'Ramsar Convention'], 1, 'The 1987 Montreal Protocol protects the stratospheric ozone layer.'),
      q('g1-scitech', 'hard', 'What does CRISPR-Cas9 enable in biotechnology?', ['Precise targeted genome editing', 'Solar desalination', 'Nuclear fusion', 'Cloud seeding'], 0, 'CRISPR-Cas9 allows targeted DNA cutting and editing.'),
    ],
  },
  {
    name: 'APPSC Group 3',
    slug: 'appsc-group-3',
    description:
      'Targeted preparation for APPSC Group 3 (Panchayat Secretary): Rural Development, 73rd Amendment, General Studies, and AP schemes.',
    icon: 'Building2',
    eligibility: 'Degree / Equivalent',
    quizDistribution: [
      { topicSlug: 'g3-panchayat', topicName: 'Panchayati Raj & Rural Dev', count: 4 },
      { topicSlug: 'g3-gs', topicName: 'General Studies & Mental Ability', count: 3 },
      { topicSlug: 'g3-ap', topicName: 'AP Governance & Schemes', count: 3 },
    ],
    subjects: [
      {
        name: 'Rural Administration & GS',
        topics: [
          { name: 'Panchayati Raj & Rural Dev', slug: 'g3-panchayat' },
          { name: 'General Studies & Mental Ability', slug: 'g3-gs' },
          { name: 'AP Governance & Schemes', slug: 'g3-ap' },
        ],
      },
    ],
    questions: [
      q('g3-panchayat', 'easy', 'Which committee recommended the three-tier Panchayati Raj system in 1957?', ['Ashok Mehta Committee', 'Balwant Rai Mehta Committee', 'Sarkaria Commission', 'Gadgil Committee'], 1, 'Balwant Rai Mehta recommended Gram Panchayat, Panchayat Samiti, and Zilla Parishad.'),
      q('g3-panchayat', 'medium', 'Which Constitutional Schedule lists the 29 functional subjects of Panchayats?', ['10th Schedule', '11th Schedule', '12th Schedule', '7th Schedule'], 1, 'The 11th Schedule (Article 243G) enumerates 29 Panchayat subjects.'),
      q('g3-panchayat', 'medium', 'What is the minimum percentage of seats reserved for women in Panchayati Raj institutions under Article 243D?', ['25%', '33% (one-third)', '15%', '50% mandatory nationwide'], 1, 'Article 243D mandates at least one-third reservation for women (many states raised it to 50%).'),
      q('g3-panchayat', 'easy', 'Who comprises the Gram Sabha?', ['All registered voters in the village panchayat area', 'Only the Sarpanch and Ward members', 'District Collector and MPs', 'School teachers'], 0, 'Every adult registered in the electoral roll of a village is part of the Gram Sabha.'),
      q('g3-gs', 'easy', 'If a train travels 180 km in 3 hours, what is its speed in m/s?', ['16.67 m/s', '60 m/s', '20 m/s', '15 m/s'], 0, '60 km/h * (5/18) = 16.67 m/s.'),
      q('g3-gs', 'medium', 'Which blood cells carry oxygen via hemoglobin?', ['White Blood Cells', 'Red Blood Cells (Erythrocytes)', 'Platelets', 'Plasma proteins'], 1, 'Hemoglobin in RBCs binds and transports oxygen.'),
      q('g3-gs', 'medium', 'Complete the series: 3, 9, 27, 81, ?', ['162', '243', '324', '108'], 1, 'Each term multiplies by 3: 81 × 3 = 243.'),
      q('g3-ap', 'easy', 'What is the flagship decentralized village-level service delivery hub in Andhra Pradesh?', ['Village / Ward Secretariats (Grama/Ward Sachivalayam)', 'Zonal Railways', 'Stock Exchange', 'Central Excise'], 0, 'Grama & Ward Sachivalayams deliver citizen services at the grassroots level.'),
      q('g3-ap', 'medium', 'Which river project is central to Rayalaseema and Nellore irrigation via Srisailam?', ['Pothireddypadu Head Regulator / Telugu Ganga', 'Bhakra Nangal', 'Hirakud', 'Tehri'], 0, 'Srisailam/Pothireddypadu canals supply Rayalaseema & Telugu Ganga.'),
      q('g3-ap', 'medium', 'MGNREGA guarantees how many days of wage employment per financial year to a rural household?', ['50 days', '100 days', '180 days', '365 days'], 1, 'MGNREGA provides a legal guarantee of at least 100 days of unskilled wage work.'),
      q('g3-gs', 'easy', 'Which Indian state has the longest coastline on the Bay of Bengal after Gujarat on the west coast?', ['Andhra Pradesh (2nd longest coastline in India)', 'Odisha', 'Kerala', 'Goa'], 0, 'Andhra Pradesh has ~974 km of coastline, second only to Gujarat.'),
      q('g3-panchayat', 'hard', 'Under Article 243-I, who constitutes the State Finance Commission every 5 years?', ['Chief Minister', 'Governor of the State', 'RBI Governor', 'Union Finance Minister'], 1, 'The State Governor constitutes the State Finance Commission quinquennially.'),
    ],
  },
  {
    name: 'APPSC Group 4',
    slug: 'appsc-group-4',
    description:
      'Focused practice for APPSC Group 4 (Junior Assistant): General Studies, Arithmetic, Reasoning, and English/Telugu comprehension.',
    icon: 'FileText',
    eligibility: 'Bachelor’s Degree',
    quizDistribution: [
      { topicSlug: 'g4-gs', topicName: 'General Studies & Current Events', count: 4 },
      { topicSlug: 'g4-aptitude', topicName: 'Arithmetic & Logical Reasoning', count: 3 },
      { topicSlug: 'g4-english', topicName: 'General English & Comprehension', count: 3 },
    ],
    subjects: [
      {
        name: 'Group 4 Core Sections',
        topics: [
          { name: 'General Studies & Current Events', slug: 'g4-gs' },
          { name: 'Arithmetic & Logical Reasoning', slug: 'g4-aptitude' },
          { name: 'General English & Comprehension', slug: 'g4-english' },
        ],
      },
    ],
    questions: [
      q('g4-gs', 'easy', 'Which city is famous as the "City of Destiny" in Andhra Pradesh?', ['Vijayawada', 'Visakhapatnam', 'Tirupati', 'Kurnool'], 1, 'Visakhapatnam is popularly known as the City of Destiny.'),
      q('g4-gs', 'medium', 'Which festival in Andhra Pradesh celebrates the harvest in January?', ['Sankranti', 'Onam', 'Bihu', 'Lohri'], 0, 'Makar Sankranti is celebrated across AP over Bhogi, Sankranti, and Kanuma.'),
      q('g4-gs', 'easy', 'Who was the first Chief Minister of Andhra State (1953)?', ['Neelam Sanjiva Reddy', 'Tanguturi Prakasam Pantulu', 'Kasu Brahmananda Reddy', 'N.T. Rama Rao'], 1, 'Tanguturi Prakasam ("Andhra Kesari") served as the first Chief Minister of Andhra State.'),
      q('g4-gs', 'medium', 'Which wildlife sanctuary in AP is famous for mangroves and fishing cats?', ['Coringa Wildlife Sanctuary', 'Kaziranga', 'Gir Forest', 'Jim Corbett'], 0, 'Coringa near Kakinada is India’s second-largest mangrove ecosystem.'),
      q('g4-aptitude', 'easy', 'What is 15% of 400?', ['45', '60', '75', '50'], 1, '0.15 × 400 = 60.'),
      q('g4-aptitude', 'medium', 'A shopkeeper buys an item for ₹500 and sells it for ₹600. What is the profit percentage?', ['15%', '20%', '25%', '10%'], 1, 'Profit = 100; (100/500) × 100 = 20%.'),
      q('g4-aptitude', 'medium', 'If 8 workers finish a task in 6 days, how many days will 12 workers take at the same rate?', ['4 days', '5 days', '9 days', '3 days'], 0, 'Total work = 48 worker-days; 48 / 12 = 4 days.'),
      q('g4-english', 'easy', 'Choose the correct synonym of "Pragmatic":', ['Realistic & practical', 'Careless', 'Imaginary', 'Aggressive'], 0, 'Pragmatic means dealing with things sensibly and realistically.'),
      q('g4-english', 'medium', 'Identify the grammatically correct sentence:', ['Neither the manager nor the employees was present.', 'Neither the manager nor the employees were present.', 'Neither the manager or employees were present.', 'Neither manager nor employees was present.'], 1, 'With "neither...nor", the verb agrees with the nearer subject ("employees" -> were).'),
      q('g4-english', 'medium', 'Choose the antonym of "Ephemeral":', ['Temporary', 'Permanent / Enduring', 'Fragile', 'Brief'], 1, 'Ephemeral means short-lived; permanent is its opposite.'),
      q('g4-aptitude', 'easy', 'Find the odd one out: 16, 25, 36, 48, 64.', ['16', '25', '48', '64'], 2, 'All except 48 are perfect squares.'),
      q('g4-gs', 'medium', 'Which constitutional article provides for a Uniform Civil Code as a Directive Principle?', ['Article 40', 'Article 44', 'Article 48', 'Article 51'], 1, 'Article 44 under DPSP directs the state to endeavor toward a Uniform Civil Code.'),
    ],
  },
  {
    name: 'SSC',
    slug: 'ssc',
    description:
      'Staff Selection Commission (CGL / CHSL) prep: Quantitative Aptitude, Reasoning, English, and General Awareness.',
    icon: 'Compass',
    skills: ['Quantitative Aptitude', 'General Intelligence', 'English Comprehension', 'General Awareness'],
    quizDistribution: [
      { topicSlug: 'ssc-quant', topicName: 'Quantitative Aptitude', count: 3 },
      { topicSlug: 'ssc-reasoning', topicName: 'General Intelligence & Reasoning', count: 3 },
      { topicSlug: 'ssc-english', topicName: 'English Comprehension', count: 2 },
      { topicSlug: 'ssc-ga', topicName: 'General Awareness', count: 2 },
    ],
    subjects: [
      {
        name: 'SSC Tier 1 & 2 Pillars',
        topics: [
          { name: 'Quantitative Aptitude', slug: 'ssc-quant' },
          { name: 'General Intelligence & Reasoning', slug: 'ssc-reasoning' },
          { name: 'English Comprehension', slug: 'ssc-english' },
          { name: 'General Awareness', slug: 'ssc-ga' },
        ],
      },
    ],
    questions: [
      q('ssc-quant', 'medium', 'If x + 1/x = 5, what is x² + 1/x²?', ['25', '23', '27', '21'], 1, '(x + 1/x)² = x² + 1/x² + 2 => 25 - 2 = 23.'),
      q('ssc-quant', 'easy', 'The average of 5 consecutive numbers is 20. What is the largest number?', ['22', '24', '21', '25'], 0, 'Numbers are 18, 19, 20, 21, 22; largest is 22.'),
      q('ssc-quant', 'hard', 'What is the value of sin² 30° + cos² 30°?', ['0', '0.5', '1', '2'], 2, 'Fundamental trigonometric identity: sin²θ + cos²θ = 1.'),
      q('ssc-reasoning', 'easy', 'If CAT = 24 (3+1+20), what is DOG?', ['26', '27', '24', '28'], 0, 'D(4) + O(15) + G(7) = 26.'),
      q('ssc-reasoning', 'medium', 'Find the missing number: 2, 6, 12, 20, 30, ?', ['40', '42', '44', '36'], 1, 'Differences are +4, +6, +8, +10, +12 => 30 + 12 = 42.'),
      q('ssc-reasoning', 'medium', 'A man walks 10m North, turns Right and walks 10m, turns Right and walks 10m. Which direction is he facing?', ['North', 'South', 'East', 'West'], 1, 'North -> East -> South.'),
      q('ssc-english', 'easy', 'Choose the meaning of the idiom "Break the ice":', ['Start a conversation in a tense or awkward situation', 'Freeze water', 'End a friendship', 'Make a mistake'], 0, 'Breaking the ice eases initial social tension.'),
      q('ssc-english', 'medium', 'Convert to passive voice: "The committee approved the proposal."', ['The proposal was approved by the committee.', 'The proposal is approved by the committee.', 'The proposal had approved.', 'The committee was approved.'], 0, 'Simple past active converts to "was/were + past participle".'),
      q('ssc-ga', 'easy', 'Which planet is known as Earth’s twin due to similar size and mass?', ['Mars', 'Venus', 'Jupiter', 'Mercury'], 1, 'Venus has nearly the same diameter and density as Earth.'),
      q('ssc-ga', 'medium', 'Who was the first Indian woman President of the Indian National Congress?', ['Sarojini Naidu', 'Annie Besant', 'Indira Gandhi', 'Vijaya Lakshmi Pandit'], 0, 'Annie Besant was first woman President (1917); Sarojini Naidu was first Indian woman President (1925).'),
      q('ssc-quant', 'medium', 'A circle has radius 7 cm. What is its area (π = 22/7)?', ['154 cm²', '44 cm²', '77 cm²', '308 cm²'], 0, 'Area = (22/7) × 7 × 7 = 154 cm².'),
      q('ssc-ga', 'easy', 'Which unit measures the frequency of sound waves?', ['Decibel', 'Hertz', 'Newton', 'Joule'], 1, 'Frequency is measured in Hertz (cycles per second).'),
    ],
  },
  {
    name: 'Banking Exams',
    slug: 'banking-exams',
    description:
      'IBPS PO/Clerk & SBI preparation: Quantitative Aptitude, Puzzles & Reasoning, English, and Banking/Financial Awareness.',
    icon: 'Landmark',
    skills: ['Data Interpretation & Quant', 'Seating & Puzzles', 'Banking Awareness', 'English Language'],
    quizDistribution: [
      { topicSlug: 'bank-quant', topicName: 'Quant & Data Interpretation', count: 3 },
      { topicSlug: 'bank-reason', topicName: 'Reasoning & Puzzles', count: 3 },
      { topicSlug: 'bank-aware', topicName: 'Banking & Financial Awareness', count: 2 },
      { topicSlug: 'bank-eng', topicName: 'English Language', count: 2 },
    ],
    subjects: [
      {
        name: 'IBPS / SBI Core',
        topics: [
          { name: 'Quant & Data Interpretation', slug: 'bank-quant' },
          { name: 'Reasoning & Puzzles', slug: 'bank-reason' },
          { name: 'Banking & Financial Awareness', slug: 'bank-aware' },
          { name: 'English Language', slug: 'bank-eng' },
        ],
      },
    ],
    questions: [
      q('bank-quant', 'medium', 'What is the Compound Interest on ₹10,000 at 10% p.a. for 2 years compounded annually?', ['₹2,000', '₹2,100', '₹2,200', '₹1,900'], 1, 'Amount = 10000 × 1.1² = 12,100; CI = ₹2,100.'),
      q('bank-quant', 'easy', 'If a ratio A:B is 2:3 and B:C is 4:5, what is A:B:C?', ['8:12:15', '2:3:5', '4:6:5', '6:9:15'], 0, 'Make B equal (12): A:B=8:12, B:C=12:15 => 8:12:15.'),
      q('bank-quant', 'medium', 'A train 150m long crosses a pole in 10 seconds. What is its speed in km/h?', ['54 km/h', '45 km/h', '60 km/h', '36 km/h'], 0, '15 m/s × 18/5 = 54 km/h.'),
      q('bank-reason', 'medium', 'All pens are books. Some books are tables. Conclusion I: Some pens are tables. Conclusion II: Some books are pens.', ['Only Conclusion I follows', 'Only Conclusion II follows', 'Both follow', 'Neither follows'], 1, 'All pens are books implies some books are definitely pens; pens-tables is uncertain.'),
      q('bank-reason', 'easy', 'Pointing to a photo, Ram says "He is the son of my father’s only son." Who is in the photo?', ['Ram’s brother', 'Ram’s son', 'Ram’s uncle', 'Ram’s father'], 1, 'Father’s only son is Ram himself; so the person is Ram’s son.'),
      q('bank-reason', 'hard', 'Five friends P, Q, R, S, T sit in a row facing North. R sits exactly in the middle. P is at an extreme end and Q is next to P. Who cannot be at the other extreme end?', ['S', 'T', 'P', 'R'], 3, 'R is fixed in the middle (seat 3), so R cannot be at an extreme end.'),
      q('bank-aware', 'easy', 'What does CRR stand for in Indian Banking?', ['Cash Reserve Ratio', 'Credit Risk Rating', 'Central Repo Rate', 'Current Revenue Ratio'], 0, 'CRR is the share of Net Demand and Time Liabilities banks keep as cash with RBI.'),
      q('bank-aware', 'medium', 'What is an NPA (Non-Performing Asset) under RBI norms?', ['A loan/advance where interest or principal remains overdue for more than 90 days', 'A profitable bank branch', 'A fixed deposit', 'A government bond'], 0, 'Loans overdue beyond 90 days are classified as NPAs.'),
      q('bank-eng', 'easy', 'Fill in the blank: "She has been working in this bank _____ 2021."', ['for', 'since', 'from', 'by'], 1, 'Use "since" with a specific starting point in time.'),
      q('bank-eng', 'medium', 'Choose the correctly spelled word:', ['Accommodate', 'Acommodate', 'Accomodate', 'Acomodate'], 0, 'Accommodate has double c and double m.'),
      q('bank-aware', 'medium', 'Which organization regulates India’s capital and securities markets?', ['SEBI', 'IRDAI', 'TRAI', 'FSSAI'], 0, 'SEBI (Securities and Exchange Board of India) oversees capital markets.'),
      q('bank-quant', 'easy', 'What is the simple interest on ₹4,000 at 5% for 3 years?', ['₹500', '₹600', '₹700', '₹450'], 1, 'SI = (4000 × 5 × 3) / 100 = ₹600.'),
    ],
  },
  {
    name: 'Railway Exams',
    slug: 'railway-exams',
    description:
      'RRB NTPC & Group D prep: Mathematics, General Science (Physics/Chem/Bio), Reasoning, and Railway/National GK.',
    icon: 'Train',
    skills: ['General Science', 'Mathematics', 'Reasoning', 'General Awareness'],
    quizDistribution: [
      { topicSlug: 'rrb-science', topicName: 'General Science', count: 3 },
      { topicSlug: 'rrb-math', topicName: 'Mathematics', count: 3 },
      { topicSlug: 'rrb-reason', topicName: 'Reasoning', count: 2 },
      { topicSlug: 'rrb-gk', topicName: 'General Awareness', count: 2 },
    ],
    subjects: [
      {
        name: 'RRB Exam Sections',
        topics: [
          { name: 'General Science', slug: 'rrb-science' },
          { name: 'Mathematics', slug: 'rrb-math' },
          { name: 'Reasoning', slug: 'rrb-reason' },
          { name: 'General Awareness', slug: 'rrb-gk' },
        ],
      },
    ],
    questions: [
      q('rrb-science', 'easy', 'What is the chemical formula of baking soda?', ['Na2CO3', 'NaHCO3', 'NaCl', 'CaCO3'], 1, 'Sodium bicarbonate (NaHCO3) is baking soda.'),
      q('rrb-science', 'medium', 'Which mirror is used by dentists and as vehicle headlights to produce parallel beams?', ['Convex mirror', 'Concave mirror', 'Plane mirror', 'Bifocal lens'], 1, 'Concave mirrors converge light and create strong parallel beams when the source is at focus.'),
      q('rrb-science', 'easy', 'Which organelle is called the "powerhouse of the cell"?', ['Ribosome', 'Mitochondria', 'Golgi body', 'Nucleus'], 1, 'Mitochondria generate cellular ATP via respiration.'),
      q('rrb-math', 'easy', 'What is the HCF of 24 and 36?', ['6', '12', '18', '72'], 1, '12 is the greatest common divisor of 24 and 36.'),
      q('rrb-math', 'medium', 'Two pipes fill a tank in 10h and 15h respectively. Together, how long will they take?', ['6 hours', '5 hours', '8 hours', '12.5 hours'], 0, '1/10 + 1/15 = 5/30 = 1/6 => 6 hours.'),
      q('rrb-math', 'medium', 'Find the value of (0.2)³:', ['0.8', '0.08', '0.008', '0.0008'], 2, '0.2 × 0.2 × 0.2 = 0.008.'),
      q('rrb-reason', 'easy', 'Clock mirrors: If actual time is 3:00, what time shows in a vertical mirror?', ['9:00', '6:00', '12:00', '3:30'], 0, '12:00 - 3:00 = 9:00.'),
      q('rrb-reason', 'medium', 'In a code language, "RAIL" is written as "SBJM". How is "TRAIN" written?', ['USBJO', 'UQZHM', 'USBJM', 'VSBJO'], 0, 'Each letter shifts +1 forward: T->U, R->S, A->B, I->J, N->O.'),
      q('rrb-gk', 'easy', 'In which year did the first passenger train in India run from Bombay to Thane?', ['1853', '1857', '1901', '1947'], 0, 'On April 16, 1853, the first passenger train ran 34 km from Bori Bunder to Thane.'),
      q('rrb-gk', 'medium', 'Where is the headquarters of the South Coast Railway zone (announced for AP)?', ['Visakhapatnam', 'Secunderabad', 'Vijayawada', 'Chennai'], 0, 'Visakhapatnam is designated as the headquarters of South Coast Railway (SCoR).'),
      q('rrb-science', 'medium', 'Newton’s Second Law defines force as:', ['F = m / a', 'F = m × a', 'F = m × v²', 'F = W × t'], 1, 'Force equals mass times acceleration (F = ma).'),
      q('rrb-gk', 'easy', 'Which Indian state has the longest railway route length?', ['Uttar Pradesh', 'Kerala', 'Goa', 'Sikkim'], 0, 'Uttar Pradesh has the largest railway network route length in India.'),
    ],
  },
  {
    name: 'Other Government Exams',
    slug: 'other-government-exams',
    description:
      'Universal competitive exam foundation for State PSCs, Police SI/Constable, Defence (CDS/AFCAT), and PSU aptitude.',
    icon: 'Shield',
    skills: ['Indian Polity & History', 'Quantitative Aptitude', 'Logical Reasoning', 'General Science & GK'],
    quizDistribution: [
      { topicSlug: 'other-gk', topicName: 'Static GK & Polity', count: 4 },
      { topicSlug: 'other-apt', topicName: 'Aptitude & Reasoning', count: 3 },
      { topicSlug: 'other-sci', topicName: 'Science & Current Events', count: 3 },
    ],
    subjects: [
      {
        name: 'Competitive Foundation',
        topics: [
          { name: 'Static GK & Polity', slug: 'other-gk' },
          { name: 'Aptitude & Reasoning', slug: 'other-apt' },
          { name: 'Science & Current Events', slug: 'other-sci' },
        ],
      },
    ],
    questions: [
      q('other-gk', 'easy', 'Who is the ex-officio Chairman of the Rajya Sabha?', ['President of India', 'Vice President of India', 'Prime Minister', 'Speaker of Lok Sabha'], 1, 'Under Article 64, the Vice President serves as ex-officio Chairman of Rajya Sabha.'),
      q('other-gk', 'medium', 'Which Fundamental Right cannot be suspended even during a National Emergency?', ['Articles 20 and 21', 'Article 19', 'Article 14 only', 'Article 32'], 0, 'The 44th Amendment ensures Articles 20 and 21 remain non-suspendable during emergency.'),
      q('other-gk', 'easy', 'Which classical dance form originated in Andhra Pradesh?', ['Kuchipudi', 'Kathakali', 'Bharatanatyam', 'Odissi'], 0, 'Kuchipudi originated in Krishna district of Andhra Pradesh.'),
      q('other-gk', 'medium', 'Where is the Satish Dhawan Space Centre (SHAR) located?', ['Sriharikota, Andhra Pradesh', 'Bengaluru', 'Ahmedabad', 'Thiruvananthapuram'], 0, 'ISRO’s primary launchport SHAR is at Sriharikota in Tirupati district, AP.'),
      q('other-apt', 'easy', 'If a car covers 240 km in 4 hours, what distance does it cover in 7 hours at the same speed?', ['360 km', '420 km', '400 km', '480 km'], 1, 'Speed = 60 km/h; 60 × 7 = 420 km.'),
      q('other-apt', 'medium', 'What is the angle between the hour and minute hands of a clock at 3:30?', ['90°', '75°', '60°', '105°'], 1, '|30(3) - 5.5(30)| = |90 - 165| = 75°.'),
      q('other-apt', 'medium', 'A sum doubles itself in 10 years at Simple Interest. What is the rate per annum?', ['5%', '10%', '12%', '8%'], 1, 'SI = P => P = (P × R × 10)/100 => R = 10%.'),
      q('other-sci', 'easy', 'Which gas is primarily responsible for the greenhouse effect from fossil fuel burning?', ['Nitrogen', 'Carbon Dioxide (CO2)', 'Helium', 'Neon'], 1, 'CO2 is the primary anthropogenic greenhouse gas.'),
      q('other-sci', 'medium', 'What is the pH value of pure neutral water at 25°C?', ['0', '5', '7', '14'], 2, 'pH 7 indicates neutrality between acids (<7) and bases (>7).'),
      q('other-sci', 'medium', 'Which instrument measures atmospheric pressure?', ['Thermometer', 'Barometer', 'Hygrometer', 'Anemometer'], 1, 'A barometer measures atmospheric pressure.'),
      q('other-gk', 'easy', 'Who composed the Indian National Anthem "Jana Gana Mana"?', ['Bankim Chandra Chatterjee', 'Rabindranath Tagore', 'Subhas Chandra Bose', 'Sarojini Naidu'], 1, 'Rabindranath Tagore composed Jana Gana Mana.'),
      q('other-apt', 'easy', 'What is the square root of 1764?', ['42', '44', '38', '46'], 0, '42 × 42 = 1764.'),
    ],
  },
];
