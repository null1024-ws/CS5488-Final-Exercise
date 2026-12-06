const QUESTIONS = [
  {
    "id": "e1-5v",
    "ex": 1,
    "topic": "The 5 Vs",
    "type": "mcq",
    "stem": "Exercise 1 characterises big data with the 5 Vs. Which V measures how far the data can be <b>trusted</b> — i.e. how much noise, bias and uncertainty it carries?",
    "options": [
      {
        "k": "A",
        "t": "Volume",
        "fb": "Volume is about size — how much data there is. More data does not mean more trustworthy data."
      },
      {
        "k": "B",
        "t": "Veracity",
        "ok": true
      },
      {
        "k": "C",
        "t": "Velocity",
        "fb": "Velocity is about how fast data is generated and processed. It is a speed property, not a trust property."
      },
      {
        "k": "D",
        "t": "Value",
        "fb": "Value is about value density (high value, low density) — what the data is worth, not how far it can be believed."
      }
    ],
    "answer": "B",
    "why": "5V = <b>Volume</b>, <b>Variety</b>, <b>Velocity</b>, <b>Value</b>, <b>Veracity</b>. Veracity is the one covering noise, inconsistency and uncertainty.",
    "tip": "Spelling check: it is V-<b>a</b>-riety. The exercise sheet itself misspells it as “Varity”, so do not copy the typo in the exam.",
    "ref": "Exercise 1 · Q1 (the 5 Vs)",
    "slide": [
      {
        "deck": "L6 Interim review",
        "file": "L6_InterimReview_2026.pdf",
        "page": "p.2"
      },
      {
        "deck": "L1 Big Data",
        "file": "L1_BigData_2026.pdf",
        "page": "p.9"
      }
    ]
  },
  {
    "id": "e1-level",
    "ex": 1,
    "topic": "Four structural levels",
    "type": "mcq",
    "stem": "Exercise 1 splits data into four structural levels. Which level does website <b>clickstream</b> data belong to?",
    "options": [
      {
        "k": "A",
        "t": "Structured",
        "fb": "Structured data has definite types and formats in neat rows and columns — OLAP cubes, RDBMS, CSV, spreadsheets. A clickstream is a text record with fields, not a strictly defined table."
      },
      {
        "k": "B",
        "t": "Semi-structured",
        "fb": "Semi-structured data has a recognisable pattern and can be parsed by following grammar or rules — XML is the standard example. Clickstream fields change format over time, so no stable grammar applies."
      },
      {
        "k": "C",
        "t": "Quasi-structured",
        "ok": true
      },
      {
        "k": "D",
        "t": "Unstructured",
        "fb": "Unstructured means having no inherent structure at all — images, text documents, video. A clickstream is still a sequence of records with fields, just an erratic one."
      }
    ],
    "answer": "C",
    "why": "The exercise defines quasi-structured data as text with an <b>erratic and time-varying</b> format that therefore <b>cannot be parsed</b>, and clickstream is the example given.",
    "tip": "Rule of thumb: semi can be described by a rule you can write down; quasi changes the rule itself.",
    "ref": "Exercise 1 · Q2–3 (four levels; semi vs quasi)",
    "slide": [
      {
        "deck": "L1 Big Data",
        "file": "L1_BigData_2026.pdf",
        "page": "p.16"
      }
    ]
  },
  {
    "id": "e1-semiquasi",
    "ex": 1,
    "topic": "Semi vs quasi-structured",
    "type": "mcq",
    "stem": "Which statement correctly separates semi-structured from quasi-structured data?",
    "options": [
      {
        "k": "A",
        "t": "Both can be parsed by a fixed grammar; quasi simply has more fields",
        "fb": "Backwards. Quasi-structured is precisely the level that <b>cannot</b> be parsed; field count is not the criterion."
      },
      {
        "k": "B",
        "t": "Semi has a discernible pattern and can be parsed by grammar or rules; quasi has an erratic or time-varying format and cannot be parsed",
        "ok": true
      },
      {
        "k": "C",
        "t": "Semi means strictly defined rows and columns, while quasi means XML",
        "fb": "Rows-and-columns is <i>structured</i>; XML is the textbook example of <i>semi</i>-structured."
      },
      {
        "k": "D",
        "t": "They are just two names for the same thing",
        "fb": "The definitions differ, and the test is whether you can write a stable parsing rule."
      }
    ],
    "answer": "B",
    "why": "Semi-structured data is still discernible and parseable by following grammars or rules (XML, JSON). Quasi-structured data cannot be parsed because its structure is erratic or changes over time (clickstream, web logs).",
    "tip": "This distinction is asked twice in the exercise set, so expect it in the exam.",
    "ref": "Exercise 1 · Q3",
    "slide": [
      {
        "deck": "L1 Big Data",
        "file": "L1_BigData_2026.pdf",
        "page": "p.16"
      }
    ]
  },
  {
    "id": "e1-dsbi",
    "ex": 1,
    "topic": "Data science vs BI",
    "type": "mcq",
    "stem": "According to Exercise 1, what is the core difference between data science and business intelligence?",
    "options": [
      {
        "k": "A",
        "t": "Data science looks forward and does data exploration; BI looks backward and does data explanation",
        "ok": true
      },
      {
        "k": "B",
        "t": "Data science handles only structured data; BI handles only unstructured data",
        "fb": "Neither is defined by data structure. This mixes up the “structural levels” topic with the “purpose of analysis” topic."
      },
      {
        "k": "C",
        "t": "Data science uses SQL; BI uses NoSQL",
        "fb": "Tooling is not the distinction. The exercise stresses future vs past orientation and exploration vs explanation."
      },
      {
        "k": "D",
        "t": "There is no difference; it is only a naming convention",
        "fb": "The exercise explicitly separates them: DS is predictive and exploratory, BI is retrospective and explanatory."
      }
    ],
    "answer": "A",
    "why": "Data science uses data to <b>predict the future</b> and <b>explore</b> for unknown patterns. BI uses data to <b>explain the past</b> and support reporting against known metrics.",
    "tip": "Learn them as two pairs: future / exploration versus past / explanation.",
    "ref": "Exercise 1 · Q4",
    "slide": [
      {
        "deck": "L1 Big Data",
        "file": "L1_BigData_2026.pdf",
        "page": "p.23"
      }
    ]
  },
  {
    "id": "e1-players",
    "ex": 1,
    "topic": "Ecosystem players",
    "type": "mcq",
    "stem": "Exercise 1 groups the players in the big data ecosystem into four categories. Which set is it?",
    "options": [
      {
        "k": "A",
        "t": "Data devices, data collectors, data aggregators, data users &amp; buyers",
        "ok": true
      },
      {
        "k": "B",
        "t": "Data owners, data brokers, data miners, data vendors",
        "fb": "These are common industry terms but not the four groups given. Note the specific wording “aggregators” and “users &amp; buyers”."
      },
      {
        "k": "C",
        "t": "Producers, consumers, regulators, auditors",
        "fb": "That is a regulatory and audit split, not the ecosystem roles the exercise lists."
      },
      {
        "k": "D",
        "t": "Hardware, software, network, storage",
        "fb": "That is a technology-stack layering. The question asks about <i>players</i> — who does what in the ecosystem."
      }
    ],
    "answer": "A",
    "why": "The four groups: <b>data devices</b> (generate data), <b>data collectors</b> (capture it), <b>data aggregators</b> (integrate and consolidate), <b>data users &amp; buyers</b> (consume and purchase).",
    "tip": "They follow the data flow: generated → collected → aggregated → consumed.",
    "ref": "Exercise 1 · Q5",
    "slide": [
      {
        "deck": "L1 Big Data",
        "file": "L1_BigData_2026.pdf",
        "page": "p.28"
      }
    ]
  },
  {
    "id": "e1-acid",
    "ex": 1,
    "topic": "ACID",
    "type": "fill",
    "stem": "Relational databases follow the ACID principle. Give the four letters in full.",
    "blanks": [
      {
        "label": "A =",
        "hint": "all or nothing",
        "accept": [
          "atomicity",
          "atomic",
          "原子性"
        ]
      },
      {
        "label": "C =",
        "hint": "constraints hold before and after",
        "accept": [
          "consistency",
          "consistent",
          "一致性"
        ]
      },
      {
        "label": "I =",
        "hint": "concurrent transactions do not interfere",
        "accept": [
          "isolation",
          "isolated",
          "隔离性"
        ]
      },
      {
        "label": "D =",
        "hint": "committed data survives a crash",
        "accept": [
          "durability",
          "durable",
          "持久性"
        ]
      }
    ],
    "why": "<b>Atomicity</b> — all or nothing. <b>Consistency</b> — a transaction moves the database from one valid state to another. <b>Isolation</b> — concurrent transactions cannot see each other's intermediate state. <b>Durability</b> — committed data survives a crash.",
    "tip": "The C in ACID and the C in CAP are the same word but different ideas: here it is consistency of constraints, in CAP it is all nodes seeing the same data.",
    "ref": "Exercise 1 · Q6",
    "slide": [
      {
        "deck": "L1 Big Data",
        "file": "L1_BigData_2026.pdf",
        "page": "p.64"
      }
    ]
  },
  {
    "id": "e1-base",
    "ex": 1,
    "topic": "BASE",
    "type": "mcq",
    "stem": "NoSQL systems generally follow BASE. Which expansion is correct?",
    "options": [
      {
        "k": "A",
        "t": "Basically Available, Soft state, Eventually consistent",
        "ok": true
      },
      {
        "k": "B",
        "t": "Basic Availability, Strong consistency, Eventual durability",
        "fb": "This swaps BASE's two defining ideas — soft state and eventual consistency — for strong consistency, which is the opposite philosophy."
      },
      {
        "k": "C",
        "t": "Atomicity, Base state, Consistency",
        "fb": "This smuggles ACID's letters into BASE. There is no Atomicity in BASE."
      },
      {
        "k": "D",
        "t": "Basically Available, Strict schema, Eventually consistent",
        "fb": "Strict schema is a SQL property; NoSQL is characterised by a dynamic or schema-less model."
      }
    ],
    "answer": "A",
    "why": "BASE = <b>B</b>asically Available, <b>S</b>oft state (intermediate states are allowed), <b>E</b>ventually consistent. It is the trade-off NoSQL systems make to gain availability and scale.",
    "tip": "ACID wants consistency at all times; BASE accepts consistency later. That is exactly the CP-versus-AP fork in CAP.",
    "ref": "Exercise 1 · Q7",
    "slide": [
      {
        "deck": "L1 Big Data",
        "file": "L1_BigData_2026.pdf",
        "page": "p.64"
      },
      {
        "deck": "L2 NoSQL",
        "file": "L2_NoSQL_2026.pdf",
        "page": "p.7"
      }
    ]
  },
  {
    "id": "e1-cap",
    "ex": 1,
    "topic": "CAP theorem",
    "type": "fill",
    "stem": "The CAP theorem describes three properties of distributed data storage. Give the three letters in full.",
    "blanks": [
      {
        "label": "C =",
        "hint": "name of the property",
        "accept": [
          "consistency",
          "consistent",
          "一致性"
        ]
      },
      {
        "label": "A =",
        "hint": "name of the property",
        "accept": [
          "availability",
          "available",
          "可用性"
        ]
      },
      {
        "label": "P =",
        "hint": "name of the property",
        "accept": [
          "partition tolerance",
          "partition-tolerance",
          "partitiontolerance",
          "partition",
          "tolerance",
          "分区容错性",
          "分区容错"
        ]
      }
    ],
    "why": "CAP = <b>Consistency</b>, <b>Availability</b>, <b>Partition tolerance</b>, and you can satisfy at most <b>two of the three</b>. A distributed system must tolerate network partitions (P is a given), so real designs choose between <b>CP</b> (keep consistency, sacrifice availability) and <b>AP</b> (keep availability, accept eventual consistency).",
    "tip": "Chain the three ideas: RDBMS goes ACID, NoSQL goes BASE, and CAP explains why NoSQL must give up either C or A.",
    "ref": "Exercise 1 · Q8",
    "slide": [
      {
        "deck": "L1 Big Data",
        "file": "L1_BigData_2026.pdf",
        "page": "p.65"
      }
    ]
  },
  {
    "id": "e1-sources",
    "ex": 1,
    "topic": "Data sources",
    "type": "mcq",
    "stem": "Exercise 1 asks you to name big data sources. Which of these was <b>not</b> among the examples given?",
    "options": [
      {
        "k": "A",
        "t": "Social media",
        "fb": "Social media is one of the listed sources."
      },
      {
        "k": "B",
        "t": "IoT sensors",
        "fb": "IoT is one of the listed sources."
      },
      {
        "k": "C",
        "t": "Video surveillance",
        "fb": "Video surveillance is one of the listed sources."
      },
      {
        "k": "D",
        "t": "Hand-written paper questionnaires",
        "ok": true
      }
    ],
    "answer": "D",
    "why": "The listed sources are social media, IoT, video surveillance, news and emerging technologies. This is an open-ended question: naming any three with a one-line reason earns the marks. Paper questionnaires are traditional manual collection, not a digital source.",
    "tip": "In the exam, give three sources and half a sentence each — a bare list of nouns loses marks.",
    "ref": "Exercise 1 · Q9 (open question)",
    "slide": [
      {
        "deck": "L1 Big Data",
        "file": "L1_BigData_2026.pdf",
        "page": "p.52"
      }
    ]
  },
  {
    "id": "e2-table",
    "ex": 2,
    "topic": "Characteristics to NoSQL",
    "type": "mcq",
    "stem": "Exercise 2 maps three big data characteristics onto NoSQL mechanisms. Which mechanism answers <b>Volume</b>?",
    "options": [
      {
        "k": "A",
        "t": "Partitioning",
        "ok": true
      },
      {
        "k": "B",
        "t": "BASE properties",
        "fb": "BASE properties answer Velocity — absorbing a fast write stream by prioritising availability."
      },
      {
        "k": "C",
        "t": "Various data models",
        "fb": "Various data models answer Variety — different shapes of data get different models."
      },
      {
        "k": "D",
        "t": "Vertical scaling",
        "fb": "NoSQL scales horizontally; vertical scaling (a bigger single machine) is the relational approach."
      }
    ],
    "answer": "A",
    "why": "The mapping is <b>Volume → Partitioning</b>, <b>Velocity → BASE properties</b>, <b>Variety → Various data models</b>. Volume is handled by splitting data across many nodes.",
    "tip": "Learn the three-row table as a block — it can be asked as a matching or fill-in question.",
    "ref": "Exercise 2 · Q1 (table)"
  },
  {
    "id": "e2-cats",
    "ex": 2,
    "topic": "Four NoSQL categories",
    "type": "mcq",
    "stem": "Which NoSQL category best represents <b>multi-hop relationships between entities</b>, such as friendships in a social network?",
    "options": [
      {
        "k": "A",
        "t": "Document stores",
        "fb": "Document stores keep a whole record as a JSON/BSON document. Great for self-contained semi-structured aggregates, poor at traversing multi-hop relations."
      },
      {
        "k": "B",
        "t": "Key-value stores",
        "fb": "A key-value store is just key → value. Relationship traversal would have to be assembled in application code."
      },
      {
        "k": "C",
        "t": "Column (wide-column) databases",
        "fb": "Wide-column stores excel at sparse, massive, column-family access. Relationship traversal is not their strength."
      },
      {
        "k": "D",
        "t": "Graph databases",
        "ok": true
      }
    ],
    "answer": "D",
    "why": "Graph databases store data as vertices and edges, and nodes, edges and attributes can all carry data — so multi-hop traversal is native. The four categories are <b>Document</b>, <b>Key-Value</b>, <b>Column</b> and <b>Graph</b>.",
    "tip": "Match each to its best case: document → semi-structured aggregates; key-value → cache/session; wide-column → sparse massive; graph → relationship networks.",
    "ref": "Exercise 2 · Q2",
    "slide": [
      {
        "deck": "L2 NoSQL",
        "file": "L2_NoSQL_2026.pdf",
        "page": "p.29"
      }
    ]
  },
  {
    "id": "e2-create",
    "ex": 2,
    "topic": "MongoDB collection",
    "type": "mcq",
    "stem": "In MongoDB, which command creates a collection called <code>salesdata</code>?",
    "options": [
      {
        "k": "A",
        "t": "<code>db.createCollection('salesdata')</code>",
        "ok": true
      },
      {
        "k": "B",
        "t": "<code>db.createCollection(salesdata)</code>",
        "fb": "The collection name is a string and needs quotes; without them it is read as an undefined variable and errors."
      },
      {
        "k": "C",
        "t": "<code>db.create_collection('salesdata')</code>",
        "fb": "The MongoDB API is camelCase — <code>createCollection</code>. There is no snake_case variant."
      },
      {
        "k": "D",
        "t": "<code>db.create('salesdata')</code>",
        "fb": "There is no <code>db.create</code> command. Use <code>createCollection</code> (or let the first insert create it implicitly)."
      }
    ],
    "answer": "A",
    "why": "The shell command is <code>db.createCollection('salesdata')</code>. The collection name is passed as a string.",
    "tip": "Inserting a document also creates the collection implicitly; this question tests the explicit form, i.e. the spelling of createCollection.",
    "ref": "Exercise 2 · Q3",
    "slide": [
      {
        "deck": "L2 NoSQL",
        "file": "L2_NoSQL_2026.pdf",
        "page": "p.12"
      }
    ]
  },
  {
    "id": "e2-find",
    "ex": 2,
    "topic": "MongoDB query",
    "type": "mcq",
    "stem": "The collection <code>salesData</code> holds documents with <code>name</code> and <code>sales</code>. Which command returns the names with the highest and second-highest sales?",
    "options": [
      {
        "k": "A",
        "t": "<code>db.salesData.find({}, {name:1}).sort({sales:-1}).limit(2)</code>",
        "ok": true
      },
      {
        "k": "B",
        "t": "<code>db.salesData.find({}, {name:1}).sort({sales:1}).limit(2)</code>",
        "fb": "Sorting with 1 is ascending, so this returns the two <i>lowest</i> sales. You need -1 for descending."
      },
      {
        "k": "C",
        "t": "<code>db.salesData.find({name:1}).sort({sales:-1}).limit(2)</code>",
        "fb": "The first argument of find() is the query filter. Passing {name:1} asks for documents whose name equals 1, so the result is empty. The projection is the second argument."
      },
      {
        "k": "D",
        "t": "<code>db.salesData.find({}, {name:1}).sort({sales:-1}).limit(3)</code>",
        "fb": "limit(3) also returns the third place. The question only wants the top two."
      }
    ],
    "answer": "A",
    "why": "Compose four steps: <code>find({}, {name:1})</code> projects only the name field → <code>sort({sales:-1})</code> orders by sales descending → <code>limit(2)</code> keeps the first two.",
    "tip": "Remember find()'s two arguments: the filter first, the projection second (1 = include, 0 = exclude).",
    "ref": "Exercise 2 · Q4"
  },
  {
    "id": "e2-hash",
    "ex": 2,
    "topic": "Consistent hashing",
    "type": "mcq",
    "stem": "In key-value partitioning, which two problems does <b>consistent hashing</b> mainly solve?",
    "options": [
      {
        "k": "A",
        "t": "Extensive key re-mapping when nodes are added or removed; uneven data distribution",
        "ok": true
      },
      {
        "k": "B",
        "t": "Transaction isolation levels; read-write conflict detection",
        "fb": "Those are concurrency-control problems in relational databases, unrelated to deciding which node holds a key."
      },
      {
        "k": "C",
        "t": "Single point of failure; cross-datacentre network partitions",
        "fb": "Single points of failure are handled by replication and failover, and partitions are CAP's P. Consistent hashing is about placement, not about machines dying."
      },
      {
        "k": "D",
        "t": "Poor compression ratio; excessive storage redundancy",
        "fb": "Those are storage-efficiency concerns, not consequences of the key-to-node mapping."
      }
    ],
    "answer": "A",
    "why": "The exercise gives two: (1) <b>extensive key re-mapping</b> when a node joins or leaves, and (2) <b>uneven data distribution</b>. With modulo hashing almost every key moves when the node count changes; consistent hashing places nodes and keys on a ring so that only an adjacent range is affected.",
    "tip": "Worth adding: real systems attach several <b>virtual nodes</b> per physical node, which slices the ring more finely and evens out the load.",
    "ref": "Exercise 2 · “two main challenges solved by consistent hashing”",
    "slide": [
      {
        "deck": "L2 NoSQL",
        "file": "L2_NoSQL_2026.pdf",
        "page": "p.21"
      }
    ]
  },
  {
    "id": "e2-wide",
    "ex": 2,
    "topic": "Why wide-column",
    "type": "mcq",
    "stem": "Why do we need column-based (wide-column) NoSQL systems?",
    "options": [
      {
        "k": "A",
        "t": "To store sparse but massive data efficiently, leaving nulls un-stored",
        "ok": true
      },
      {
        "k": "B",
        "t": "To provide stronger transaction guarantees than an RDBMS",
        "fb": "Strong consistency is the RDBMS strength, not the reason for wide-column stores; they often trade it away."
      },
      {
        "k": "C",
        "t": "To support large numbers of multi-table joins",
        "fb": "Wide-column stores deliberately weaken joins. They keep fields that are read together in the same column family, trading normalisation for read speed."
      },
      {
        "k": "D",
        "t": "To reduce the volume of data being stored",
        "fb": "It does not shrink the data. It avoids wasting space on the many empty cells of a sparse table."
      }
    ],
    "answer": "A",
    "why": "Two reasons: <b>efficient storage for sparse but massive data</b>, and <b>null data storage can be waived</b>. A user-attribute table may define thousands of possible fields while each user actually fills in a few dozen.",
    "tip": "The classic example: a user profile table with thousands of optional attributes, mostly empty.",
    "ref": "Exercise 2 · “Why do we need column-based NoSQL?”",
    "slide": [
      {
        "deck": "L2 NoSQL",
        "file": "L2_NoSQL_2026.pdf",
        "page": "p.30"
      }
    ]
  },
  {
    "id": "e2-hbase",
    "ex": 2,
    "topic": "HBase CRUD",
    "type": "fill",
    "stem": "Apache HBase is a wide-column NoSQL database. Its basic operations are summarised as CRUD. Give all four in full.",
    "blanks": [
      {
        "label": "C =",
        "hint": "insert",
        "accept": [
          "create",
          "创建",
          "新增"
        ]
      },
      {
        "label": "R =",
        "hint": "lookup",
        "accept": [
          "read",
          "读取",
          "读",
          "查询"
        ]
      },
      {
        "label": "U =",
        "hint": "modify",
        "accept": [
          "update",
          "更新",
          "修改"
        ]
      },
      {
        "label": "D =",
        "hint": "remove",
        "accept": [
          "delete",
          "删除",
          "删"
        ]
      }
    ],
    "why": "CRUD = <b>Create</b>, <b>Read</b>, <b>Update</b>, <b>Delete</b>. HBase indexes by row key, which is what makes random read/write on individual records possible.",
    "tip": "Contrast with HDFS, which only supports append-write plus sequential read — no random update or delete. That gap is exactly why HBase exists.",
    "ref": "Exercise 2 · “CRUD operations in Apache HBase”",
    "slide": [
      {
        "deck": "L2 NoSQL",
        "file": "L2_NoSQL_2026.pdf",
        "page": "p.33"
      }
    ]
  },
  {
    "id": "e2-graph",
    "ex": 2,
    "topic": "Graph database",
    "type": "mcq",
    "stem": "Which description of a graph database in NoSQL is most accurate?",
    "options": [
      {
        "k": "A",
        "t": "Data is represented as a graph of vertices and edges; nodes, edges and attributes can all carry data",
        "ok": true
      },
      {
        "k": "B",
        "t": "It stores images in two-dimensional tables",
        "fb": "The “graph” here is a mathematical graph of vertices and edges, not an image. This is the most common misreading."
      },
      {
        "k": "C",
        "t": "It can only store tree-shaped hierarchies",
        "fb": "A tree is a special case. A graph also allows cycles, multi-hop paths and many-to-many relations."
      },
      {
        "k": "D",
        "t": "It stores key-value pairs and builds indexes in application code",
        "fb": "That is the key-value approach. A graph database makes relationships first-class and stores them directly."
      }
    ],
    "answer": "A",
    "why": "Everything is stored as an <b>edge, a node, or an attribute</b>. Relationships are stored once and traversed in constant time per hop, rather than being recomputed with joins.",
    "tip": "In a graph database there are no tables — only nodes, edges and attributes.",
    "ref": "Exercise 2 · “What is a graph database?”",
    "slide": [
      {
        "deck": "L2 NoSQL",
        "file": "L2_NoSQL_2026.pdf",
        "page": "p.37"
      }
    ]
  },
  {
    "id": "e2-sqlnosql",
    "ex": 2,
    "topic": "SQL vs NoSQL scaling",
    "type": "mcq",
    "stem": "In the SQL-vs-NoSQL comparison table of Exercise 2, what does the <b>Scale</b> row say?",
    "options": [
      {
        "k": "A",
        "t": "SQL scales vertically; NoSQL scales horizontally",
        "ok": true
      },
      {
        "k": "B",
        "t": "SQL scales horizontally; NoSQL scales vertically",
        "fb": "Reversed. SQL relies on a stronger single machine; NoSQL adds nodes and partitions."
      },
      {
        "k": "C",
        "t": "Both scale horizontally",
        "fb": "Sharding a relational database is painful because joins and transactions must still hold, so its main route remains vertical."
      },
      {
        "k": "D",
        "t": "Both scale vertically",
        "fb": "Horizontal scaling — just add cheap machines — is a core design goal of NoSQL."
      }
    ],
    "answer": "A",
    "why": "SQL goes <b>vertical</b> (a bigger CPU, more RAM, faster disks); NoSQL goes <b>horizontal</b> (more nodes, partitioned data). The companion row is Availability: SQL prioritises consistency, NoSQL basic availability.",
    "tip": "Be ready to reproduce the whole table: model, data, flexibility/schema, transactions, consistency, availability, scale.",
    "ref": "Exercise 2 · final comparison table"
  },
  {
    "id": "e3-corpus",
    "ex": 3,
    "topic": "Corpus and its dimension",
    "type": "mcq",
    "stem": "In text analysis, what is a <b>corpus</b>, and what is its related <b>dimension</b>?",
    "options": [
      {
        "k": "A",
        "t": "A corpus is a large collection of text; its dimension is the number of distinct words (or base forms) in it, which fixes the complexity of the vector space model",
        "ok": true
      },
      {
        "k": "B",
        "t": "A corpus is a single document; its dimension is the number of sentences in it",
        "fb": "A corpus is the whole collection, not one document. Dimension also has nothing to do with sentence counts."
      },
      {
        "k": "C",
        "t": "A corpus is a vocabulary list; its dimension is the number of documents",
        "fb": "The two are swapped. The vocabulary is what determines the corpus dimension; the corpus itself is the collection of documents."
      },
      {
        "k": "D",
        "t": "A corpus is a database; its dimension is the storage it occupies in bytes",
        "fb": "Dimension here means the size of the feature space — the count of distinct terms — not a physical storage figure."
      }
    ],
    "answer": "A",
    "why": "A corpus is a <b>large collection of text</b>. Its dimension is the <b>number of distinct words or base forms</b>, and that number directly sets the dimensionality of the term-document vector space — hence the cost of representing and comparing documents.",
    "tip": "Follow the chain: bigger vocabulary → more dimensions → sparser vectors → you need TF-IDF, dimensionality reduction or LDA.",
    "ref": "Exercise 3 · Q1",
    "slide": [
      {
        "deck": "L3 Text",
        "file": "L3_TextData_2026.pdf",
        "page": "p.3"
      }
    ]
  },
  {
    "id": "e3-query",
    "ex": 3,
    "topic": "Multi-term query optimisation",
    "type": "mcq",
    "stem": "You have a dictionary mapping each word to the list of documents containing it. A query must find documents containing <b>four</b> specified words. How do you speed it up?",
    "options": [
      {
        "k": "A",
        "t": "Process the words in increasing order of document frequency, starting with the word that appears in the fewest documents",
        "ok": true
      },
      {
        "k": "B",
        "t": "Process the four words in alphabetical order",
        "fb": "Alphabetical order has nothing to do with candidate-set size, so it saves no comparisons."
      },
      {
        "k": "C",
        "t": "Union the four result lists first, then intersect",
        "fb": "Taking the union makes the candidate set larger — the opposite of what you want. The goal is to shrink the candidate set as early as possible."
      },
      {
        "k": "D",
        "t": "Pick a word at random; the order makes no difference",
        "fb": "The first term sets the size of the initial candidate set. Starting with the rarest term shrinks it to the minimum immediately."
      }
    ],
    "answer": "A",
    "why": "Handle the <b>most restrictive</b> term first: the initial candidate set is then as small as possible, and every later intersection only has to examine documents that survived. Total comparisons drop sharply.",
    "tip": "This is “sort query terms by increasing document frequency”. Let the most selective condition run first.",
    "ref": "Exercise 3 · Q2",
    "slide": [
      {
        "deck": "L3 Text",
        "file": "L3_TextData_2026.pdf",
        "page": "p.9–10"
      }
    ]
  },
  {
    "id": "e3-matrix",
    "ex": 3,
    "topic": "Term-document matrix",
    "type": "mcq",
    "stem": "Two documents are represented as vectors [a11, a12, …, a1n] and [a21, a22, …, a2n]. What do a1x and a2x mean?",
    "options": [
      {
        "k": "A",
        "t": "The weight (term frequency or TF-IDF) of the same term in the two documents",
        "ok": true
      },
      {
        "k": "B",
        "t": "The word counts of document 1 and document 2",
        "fb": "Each dimension corresponds to <b>one term</b>, not to a whole-document statistic. Word count is a single scalar."
      },
      {
        "k": "C",
        "t": "Two unrelated random numbers",
        "fb": "Every dimension has a definite meaning: the weight of the x-th vocabulary term in that document."
      },
      {
        "k": "D",
        "t": "The probability of document x under two topics",
        "fb": "That is the output of a topic model (LDA) — a document-topic distribution — not the definition of a term-document matrix."
      }
    ],
    "answer": "A",
    "why": "Both documents are aligned to the <b>same vocabulary</b>, so dimension x is the weight of vocabulary term x in each document. Hence a<sub>1x</sub> and a<sub>2x</sub> describe the <b>same term</b> across the two documents.",
    "tip": "Because the dimensions line up term by term, you can compute cosine, Jaccard and friends on these vectors.",
    "ref": "Exercise 3 · Q3",
    "slide": [
      {
        "deck": "L3 Text",
        "file": "L3_TextData_2026.pdf",
        "page": "p.12"
      }
    ]
  },
  {
    "id": "e3-metric",
    "ex": 3,
    "topic": "Similarity measures",
    "type": "mcq",
    "stem": "Given that vector representation, which set of measures can all compare the similarity of the two documents?",
    "options": [
      {
        "k": "A",
        "t": "Cosine similarity, Dice coefficient, Jaccard similarity",
        "ok": true
      },
      {
        "k": "B",
        "t": "Precision, recall, F1",
        "fb": "Those measure whether a <i>retrieval result</i> is right, not whether two documents resemble each other. Similar in form, completely different purpose."
      },
      {
        "k": "C",
        "t": "Mean, variance, standard deviation",
        "fb": "These describe a distribution. They cannot express the angle between two vectors or the overlap of two sets."
      },
      {
        "k": "D",
        "t": "Tokenization, stemming, lemmatization",
        "fb": "Those are preprocessing steps that produce token sequences, not similarity scores."
      }
    ],
    "answer": "A",
    "why": "<b>Cosine</b> — the cosine of the angle between vectors, sensitive to direction but not length. <b>Dice</b> — twice the intersection divided by the sum of the two sizes. <b>Jaccard</b> — intersection over union.",
    "tip": "Cosine is insensitive to document length, so long documents are not over-penalised; Jaccard and Dice suit a presence/absence set view.",
    "ref": "Exercise 3 · Q4",
    "slide": [
      {
        "deck": "L3 Text",
        "file": "L3_TextData_2026.pdf",
        "page": "p.15"
      }
    ]
  },
  {
    "id": "e3-biword",
    "ex": 3,
    "topic": "Two-word phrase index",
    "type": "fill",
    "stem": "Which data structure speeds up queries for <b>two-word phrases</b> such as “City University”?",
    "blanks": [
      {
        "label": "Data structure =",
        "hint": "index pairs of adjacent words",
        "accept": [
          "biword index",
          "biword indexes",
          "biword",
          "bi-gram index",
          "bigram index",
          "bigram",
          "双词索引"
        ]
      }
    ],
    "why": "<b>Biword indexes</b> treat each adjacent pair of words as a single index entry, so the phrase “City University” is looked up directly instead of intersecting two posting lists and then checking adjacency.",
    "tip": "Know the cost: the vocabulary grows, and false positives are possible when two words happen to be adjacent but are not one phrase. Positional information or a post-filter fixes that.",
    "ref": "Exercise 3 · Q5",
    "slide": [
      {
        "deck": "L3 Text",
        "file": "L3_TextData_2026.pdf",
        "page": "p.16"
      }
    ]
  },
  {
    "id": "e3-picky",
    "ex": 3,
    "topic": "Precision and recall trade-off",
    "type": "mcq",
    "stem": "An algorithm is very <b>picky</b> — it returns only the few results it is most confident about. What happens to precision and recall?",
    "options": [
      {
        "k": "A",
        "t": "Precision is high and recall is low",
        "ok": true
      },
      {
        "k": "B",
        "t": "Precision is low and recall is high",
        "fb": "That is the profile of a <i>relaxed</i> algorithm: return everything, and recall rises while precision is diluted."
      },
      {
        "k": "C",
        "t": "Both are high",
        "fb": "Both high means the algorithm is genuinely good. Being picky alone necessarily costs recall."
      },
      {
        "k": "D",
        "t": "Both are low",
        "fb": "A picky algorithm returns little but accurate results, so precision is actually high. It is recall that suffers."
      }
    ],
    "answer": "A",
    "why": "Precision's denominator is what the algorithm <b>returned</b> — return few, precise items and it is high. Recall's denominator is everything <b>relevant in the corpus</b> — return few and you miss many, so it is low. A relaxed algorithm shows the mirror image.",
    "tip": "One line: precision fears contamination, recall fears omission. F1 trades the two off.",
    "ref": "Exercise 3 · Q6",
    "slide": [
      {
        "deck": "L3 Text",
        "file": "L3_TextData_2026.pdf",
        "page": "p.19"
      }
    ]
  },
  {
    "id": "e3-pr",
    "ex": 3,
    "topic": "Precision and recall calculation",
    "type": "fill",
    "stem": "A retrieval algorithm returns 40 documents, 30 of which are relevant. The corpus contains 60 relevant documents in total. Compute precision and recall.",
    "blanks": [
      {
        "label": "Precision =",
        "hint": "decimal or percentage",
        "accept": [
          "0.75",
          "0.750",
          "75%",
          "75",
          "3/4",
          ".75"
        ]
      },
      {
        "label": "Recall =",
        "hint": "decimal or percentage",
        "accept": [
          "0.5",
          "0.50",
          "50%",
          "50",
          "1/2",
          ".5"
        ]
      }
    ],
    "why": "Confusion matrix: <b>TP = 30</b>, FP = 40 − 30 = <b>10</b>, FN = 60 − 30 = <b>30</b> (TN is not given).<br>Precision = TP/(TP+FP) = 30/40 = <b>0.75</b>; recall = TP/(TP+FN) = 30/60 = <b>0.5</b>.",
    "tip": "Draw the 2×2 table before substituting numbers, and be careful not to swap FP with FN.",
    "ref": "Exercise 3 · Q6 (TP/FP/FN and the two metrics)",
    "slide": [
      {
        "deck": "L3 Text",
        "file": "L3_TextData_2026.pdf",
        "page": "p.18–19"
      }
    ]
  },
  {
    "id": "e3-auprc",
    "ex": 3,
    "topic": "PR curve and AUPRC",
    "type": "mcq",
    "stem": "How is a precision-recall curve formed, and how does it give AUPRC?",
    "options": [
      {
        "k": "A",
        "t": "Sweep the decision threshold; each threshold yields one (recall, precision) point; plot recall on x and precision on y, and the area under that curve is AUPRC",
        "ok": true
      },
      {
        "k": "B",
        "t": "Divide precision by recall to obtain a straight line",
        "fb": "A PR curve is a line through a series of threshold points, not a ratio of two numbers, and a ratio does not form a curve at all."
      },
      {
        "k": "C",
        "t": "Sweep thresholds but put precision on x and recall on y",
        "fb": "Axes reversed. The convention is recall on the horizontal axis and precision on the vertical one."
      },
      {
        "k": "D",
        "t": "Take only the single point with the highest recall",
        "fb": "One point is the value at one threshold; you cannot build a curve or an area from it."
      }
    ],
    "answer": "A",
    "why": "Changing the threshold moves you along the trade-off: a looser threshold raises recall and lowers precision. Sweeping all thresholds gives the points; joining them gives the curve; the area underneath is <b>AUPRC</b>.",
    "tip": "Compare with ROC/AUC in your head: PR curves are more informative when the classes are heavily imbalanced.",
    "ref": "Exercise 3 · Q7",
    "slide": [
      {
        "deck": "L3 Text",
        "file": "L3_TextData_2026.pdf",
        "page": "p.22"
      }
    ]
  },
  {
    "id": "e3-parsing",
    "ex": 3,
    "topic": "Parsing",
    "type": "mcq",
    "stem": "What is parsing, and which three underlying techniques does the exercise list?",
    "options": [
      {
        "k": "A",
        "t": "Imposing structure on unstructured text; POS tagging, lemmatization and stemming",
        "ok": true
      },
      {
        "k": "B",
        "t": "Translating text into a target language; tokenization, normalization, indexing",
        "fb": "Tokenization and normalization belong to representation and preprocessing, not to parsing, and parsing is not translation."
      },
      {
        "k": "C",
        "t": "Parsing web pages; HTML, CSS, JavaScript",
        "fb": "That is browser rendering. Parsing in NLP means adding linguistic structure to free text."
      },
      {
        "k": "D",
        "t": "Removing stop words; stop-word removal, filtering, sorting",
        "fb": "Stop-word removal is one preprocessing step, not the trio of parsing techniques."
      }
    ],
    "answer": "A",
    "why": "Parsing means <b>imposing structures on unstructured text</b>. The three techniques: <b>POS tagging</b> (label each word with its part of speech), <b>lemmatization</b> (reduce to the dictionary form), <b>stemming</b> (chop to a stem by rule).",
    "tip": "Lemmatization uses a dictionary and returns real words; stemming is purely rule-based and may return non-words (studies → studi).",
    "ref": "Exercise 3 · Q8",
    "slide": [
      {
        "deck": "L3 Text",
        "file": "L3_TextData_2026.pdf",
        "page": "p.24"
      }
    ]
  },
  {
    "id": "e3-framework",
    "ex": 3,
    "topic": "Text analysis framework",
    "type": "mcq",
    "stem": "A sports apparel brand wants to analyse customer comments on a new seasonal line. After data collection, what framework does the exercise give?",
    "options": [
      {
        "k": "A",
        "t": "Text representation → topic modelling → sentiment analysis",
        "ok": true
      },
      {
        "k": "B",
        "t": "Sentiment analysis → text representation → topic modelling",
        "fb": "Out of order. Without text representation (tokenization, TF-IDF, …) there is nothing to compute on."
      },
      {
        "k": "C",
        "t": "Sentiment analysis alone is enough",
        "fb": "Polarity alone loses <i>what</i> customers are talking about. Topic modelling surfaces the themes first, then sentiment attaches to them."
      },
      {
        "k": "D",
        "t": "Train an end-to-end deep learning classifier directly",
        "fb": "The exercise gives the classic three-step framework; an end-to-end model is not what is being asked."
      }
    ],
    "answer": "A",
    "why": "<b>Text representation</b>: tokenization, case folding, TF-IDF (TF emphasises words frequent in a document, IDF down-weights words common across the corpus). <b>Topic modelling</b>: LDA uncovers latent topics, given a preset topic count and a fixed vocabulary. <b>Sentiment analysis</b>: statistics plus NLP to mine opinions.",
    "tip": "When answering, name a concrete technique at each step (TF-IDF, LDA, sentiment) — bare step names look empty in a long-answer exam.",
    "ref": "Exercise 3 · Q9 (open question)",
    "slide": [
      {
        "deck": "L3 Text",
        "file": "L3_TextData_2026.pdf",
        "page": "p.5"
      }
    ]
  },
  {
    "id": "e4-vn",
    "ex": 4,
    "topic": "von Neumann architecture",
    "type": "mcq",
    "stem": "What is the defining feature of the von Neumann architecture?",
    "options": [
      {
        "k": "A",
        "t": "Program instructions and data are stored in the same electronic memory (the stored-program concept)",
        "ok": true
      },
      {
        "k": "B",
        "t": "Every processor has its own dedicated memory controller",
        "fb": "That is a multi-processor / NUMA characteristic, not the definition of von Neumann."
      },
      {
        "k": "C",
        "t": "Instructions and data must live on separate physical media",
        "fb": "Backwards. The whole point is that both live in one memory, so a program can be read and modified like data."
      },
      {
        "k": "D",
        "t": "It can only execute sequentially and supports no branches",
        "fb": "A von Neumann machine has a program counter and jump instructions; without them you could not even write a loop."
      }
    ],
    "answer": "A",
    "why": "The <b>stored-program</b> idea: instructions and data share one electronic memory, and the CPU fetches, decodes and executes from it. Generality and flexibility follow — changing the program means changing memory contents, not the hardware.",
    "tip": "The same sharing creates the <b>von Neumann bottleneck</b>: instruction fetch and data access compete for one bus.",
    "ref": "Exercise 4 · Q1",
    "slide": [
      {
        "deck": "L4 Parallel theory",
        "file": "L4_ParallelComputingTheory_2026.pdf",
        "page": "p.19"
      }
    ]
  },
  {
    "id": "e4-parts",
    "ex": 4,
    "topic": "Four components",
    "type": "fill",
    "stem": "The von Neumann architecture has four main components. Name them.",
    "blanks": [
      {
        "label": "1 =",
        "hint": "holds both instructions and data",
        "accept": [
          "memory",
          "main memory",
          "存储器",
          "内存",
          "主存"
        ]
      },
      {
        "label": "2 =",
        "hint": "fetches, decodes, coordinates",
        "accept": [
          "control unit",
          "controlunit",
          "cu",
          "控制器",
          "控制单元"
        ]
      },
      {
        "label": "3 =",
        "hint": "does arithmetic and logic",
        "accept": [
          "alu",
          "arithmetic logic unit",
          "arithmetic and logic unit",
          "算术逻辑单元",
          "运算器"
        ]
      },
      {
        "label": "4 =",
        "hint": "talks to the outside world",
        "accept": [
          "i/o",
          "io",
          "input/output",
          "input output",
          "输入输出",
          "输入/输出"
        ]
      }
    ],
    "why": "<b>Memory</b> (stores instructions and data), <b>control unit</b> (fetches and decodes instructions, coordinates the parts), <b>ALU</b> (arithmetic and logic), <b>I/O</b> (communication with external devices).",
    "tip": "Map onto a modern CPU: CU ≈ control path plus decoder, ALU ≈ execution units, memory ≈ cache and RAM, I/O ≈ buses and peripherals.",
    "ref": "Exercise 4 · Q2",
    "slide": [
      {
        "deck": "L4 Parallel theory",
        "file": "L4_ParallelComputingTheory_2026.pdf",
        "page": "p.19–20"
      }
    ]
  },
  {
    "id": "e4-flynn",
    "ex": 4,
    "topic": "Flynn's taxonomy",
    "type": "mcq",
    "stem": "Under Flynn's classification, a GPU running the same instruction over many different data elements in parallel is closest to which class?",
    "options": [
      {
        "k": "A",
        "t": "SISD (single instruction, single data)",
        "fb": "SISD is the classic single-core mode: one instruction operating on one data item. A GPU is plainly not that."
      },
      {
        "k": "B",
        "t": "SIMD (single instruction, multiple data)",
        "ok": true
      },
      {
        "k": "C",
        "t": "MISD (multiple instruction, single data)",
        "fb": "MISD applies several instruction streams to one data stream. It exists on paper but almost no machine is built this way — the filler entry of the taxonomy."
      },
      {
        "k": "D",
        "t": "MIMD (multiple instruction, multiple data)",
        "fb": "MIMD means each processor runs its own instructions on its own data — multicore CPUs and clusters. GPU cores execute the same instruction at the same moment, differing only in data."
      }
    ],
    "answer": "B",
    "why": "Flynn crosses two dimensions — <b>instruction stream</b> and <b>data stream</b> — giving <b>SISD</b> (single core), <b>SIMD</b> (vector machines, GPU-style), <b>MISD</b> (barely practical) and <b>MIMD</b> (multicore, clusters). Many GPU cores sharing one control unit is the definition of SIMD.",
    "tip": "Be able to write the four full names: single/multiple instruction stream, single/multiple data stream.",
    "extra": "Real GPUs use SIMT (single instruction, multiple threads), a thread-level extension of the SIMD idea; Flynn's taxonomy still files it under SIMD.",
    "ref": "Exercise 4 · Q3",
    "slide": [
      {
        "deck": "L4 Parallel theory",
        "file": "L4_ParallelComputingTheory_2026.pdf",
        "page": "p.21"
      }
    ]
  },
  {
    "id": "e4-amdahl-vars",
    "ex": 4,
    "topic": "Amdahl's variables",
    "type": "mcq",
    "stem": "Amdahl's law is written speedup = 1 / ((P / N) + S). What are P, N and S?",
    "options": [
      {
        "k": "A",
        "t": "P is the parallelisable fraction of the code, N the number of processors, S the strictly serial fraction",
        "ok": true
      },
      {
        "k": "B",
        "t": "P is the processor count, N the parallel fraction, S the speedup",
        "fb": "The letters are shifted: N is the processor count, and S is the serial fraction — the speedup is the left-hand side of the equation."
      },
      {
        "k": "C",
        "t": "P is total lines of code, N the core count, S the memory size",
        "fb": "Neither line count nor memory size appears anywhere in Amdahl's law."
      },
      {
        "k": "D",
        "t": "P is parallel overhead, N the node count, S synchronisation overhead",
        "fb": "S is the serial fraction, not an overhead; P is a fraction of work, not an overhead either."
      }
    ],
    "answer": "A",
    "why": "<b>P</b> — parallel fraction, <b>N</b> — number of processors, <b>S</b> — serial fraction, with <b>P + S = 1</b>.",
    "tip": "The P/N term assumes perfect splitting with zero communication cost. That assumption is exactly the gap between theoretical and measured speedup.",
    "ref": "Exercise 4 · Q4",
    "slide": [
      {
        "deck": "L6 Interim review",
        "file": "L6_InterimReview_2026.pdf",
        "page": "p.27"
      }
    ]
  },
  {
    "id": "e4-amdahl-calc",
    "ex": 4,
    "topic": "Amdahl's law calculation",
    "type": "fill",
    "stem": "A program is 80% parallelisable (P = 0.8) with a serial fraction S = 0.2, running on N = 4 processors. Using speedup = 1/((P/N)+S), what is the speedup?",
    "blanks": [
      {
        "label": "Speedup =",
        "hint": "a number",
        "accept": [
          "2.5",
          "2.50",
          "5/2",
          "2.5x",
          "2.5倍"
        ]
      }
    ],
    "why": "1 / ((0.8/4) + 0.2) = 1 / (0.2 + 0.2) = 1 / 0.4 = <b>2.5</b>.<br>The limit matters more: as N → ∞, P/N → 0 and the speedup converges to <b>1/S = 5</b>. No number of processors gets you past 5×.",
    "tip": "The serial part sets the ceiling. This is the arithmetic behind “throwing machines at it will not save the performance”.",
    "ref": "Exercise 4 · Q4 (variable meanings) plus the formula",
    "slide": [
      {
        "deck": "L6 Interim review",
        "file": "L6_InterimReview_2026.pdf",
        "page": "p.27"
      }
    ]
  },
  {
    "id": "e4-uma",
    "ex": 4,
    "topic": "UMA vs NUMA",
    "type": "mcq",
    "stem": "Which statement about UMA and NUMA is correct?",
    "options": [
      {
        "k": "A",
        "t": "In UMA all processors share one memory pool with identical access times; in NUMA memory is distributed across nodes, so local access is faster than remote",
        "ok": true
      },
      {
        "k": "B",
        "t": "UMA distributes memory across nodes; NUMA shares one memory pool",
        "fb": "Reversed. UMA = uniform, one shared pool; NUMA = non-uniform, memory per node."
      },
      {
        "k": "C",
        "t": "Access times are identical in both",
        "fb": "Only UMA is uniform. NUMA is named for the opposite: local and remote access differ."
      },
      {
        "k": "D",
        "t": "NUMA applies only to single-core systems",
        "fb": "NUMA is precisely a way of organising multi-processor, multi-node systems. On a single core there is nothing to be non-uniform about."
      }
    ],
    "answer": "A",
    "why": "<b>UMA</b>: all processors share a single memory pool and see equal access times. <b>NUMA</b>: memory is spread over nodes, so a processor reaches its local memory faster than a remote node's — not all processors have equal access time to all memory.",
    "tip": "Practical consequence: on NUMA, keep a thread on the node that owns its data (first-touch allocation); remote traffic is what drags performance down.",
    "ref": "Exercise 4 · Q5",
    "slide": [
      {
        "deck": "L4 Parallel theory",
        "file": "L4_ParallelComputingTheory_2026.pdf",
        "page": "p.35"
      },
      {
        "deck": "L4 Parallel theory",
        "file": "L4_ParallelComputingTheory_2026.pdf",
        "page": "p.37"
      }
    ]
  },
  {
    "id": "e4-shared",
    "ex": 4,
    "topic": "Shared-memory drawback",
    "type": "mcq",
    "stem": "What is the primary disadvantage of the shared-memory model (without thread abstractions) when processes share an address space and read/write asynchronously?",
    "options": [
      {
        "k": "A",
        "t": "Data locality becomes difficult to understand and to manage",
        "ok": true
      },
      {
        "k": "B",
        "t": "Memory capacity cannot be scaled",
        "fb": "Shared memory actually aggregates a large address space. The problem is correctness and locality, not capacity."
      },
      {
        "k": "C",
        "t": "Communication has to go over the network",
        "fb": "Shared memory communicates through memory and needs no network; the distributed-memory model is the one that needs one."
      },
      {
        "k": "D",
        "t": "Parallelism is impossible",
        "fb": "It exists for parallelism. The price is that synchronisation and coherence are hard to reason about."
      }
    ],
    "answer": "A",
    "why": "When processes share an address space and access it asynchronously, the order of operations is unpredictable and both cache coherence and <b>data locality</b> become hard to reason about. Thread abstractions such as OpenMP exist to contain that complexity.",
    "tip": "Contrast the costs: distributed memory makes you send messages explicitly; shared memory makes you manage synchronisation explicitly.",
    "ref": "Exercise 4 · Q6",
    "slide": [
      {
        "deck": "L4 Parallel theory",
        "file": "L4_ParallelComputingTheory_2026.pdf",
        "page": "p.51"
      }
    ]
  },
  {
    "id": "e4-dist",
    "ex": 4,
    "topic": "Distributed memory model",
    "type": "mcq",
    "stem": "What are the main characteristics of the distributed-memory model in parallel computing?",
    "options": [
      {
        "k": "A",
        "t": "Each task works on its own local memory and exchanges data by sending and receiving messages",
        "ok": true
      },
      {
        "k": "B",
        "t": "All tasks share a single address space",
        "fb": "That is shared memory. The defining property of distributed memory is that each task has private memory."
      },
      {
        "k": "C",
        "t": "Data lives on local disks and tasks communicate through files",
        "fb": "Distributed memory means explicit message passing (send/receive), not file-based exchange."
      },
      {
        "k": "D",
        "t": "Tasks require no cooperation at all",
        "fb": "Message passing inherently requires a sender and a receiver to cooperate on the transfer."
      }
    ],
    "answer": "A",
    "why": "Each task computes in its own <b>local memory</b>. Tasks may sit on the same machine or on different ones, and they exchange data by <b>sending and receiving messages</b>, usually as a cooperative operation. MPI is the canonical implementation.",
    "tip": "One-line contrast: shared memory writes to the same location; distributed memory sends a message.",
    "ref": "Exercise 4 · Q7",
    "slide": [
      {
        "deck": "L4 Parallel theory",
        "file": "L4_ParallelComputingTheory_2026.pdf",
        "page": "p.55"
      }
    ]
  },
  {
    "id": "e4-dep",
    "ex": 4,
    "topic": "Data dependencies",
    "type": "mcq",
    "stem": "In parallel programming, what is a data dependency?",
    "options": [
      {
        "k": "A",
        "t": "The order of statement execution affects the program's result, arising when several tasks use the same storage location",
        "ok": true
      },
      {
        "k": "B",
        "t": "The data set is too large to fit in memory",
        "fb": "That is a capacity problem, not a dependency."
      },
      {
        "k": "C",
        "t": "Two threads share the same block of code",
        "fb": "Shared code does not create a dependency. Dependencies come from shared <b>data locations</b> and execution order."
      },
      {
        "k": "D",
        "t": "Data must be read from disk before it can be computed on",
        "fb": "That is I/O behaviour, not a data dependency."
      }
    ],
    "answer": "A",
    "why": "A dependency exists when several tasks touch the same storage location and the <b>order</b> changes the result. The three classic forms are <b>RAW</b> (read after write), <b>WAR</b> (write after read) and <b>WAW</b> (write after write). Find and handle them before parallelising.",
    "tip": "Dependencies mark the boundary of parallelism: only the parts without them can safely run at the same time.",
    "ref": "Exercise 4 · Q8",
    "slide": [
      {
        "deck": "L4 Parallel theory",
        "file": "L4_ParallelComputingTheory_2026.pdf",
        "page": "p.70"
      }
    ]
  },
  {
    "id": "e4-lb",
    "ex": 4,
    "topic": "Load balancing",
    "type": "mcq",
    "stem": "What is the purpose of load balancing?",
    "options": [
      {
        "k": "A",
        "t": "Spread tasks evenly over all processors so every one stays busy, minimising idle time and maximising performance",
        "ok": true
      },
      {
        "k": "B",
        "t": "Give every processor exactly the same amount of work and the same instructions",
        "fb": "The goal is balance, not identity — tasks may legitimately differ in size."
      },
      {
        "k": "C",
        "t": "Reduce the number of processors to save power",
        "fb": "That is resource trimming, unrelated to how work is distributed."
      },
      {
        "k": "D",
        "t": "Raise the clock frequency of a single processor",
        "fb": "That is hardware frequency scaling, unrelated to task allocation."
      }
    ],
    "answer": "A",
    "why": "Load balancing distributes tasks evenly across all processors or resources so they stay busy and are used efficiently — <b>maximising performance and minimising idle time</b>.",
    "tip": "Half the gap between measured and theoretical speedup usually comes from imbalance: everyone waits for the slowest worker at the end.",
    "ref": "Exercise 4 · Q9",
    "slide": [
      {
        "deck": "L4 Parallel theory",
        "file": "L4_ParallelComputingTheory_2026.pdf",
        "page": "p.72"
      }
    ]
  },
  {
    "id": "e5-table",
    "ex": 5,
    "topic": "Hadoop roles",
    "type": "mcq",
    "stem": "Which component of the Hadoop ecosystem is responsible for <b>cluster resource management and job scheduling</b>?",
    "options": [
      {
        "k": "A",
        "t": "HDFS",
        "fb": "HDFS is the distributed file system — it stores. Scheduling is not its job."
      },
      {
        "k": "B",
        "t": "MapReduce",
        "fb": "MapReduce is the parallel programming framework — it computes. It does not decide who gets which resources."
      },
      {
        "k": "C",
        "t": "YARN",
        "ok": true
      },
      {
        "k": "D",
        "t": "Hive",
        "fb": "Hive is a SQL-like warehouse interface; it translates queries into jobs but does not schedule the cluster."
      }
    ],
    "answer": "C",
    "why": "<b>HDFS</b> stores large files across machines, <b>MapReduce</b> computes in parallel, <b>YARN</b> manages resources and schedules jobs, <b>Hive</b> offers a SQL-like warehouse interface, <b>HBase</b> gives real-time random read/write.",
    "tip": "One line: HDFS stores, MapReduce computes, YARN schedules, Hive speaks SQL, HBase does real-time.",
    "ref": "Exercise 5 · Q1 (table)",
    "slide": [
      {
        "deck": "L5 Hadoop",
        "file": "L5_Hadoop_2026.pdf",
        "page": "p.32"
      }
    ]
  },
  {
    "id": "e5-hdfs",
    "ex": 5,
    "topic": "HDFS components",
    "type": "mcq",
    "stem": "Which of the three core HDFS components manages the <b>filesystem namespace and the metadata</b> of files and directories?",
    "options": [
      {
        "k": "A",
        "t": "NameNode",
        "ok": true
      },
      {
        "k": "B",
        "t": "DataNode",
        "fb": "DataNodes store the actual blocks and serve read/write requests. They do not hold the directory tree."
      },
      {
        "k": "C",
        "t": "Secondary NameNode",
        "fb": "The Secondary NameNode periodically merges the namespace image with the edit log (a checkpoint) to speed up restarts. It is <b>not</b> a hot standby for the NameNode."
      },
      {
        "k": "D",
        "t": "ResourceManager",
        "fb": "The ResourceManager belongs to YARN and allocates cluster resources. It has nothing to do with HDFS metadata — a classic mix-up between the two subsystems."
      }
    ],
    "answer": "A",
    "why": "<b>NameNode</b> owns the namespace and metadata — which files are split into which blocks and which DataNodes hold them. <b>DataNode</b> stores blocks and serves reads/writes. <b>Secondary NameNode</b> periodically merges fsimage and edits.",
    "tip": "The most common trap: the Secondary NameNode is <b>not</b> a backup. HDFS high availability comes from a Standby NameNode, not from it.",
    "ref": "Exercise 5 · Q2",
    "slide": [
      {
        "deck": "L5 Hadoop",
        "file": "L5_Hadoop_2026.pdf",
        "page": "p.15"
      }
    ]
  },
  {
    "id": "e5-phases",
    "ex": 5,
    "topic": "Map and Reduce phases",
    "type": "mcq",
    "stem": "In the MapReduce programming model, what do the Map and Reduce phases each do?",
    "options": [
      {
        "k": "A",
        "t": "Map processes split chunks of data in parallel and emits key-value pairs; Reduce groups those pairs by key and aggregates each group",
        "ok": true
      },
      {
        "k": "B",
        "t": "Map sorts records; Reduce splits the input file",
        "fb": "Sorting happens in the shuffle/sort stage and splitting happens before Map. Neither is the definition of these two phases."
      },
      {
        "k": "C",
        "t": "Map writes results to HBase; Reduce writes results to HDFS",
        "fb": "Where the output lands is not what separates the phases. The distinction is per-record mapping versus per-key aggregation."
      },
      {
        "k": "D",
        "t": "Map aggregates; Reduce filters",
        "fb": "Reversed. Map maps or filters individual records; Reduce aggregates them."
      }
    ],
    "answer": "A",
    "why": "<b>Map</b> processes data splits in parallel and emits (key, value) pairs. <b>Reduce</b> receives Map output, groups it by key, and aggregates each group (sum, count, …). Shuffle in between routes identical keys to the same reducer.",
    "tip": "Structure: Map splits and maps; shuffle groups by key; Reduce computes one result per group.",
    "ref": "Exercise 5 · Q3",
    "slide": [
      {
        "deck": "L5 Hadoop",
        "file": "L5_Hadoop_2026.pdf",
        "page": "p.8"
      }
    ]
  },
  {
    "id": "e5-pseudo",
    "ex": 5,
    "topic": "MapReduce pseudocode",
    "type": "fill",
    "stem": "Sales records are (name, amount, category): John 1500.25 Electronics; Alice 2500.75 Clothing; Bob 1200.50 Electronics; Carol 3000.00 Books. Aggregating by category, what is the total for <b>Electronics</b>?",
    "blanks": [
      {
        "label": "Electronics total =",
        "hint": "add the matching amounts",
        "accept": [
          "2700.75",
          "2700.750",
          "2,700.75"
        ]
      }
    ],
    "why": "Map emits (category, sales) per line: (“Electronics”, 1500.25), (“Clothing”, 2500.75), (“Electronics”, 1200.50), (“Books”, 3000.00). Reduce sums each key: Electronics = 1500.25 + 1200.50 = <b>2700.75</b>.",
    "tip": "Write all three pieces of the pseudocode: Map input/output, Reduce input as (key, [values]), Reduce output as (key, total). Writing only “sum” loses marks.",
    "ref": "Exercise 5 · Q4",
    "slide": [
      {
        "deck": "L5 Hadoop",
        "file": "L5_Hadoop_2026.pdf",
        "page": "p.9–10"
      }
    ]
  },
  {
    "id": "e5-yarn",
    "ex": 5,
    "topic": "What YARN fixed",
    "type": "mcq",
    "stem": "Which two main problems did YARN solve relative to Hadoop 1.x?",
    "options": [
      {
        "k": "A",
        "t": "The JobTracker being a single point of failure and a bottleneck; low resource utilisation because only MapReduce could run",
        "ok": true
      },
      {
        "k": "B",
        "t": "Too many data replicas; insufficient disk capacity",
        "fb": "Those are storage-capacity concerns, not what YARN addresses. Replication is controlled by HDFS."
      },
      {
        "k": "C",
        "t": "HDFS lacking random writes; high query latency",
        "fb": "That is the HDFS-versus-HBase division of labour, not YARN's problem."
      },
      {
        "k": "D",
        "t": "MapReduce being hard to program; the absence of a SQL interface",
        "fb": "Hive solved the SQL interface. YARN solved resource management and scheduling."
      }
    ],
    "answer": "A",
    "why": "In Hadoop 1.x the <b>JobTracker</b> handled both resource management and task scheduling, making it a bottleneck and a single point of failure. And the cluster only ran MapReduce, so other frameworks could not share the resources. YARN separates resource management from job scheduling and supports multiple frameworks.",
    "tip": "The split: ResourceManager (cluster-wide resources) + NodeManager (per machine) + ApplicationMaster (per job).",
    "ref": "Exercise 5 · Q5",
    "slide": [
      {
        "deck": "L5 Hadoop",
        "file": "L5_Hadoop_2026.pdf",
        "page": "p.32"
      }
    ]
  },
  {
    "id": "e5-locality",
    "ex": 5,
    "topic": "Data locality",
    "type": "mcq",
    "stem": "Why is data locality important, and how does HDFS support it?",
    "options": [
      {
        "k": "A",
        "t": "It cuts network transfer and speeds up processing; HDFS exposes block locations so the scheduler can place computation on nodes that already hold a replica",
        "ok": true
      },
      {
        "k": "B",
        "t": "It reduces disk usage; HDFS achieves it through compression",
        "fb": "Locality is about moving computation next to data, not about compression or disk footprint."
      },
      {
        "k": "C",
        "t": "It raises the replication factor; HDFS achieves it by adding replicas",
        "fb": "More replicas increase storage and network cost. Locality comes from scheduling tasks onto nodes that hold the data."
      },
      {
        "k": "D",
        "t": "It simplifies programming; HDFS achieves it by hiding block locations",
        "fb": "The opposite. HDFS must <b>expose</b> block locations, otherwise the scheduler could not make a locality-aware decision."
      }
    ],
    "answer": "A",
    "why": "Moving computation to where the data already is avoids shipping large volumes across the network — <b>less transfer, better efficiency, less bandwidth used</b>. The NameNode knows block locations and the YARN scheduler uses that to assign tasks to nodes holding a local replica.",
    "tip": "“Moving computation is cheaper than moving data” is the intuition the whole MapReduce chapter rests on.",
    "ref": "Exercise 5 · Q6"
  },
  {
    "id": "e5-nodes",
    "ex": 5,
    "topic": "Cluster node types",
    "type": "mcq",
    "stem": "What kinds of node exist in a Hadoop cluster?",
    "options": [
      {
        "k": "A",
        "t": "Master nodes (NameNode + ResourceManager), worker nodes (DataNode + NodeManager) and client nodes",
        "ok": true
      },
      {
        "k": "B",
        "t": "Only master and slave, with no management daemon on the workers",
        "fb": "Workers also run the NodeManager; without it they could not report resources or receive tasks."
      },
      {
        "k": "C",
        "t": "NameNode nodes, DataNode nodes and HBase nodes",
        "fb": "HBase is a separate component, not part of the HDFS node taxonomy."
      },
      {
        "k": "D",
        "t": "Edge nodes, core nodes and aggregation nodes",
        "fb": "That is network topology terminology, not Hadoop cluster roles."
      }
    ],
    "answer": "A",
    "why": "<b>Master</b> runs the NameNode and ResourceManager and manages the cluster. <b>Worker</b> runs the DataNode and NodeManager, storing data and executing tasks. <b>Client</b> submits jobs and accesses HDFS from applications.",
    "tip": "Learn them in pairs: NameNode ↔ ResourceManager on the master, DataNode ↔ NodeManager on the workers.",
    "ref": "Exercise 5 · Q7",
    "slide": [
      {
        "deck": "L5 Hadoop",
        "file": "L5_Hadoop_2026.pdf",
        "page": "p.15"
      }
    ]
  },
  {
    "id": "e5-repl",
    "ex": 5,
    "topic": "Replication",
    "type": "fill",
    "stem": "Hadoop stores each data block as several replicas. What is the <b>default</b> replication factor?",
    "blanks": [
      {
        "label": "Default replicas =",
        "hint": "a number",
        "accept": [
          "3",
          "三",
          "3份",
          "3个"
        ]
      }
    ],
    "why": "The default replication factor is <b>3</b>. Three copies means a single disk or machine failure loses nothing, several clients can read different replicas concurrently, and the scheduler has a local replica to choose from.",
    "tip": "When asked how replication improves reliability, give all three payoffs: no data loss, fault tolerance, concurrent reads.",
    "ref": "Exercise 5 · Q8",
    "slide": [
      {
        "deck": "L5 Hadoop",
        "file": "L5_Hadoop_2026.pdf",
        "page": "p.17"
      }
    ]
  },
  {
    "id": "e5-hbase",
    "ex": 5,
    "topic": "HBase vs HDFS",
    "type": "mcq",
    "stem": "Which statement about HBase versus HDFS, and when to choose which, is correct?",
    "options": [
      {
        "k": "A",
        "t": "HBase gives real-time random read/write with column families; HDFS is built for batch, sequential access to large raw files — choose HBase when you need real-time queries and frequent updates",
        "ok": true
      },
      {
        "k": "B",
        "t": "HBase is a high-availability backup of HDFS holding the same data",
        "fb": "HBase is a database built on top of HDFS, not a backup. It has its own table structure and access path."
      },
      {
        "k": "C",
        "t": "HDFS supports random updates of individual records, while HBase can only read sequentially",
        "fb": "Reversed. HDFS is write-once, append, sequential-read; random updates are exactly what HBase provides."
      },
      {
        "k": "D",
        "t": "There is no real difference, only a different API",
        "fb": "The difference is the access pattern — batch sequential versus real-time random — which determines the use case."
      }
    ],
    "answer": "A",
    "why": "<b>HBase</b>: real-time access, fast random read/write, column-family structure — for queries against individual records and frequent updates. <b>HDFS</b>: batch processing, sequential access — for storing and scanning large files.",
    "tip": "Decision rule in one line: random point lookups and updates → HBase; whole-file sequential scans and batch jobs → HDFS.",
    "ref": "Exercise 5 · Q9",
    "slide": [
      {
        "deck": "L5 Hadoop",
        "file": "L5_Hadoop_2026.pdf",
        "page": "p.66"
      }
    ]
  },
  {
    "id": "e6-bj",
    "ex": 6,
    "topic": "Box-Jenkins steps",
    "type": "mcq",
    "stem": "In the Box-Jenkins methodology, “examine the ACF and PACF plots to determine p, d and q” belongs to which step, and what is that step for?",
    "options": [
      {
        "k": "A",
        "t": "Model identification — to choose an appropriate ARIMA(p,d,q) structure",
        "ok": true
      },
      {
        "k": "B",
        "t": "Parameter estimation — to obtain optimal parameter values",
        "fb": "Parameter estimation happens after the structure is fixed and fits the coefficients, usually by maximum likelihood."
      },
      {
        "k": "C",
        "t": "Diagnostic checking — to verify the residuals are white noise",
        "fb": "Diagnostic checking comes after fitting, using the residuals to judge whether the model is adequate."
      },
      {
        "k": "D",
        "t": "Forecasting — to predict future values",
        "fb": "Forecasting is the application after modelling, not one of the three steps."
      }
    ],
    "answer": "A",
    "why": "Three steps: <b>model identification</b> (ACF/PACF give p, d, q and hence the ARIMA structure) → <b>parameter estimation</b> (maximum likelihood) → <b>diagnostic checking</b> (are the residuals white noise?).",
    "tip": "The three steps form a loop: if diagnostics fail you go back to step one and change the orders.",
    "ref": "Exercise 6 · Q1 (table)",
    "slide": [
      {
        "deck": "L7 Time series",
        "file": "L7_TimeSeries_2026.pdf",
        "page": "p.29"
      }
    ]
  },
  {
    "id": "e6-arima",
    "ex": 6,
    "topic": "ARIMA components",
    "type": "mcq",
    "stem": "What do the three parts of ARIMA stand for?",
    "options": [
      {
        "k": "A",
        "t": "AR: the current value depends on past values; I: the differencing needed to make the series stationary; MA: the current value depends on past error terms",
        "ok": true
      },
      {
        "k": "B",
        "t": "AR: average regression; I: interpolation; MA: moving-average smoothing",
        "fb": "AR is autoregressive, not “average regression”, and I is the differencing order, not interpolation."
      },
      {
        "k": "C",
        "t": "AR: autoregressive; I: independent and identically distributed; MA: multivariate analysis",
        "fb": "i.i.d. is an assumption about residuals, not the I in ARIMA; MA is moving average, modelling error terms."
      },
      {
        "k": "D",
        "t": "AR and MA both model the observed values; I is just a notational marker",
        "fb": "MA models <b>error terms</b>, not observations — that is the dividing line with AR — and I is a genuine modelling choice, not notation."
      }
    ],
    "answer": "A",
    "why": "<b>AR</b>(p): X<sub>t</sub> depends on past observations X<sub>t−1</sub>, X<sub>t−2</sub>, … <b>I</b>(d): the number of times the series is differenced to become stationary. <b>MA</b>(q): X<sub>t</sub> depends on past error terms ε<sub>t−1</sub>, ε<sub>t−2</sub>, …",
    "tip": "It is written ARIMA(p,d,q), and the three parameters sit in exactly that order with the three letters.",
    "ref": "Exercise 6 · Q2",
    "slide": [
      {
        "deck": "L7 Time series",
        "file": "L7_TimeSeries_2026.pdf",
        "page": "p.30"
      },
      {
        "deck": "L7 Time series",
        "file": "L7_TimeSeries_2026.pdf",
        "page": "p.3"
      }
    ]
  },
  {
    "id": "e6-acf",
    "ex": 6,
    "topic": "Reading the ACF",
    "type": "mcq",
    "stem": "A series has ACF values lag1 = 0.8, lag2 = 0.6, lag3 = 0.4, lag4 = 0.2, lag5 = 0.1. What does this pattern suggest?",
    "options": [
      {
        "k": "A",
        "t": "Autocorrelation decays slowly and smoothly (tails off), typical of an AR process — an AR(1) or AR(p) model fits",
        "ok": true
      },
      {
        "k": "B",
        "t": "The ACF cuts off immediately after lag 1, typical of a MA(q) process",
        "fb": "A MA signature is a sharp cutoff after order q. Here 0.8 → 0.6 → 0.4 → 0.2 is a slow decay, not a cutoff."
      },
      {
        "k": "C",
        "t": "The series is already stationary, so no model is needed",
        "fb": "Stationarity only means modelling is allowed; it does not mean there is no structure. There is strong autocorrelation here."
      },
      {
        "k": "D",
        "t": "There is a seasonal pattern with period 5",
        "fb": "Seasonality shows up as repeated peaks at a fixed lag, not as monotone decay."
      }
    ],
    "answer": "A",
    "why": "The ACF falls smoothly from 0.8 down to 0.1 — a <b>slow, exponential-style decay</b>, the signature of an autoregressive process. Consider <b>AR(1) or AR(p)</b>. A MA(q) process would instead show a sudden cutoff after lag q.",
    "tip": "Pattern rule: ACF tails off with PACF cutting off → AR(p); ACF cuts off with PACF tailing off → MA(q); both tail off → ARMA.",
    "ref": "Exercise 6 · Q3",
    "slide": [
      {
        "deck": "L7 Time series",
        "file": "L7_TimeSeries_2026.pdf",
        "page": "p.38–39"
      }
    ]
  },
  {
    "id": "e6-stat",
    "ex": 6,
    "topic": "Stationarity",
    "type": "mcq",
    "stem": "What separates a stationary from a non-stationary time series?",
    "options": [
      {
        "k": "A",
        "t": "A stationary series has a mean, variance and autocovariance that do not change with time; in a non-stationary series they do",
        "ok": true
      },
      {
        "k": "B",
        "t": "A stationary series always rises monotonically; a non-stationary one fluctuates randomly",
        "fb": "Backwards. Monotone rise is exactly the trending behaviour of a non-stationary series."
      },
      {
        "k": "C",
        "t": "A stationary series cannot be forecast; a non-stationary one can",
        "fb": "The reverse: classic ARIMA requires differencing to stationarity before forecasting."
      },
      {
        "k": "D",
        "t": "There is no real difference, only terminology",
        "fb": "The difference is substantive. Non-stationarity shifts the autocorrelation structure and produces spurious regressions if you ignore it."
      }
    ],
    "answer": "A",
    "why": "A stationary series has a <b>constant mean, constant variance and autocovariance that depends only on the lag</b> — it fluctuates around a fixed level with stable spread. A non-stationary series drifts: trending mean, changing variance, or level shifts.",
    "tip": "The usual fixes: differencing for trend, a log transform for variance, seasonal differencing for periodicity.",
    "ref": "Exercise 6 · Q4",
    "slide": [
      {
        "deck": "L7 Time series",
        "file": "L7_TimeSeries_2026.pdf",
        "page": "p.36"
      }
    ]
  },
  {
    "id": "e6-arma",
    "ex": 6,
    "topic": "AR vs MA dependencies",
    "type": "mcq",
    "stem": "What is the main difference between how AR(p) and MA(q) models handle dependencies in a time series?",
    "options": [
      {
        "k": "A",
        "t": "AR(p) depends on past <b>observations</b> X(t−1), X(t−2), …; MA(q) depends on past <b>error terms</b> ε(t−1), ε(t−2), …",
        "ok": true
      },
      {
        "k": "B",
        "t": "AR(p) depends on past error terms; MA(q) depends on past observations",
        "fb": "Swapped. AR looks at what happened; MA looks at how wrong the previous predictions were."
      },
      {
        "k": "C",
        "t": "AR(p) only handles seasonal data; MA(q) only handles trending data",
        "fb": "Seasonality and trend are dealt with by differencing and seasonal terms, not by choosing AR versus MA."
      },
      {
        "k": "D",
        "t": "AR(p) is parametric; MA(q) is non-parametric",
        "fb": "Both are parametric classical linear models. The difference is what they model, not whether they have parameters."
      }
    ],
    "answer": "A",
    "why": "<b>AR(p)</b>: X<sub>t</sub> is a linear combination of past observations — it captures persistence. <b>MA(q)</b>: X<sub>t</sub> is a linear combination of past errors — it captures how shocks decay. In practice both are combined as ARMA/ARIMA.",
    "tip": "Real series show both persistence and residual shock effects, which is why the combined model is the default.",
    "ref": "Exercise 6 · Q5",
    "slide": [
      {
        "deck": "L7 Time series",
        "file": "L7_TimeSeries_2026.pdf",
        "page": "p.51"
      },
      {
        "deck": "L7 Time series",
        "file": "L7_TimeSeries_2026.pdf",
        "page": "p.45"
      }
    ]
  },
  {
    "id": "e6-pre",
    "ex": 6,
    "topic": "Preprocessing for ARIMA",
    "type": "mcq",
    "stem": "A series has a non-stationary mean (upward trend), a seasonal pattern with period 12, and non-constant variance. What preprocessing should come before fitting ARIMA?",
    "options": [
      {
        "k": "A",
        "t": "Log transform to stabilise variance, seasonal differencing at lag 12 to remove seasonality, first differencing to remove the trend; also check for outliers",
        "ok": true
      },
      {
        "k": "B",
        "t": "First differencing alone is enough",
        "fb": "Differencing removes the trend but neither the changing variance nor the period-12 seasonality."
      },
      {
        "k": "C",
        "t": "Taking logs alone is enough",
        "fb": "A log transform only addresses variance. Trend and seasonality remain, so the series is still non-stationary."
      },
      {
        "k": "D",
        "t": "Fit a high-order ARIMA and skip preprocessing",
        "fb": "Without handling non-stationarity and non-constant variance the model fits spurious structure and the residuals will not be white noise."
      }
    ],
    "answer": "A",
    "why": "Three problems, three actions: <b>log transform</b> stabilises variance, <b>seasonal differencing at lag 12</b> removes the cycle, <b>first differencing</b> removes the trend and makes the mean stationary. Separately, <b>check for and handle outliers</b>.",
    "tip": "Order matters: stabilise variance before differencing. Once differenced, values can go negative and a log is no longer usable.",
    "ref": "Exercise 6 · Q6",
    "slide": [
      {
        "deck": "L7 Time series",
        "file": "L7_TimeSeries_2026.pdf",
        "page": "p.36"
      }
    ]
  },
  {
    "id": "e6-aic",
    "ex": 6,
    "topic": "AIC/BIC model choice",
    "type": "mcq",
    "stem": "Two candidate models: ARIMA(1,1,0) has AIC = 180.5 and BIC = 185.2; ARIMA(0,1,1) has AIC = 173.8 and BIC = 183.0. Which do you choose?",
    "options": [
      {
        "k": "A",
        "t": "ARIMA(1,1,0), because it contains an autoregressive term and more parameters make it more flexible",
        "fb": "More parameters is not an advantage. Both AIC and BIC penalise parameter count, so adding parameters without improving fit makes the score worse."
      },
      {
        "k": "B",
        "t": "ARIMA(0,1,1), because both its AIC and its BIC are smaller",
        "ok": true
      },
      {
        "k": "C",
        "t": "ARIMA(1,1,0), because the BIC gap of 2.2 is larger than the AIC gap, which is more robust",
        "fb": "Wrong direction. AIC and BIC are <b>smaller is better</b>; the size of a gap only says how strong the evidence is."
      },
      {
        "k": "D",
        "t": "Cannot decide without R²",
        "fb": "Model selection here is driven by information criteria plus residual diagnostics. R² is meaningless on a differenced, non-stationary series and is not the criterion being taught."
      }
    ],
    "answer": "B",
    "why": "AIC and BIC are both <b>smaller is better</b>, and both penalise parameter count (BIC more heavily, so it prefers parsimony). ARIMA(0,1,1) is smaller on both — 173.8 < 180.5 and 183.0 < 185.2 — so it wins.",
    "tip": "When AIC and BIC disagree: AIC targets predictive accuracy, BIC targets the true model. With a purely parsimonious preference, follow BIC and confirm with residual diagnostics.",
    "extra": "Note: the answer sheet prints the AIC as 178.3 for this question, which contradicts the 173.8 given in the question text. That is a typo in the answer key; the conclusion (ARIMA(0,1,1)) is unaffected, and in the exam the numbers in the question stem are authoritative.",
    "ref": "Exercise 6 · Q7",
    "slide": [
      {
        "deck": "L7 Time series",
        "file": "L7_TimeSeries_2026.pdf",
        "page": "p.73"
      }
    ]
  },
  {
    "id": "e6-resid",
    "ex": 6,
    "topic": "Residual diagnostics",
    "type": "mcq",
    "stem": "What assumptions should the residuals of a properly fitted ARIMA model satisfy, and how do you test them?",
    "options": [
      {
        "k": "A",
        "t": "They should be white noise — independent, zero mean, constant variance — and approximately normal; test with Ljung-Box for autocorrelation, Shapiro-Wilk for normality, and residual plots for heteroscedasticity",
        "ok": true
      },
      {
        "k": "B",
        "t": "They should show clear autocorrelation that grows over time",
        "fb": "Residual autocorrelation means the model failed to extract available structure — a sign of under-fitting, not adequacy."
      },
      {
        "k": "C",
        "t": "It is enough that the residuals are not zero-mean",
        "fb": "Zero mean is one requirement, and it is required <i>to be</i> zero, not to be non-zero. Meeting only that is nowhere near enough."
      },
      {
        "k": "D",
        "t": "R² is enough; no dedicated tests are needed",
        "fb": "Residual diagnostics has its own toolkit — Ljung-Box, Shapiro-Wilk, residual ACF plots — which R² cannot replace."
      }
    ],
    "answer": "A",
    "why": "Four assumptions: <b>white noise (independent)</b>, <b>normally distributed</b>, <b>homoscedastic</b>, <b>zero mean</b>.<br>Tests: <b>Ljung-Box</b> for residual autocorrelation, <b>Shapiro-Wilk</b> for normality, <b>residual-versus-fitted plot</b> for heteroscedasticity, <b>ACF of residuals</b> for leftover pattern.",
    "tip": "Residuals are the information the model left behind. Passing diagnostics means there is no extractable structure left — that is what makes the model adequate.",
    "ref": "Exercise 6 · Q8"
  },
  {
    "id": "e6-limit",
    "ex": 6,
    "topic": "ARIMA strengths and limits",
    "type": "mcq",
    "stem": "Which pairing of advantages and limitations of the classic ARIMA models is correct?",
    "options": [
      {
        "k": "A",
        "t": "Advantages: solid theory, flexibility through p, d, q, parsimony. Limitations: linear assumption, univariate, manual order selection",
        "ok": true
      },
      {
        "k": "B",
        "t": "Advantages: captures non-linearity automatically and includes exogenous variables. Limitations: too many parameters to estimate",
        "fb": "The opposite is true. ARIMA is linear and essentially univariate; exogenous inputs require ARIMAX/VAR-style extensions."
      },
      {
        "k": "C",
        "t": "Advantages: requires no assumptions. Limitations: too slow to compute",
        "fb": "ARIMA carries explicit linearity and stationarity assumptions, and it is not computationally slow on modern hardware."
      },
      {
        "k": "D",
        "t": "Advantages: handles arbitrarily long memory. Limitations: cannot forecast more than one step",
        "fb": "ARIMA does multi-step forecasting; long memory (fractional differencing) is what it cannot do."
      }
    ],
    "answer": "A",
    "why": "<b>Strengths</b>: well-established statistical theory, flexible through different p, d, q combinations, and parsimonious — few parameters capture complex temporal dependence. <b>Limits</b>: only <b>linear</b> relationships, <b>univariate</b> by default, and order selection depends on human judgement reading ACF/PACF.",
    "tip": "When answering, pair each limitation with a fix: non-linearity → tree models or deep nets; multiple variables → VAR/ARIMAX; order selection → auto-ARIMA.",
    "ref": "Exercise 6 · Q9 (open question)"
  },
  {
    "id": "e7-table",
    "ex": 7,
    "topic": "MapReduce vs Spark",
    "type": "mcq",
    "stem": "What is the <b>primary data abstraction</b> of Hadoop MapReduce and of Apache Spark respectively?",
    "options": [
      {
        "k": "A",
        "t": "MapReduce uses key-value pairs; Spark uses RDDs (Resilient Distributed Datasets)",
        "ok": true
      },
      {
        "k": "B",
        "t": "MapReduce uses RDDs; Spark uses DataFrames",
        "fb": "RDD is a Spark concept, not a MapReduce one. MapReduce only knows key-value pairs."
      },
      {
        "k": "C",
        "t": "Both use relational tables",
        "fb": "Tables are the abstraction layer of Hive and Spark SQL; MapReduce and RDD sit below that."
      },
      {
        "k": "D",
        "t": "MapReduce uses files; Spark uses a database",
        "fb": "HDFS is the file system. Both are compute frameworks, so the comparison is about the unit of data they process."
      }
    ],
    "answer": "A",
    "why": "MapReduce's programming model is only <b>key-value pairs</b> — map emits (k, v), reduce aggregates by key. Spark's core abstraction is the <b>RDD</b>: a partitioned, immutable collection that can be cached and rebuilt from lineage.",
    "tip": "Be ready to reproduce the five-row table: data abstraction, processing location, execution model, iterative performance, API richness.",
    "ref": "Exercise 7 · Q1 (table)",
    "slide": [
      {
        "deck": "L8 Spark",
        "file": "L8_Spark_2026.pdf",
        "page": "p.35"
      },
      {
        "deck": "L5 Hadoop",
        "file": "L5_Hadoop_2026.pdf",
        "page": "p.8"
      }
    ]
  },
  {
    "id": "e7-rdd",
    "ex": 7,
    "topic": "RDD properties",
    "type": "mcq",
    "stem": "What are the three fundamental properties of an RDD?",
    "options": [
      {
        "k": "A",
        "t": "Resilient (a lost partition is recomputed from lineage), distributed (partitions spread across the cluster), immutable (a transformation creates a new RDD)",
        "ok": true
      },
      {
        "k": "B",
        "t": "Relational, distributed, durable",
        "fb": "“Relational” is not a Spark property — an RDD is a dataset, not a table — and it is not inherently durable."
      },
      {
        "k": "C",
        "t": "Resilient, replicated, read-only",
        "fb": "RDDs survive failures by <b>recomputing from lineage</b>, not by replication. That is what makes them cheaper than replicas."
      },
      {
        "k": "D",
        "t": "Random, distributed, dynamic",
        "fb": "Neither “random” nor “dynamic” holds: an RDD is produced by deterministic transformations and is immutable once built."
      }
    ],
    "answer": "A",
    "why": "<b>Resilient</b>: a lost partition is rebuilt by replaying the transformations that created it (its lineage), instead of restoring a copy. <b>Distributed</b>: data is partitioned across nodes and processed in parallel. <b>Immutable</b>: it cannot change after creation — every transformation yields a <b>new</b> RDD.",
    "tip": "Immutability is what makes lazy evaluation and lineage-based recovery possible: if you never mutate, you can always recompute.",
    "ref": "Exercise 7 · Q2",
    "slide": [
      {
        "deck": "L8 Spark",
        "file": "L8_Spark_2026.pdf",
        "page": "p.35"
      }
    ]
  },
  {
    "id": "e7-ops",
    "ex": 7,
    "topic": "Transformations vs actions",
    "type": "mcq",
    "stem": "In Spark, which category does <code>filter()</code> belong to, and which does <code>count()</code>?",
    "options": [
      {
        "k": "A",
        "t": "Both are transformations",
        "fb": "count() is not a transformation — it triggers computation and returns a value to the driver."
      },
      {
        "k": "B",
        "t": "Both are actions",
        "fb": "filter() is not an action — it records the filter and returns a new RDD without scanning anything."
      },
      {
        "k": "C",
        "t": "filter() is a transformation and count() is an action",
        "ok": true
      },
      {
        "k": "D",
        "t": "filter() is an action and count() is a transformation",
        "fb": "Exactly reversed: filter returns a new RDD (lazy, no computation); count returns a number to the driver (triggers computation)."
      }
    ],
    "answer": "C",
    "why": "<b>Transformations</b> — map, filter, groupByKey, join — are lazy, only record lineage in the DAG, and return a <b>new RDD</b>. <b>Actions</b> — count, collect, reduce, saveAsTextFile — trigger the distributed computation and bring a result back to the driver or write it out.",
    "tip": "One sentence: only an action makes Spark actually do the work.",
    "ref": "Exercise 7 · Q2",
    "slide": [
      {
        "deck": "L8 Spark",
        "file": "L8_Spark_2026.pdf",
        "page": "p.39–40"
      }
    ]
  },
  {
    "id": "e7-code",
    "ex": 7,
    "topic": "Writing a filter",
    "type": "mcq",
    "stem": "An RDD <code>logLinesRDD</code> holds the lines of a server log. Which single line creates <code>errorLines</code> containing only lines with “ERROR”?",
    "options": [
      {
        "k": "A",
        "t": "<code>errorLines = logLinesRDD.filter(lambda line: &quot;ERROR&quot; in line)</code>",
        "ok": true
      },
      {
        "k": "B",
        "t": "<code>errorLines = logLinesRDD.map(lambda line: &quot;ERROR&quot; in line)</code>",
        "fb": "map transforms each element and preserves the element count, so this yields a bunch of booleans, not the filtered log lines."
      },
      {
        "k": "C",
        "t": "<code>errorLines = logLinesRDD.filter(&quot;ERROR&quot;)</code>",
        "fb": "filter needs a function (or an expression) returning a boolean. A bare string is not a predicate."
      },
      {
        "k": "D",
        "t": "<code>errorLines = logLinesRDD.collect(); [l for l in errorLines if &quot;ERROR&quot; in l]</code>",
        "fb": "collect() pulls the entire data set to the driver as a single-machine list, destroying the parallelism, and will run out of memory at any real size."
      }
    ],
    "answer": "A",
    "why": "<code>filter</code> takes an “element → boolean” function and keeps the elements for which it returns true. Python: <code>logLinesRDD.filter(lambda line: &quot;ERROR&quot; in line)</code>. Scala: <code>logLinesRDD.filter(line =&gt; line.contains(&quot;ERROR&quot;))</code>.",
    "tip": "Do not confuse them: filter changes the <b>number</b> of records, map changes their <b>content</b>.",
    "ref": "Exercise 7 · Q3",
    "slide": [
      {
        "deck": "L8 Spark",
        "file": "L8_Spark_2026.pdf",
        "page": "p.41"
      }
    ]
  },
  {
    "id": "e7-lazy",
    "ex": 7,
    "topic": "Lazy evaluation",
    "type": "mcq",
    "stem": "What is lazy evaluation in Spark, and what is its main benefit?",
    "options": [
      {
        "k": "A",
        "t": "Transformations are not executed immediately; they accumulate into a DAG, and nothing runs until an action is called — so Spark can optimise the whole chain, pipeline stages and avoid moving data",
        "ok": true
      },
      {
        "k": "B",
        "t": "Spark delays starting the cluster, which saves power",
        "fb": "Laziness is about deferring computation, not about when machines boot."
      },
      {
        "k": "C",
        "t": "Results are kept in memory only briefly and then discarded, which saves memory",
        "fb": "That describes cache eviction; lazy evaluation is about <i>when</i> computation happens."
      },
      {
        "k": "D",
        "t": "Each transformation executes immediately, so results are visible right away",
        "fb": "That is the opposite of Spark — immediate execution is the Hadoop MapReduce (eager) model."
      }
    ],
    "answer": "A",
    "why": "Transformations only build lineage. When an action finally arrives, Spark can see the <b>whole chain</b> and optimise it: fuse narrow transformations into one pass, skip unnecessary stages, and reduce shuffles.",
    "tip": "The exam-favourite contrast: MapReduce is eager and writes to disk every job; Spark is lazy and executes the accumulated DAG in one go.",
    "ref": "Exercise 7 · Q4",
    "slide": [
      {
        "deck": "L8 Spark",
        "file": "L8_Spark_2026.pdf",
        "page": "p.39"
      }
    ]
  },
  {
    "id": "e7-libs",
    "ex": 7,
    "topic": "Spark libraries",
    "type": "fill",
    "stem": "Match each Spark library to its purpose: <b>A</b> = scalable machine learning, <b>B</b> = graph and graph-parallel computation, <b>C</b> = real-time streaming data, <b>D</b> = structured data and SQL queries. Write one letter per library.",
    "blanks": [
      {
        "label": "Spark SQL =",
        "hint": "one letter",
        "accept": [
          "d",
          "1-d",
          "1d"
        ]
      },
      {
        "label": "MLlib =",
        "hint": "one letter",
        "accept": [
          "a",
          "2-a",
          "2a"
        ]
      },
      {
        "label": "Spark Streaming =",
        "hint": "one letter",
        "accept": [
          "c",
          "3-c",
          "3c"
        ]
      },
      {
        "label": "GraphX =",
        "hint": "one letter",
        "accept": [
          "b",
          "4-b",
          "4b"
        ]
      }
    ],
    "why": "The matching is <b>1-D</b> (Spark SQL → structured data and SQL), <b>2-A</b> (MLlib → machine learning), <b>3-C</b> (Spark Streaming → real-time streams), <b>4-B</b> (GraphX → graph computation).",
    "tip": "The names already tell you: SQL → structured, ML → machine learning, Streaming → streams, Graph → graphs. This one is nearly free marks.",
    "ref": "Exercise 7 · Q5 (matching)",
    "slide": [
      {
        "deck": "L8 Spark",
        "file": "L8_Spark_2026.pdf",
        "page": "p.20"
      },
      {
        "deck": "L8 Spark",
        "file": "L8_Spark_2026.pdf",
        "page": "p.23"
      },
      {
        "deck": "L8 Spark",
        "file": "L8_Spark_2026.pdf",
        "page": "p.90"
      }
    ]
  },
  {
    "id": "e7-bcast",
    "ex": 7,
    "topic": "Broadcast variables",
    "type": "mcq",
    "stem": "When is it more efficient to use a broadcast variable in Spark?",
    "options": [
      {
        "k": "A",
        "t": "When a large read-only data set — a lookup table or a machine-learning model — must be available to all workers; each executor receives it once and caches it",
        "ok": true
      },
      {
        "k": "B",
        "t": "When a counter must be read and written by every executor",
        "fb": "Counters are an accumulator's job. A broadcast variable is read-only."
      },
      {
        "k": "C",
        "t": "When two very large tables must be joined",
        "fb": "Broadcasting suits one-large-one-small. Broadcasting a second large table can exceed executor memory."
      },
      {
        "k": "D",
        "t": "When task results must be aggregated back to the driver",
        "fb": "Returning results to the driver is what actions (collect, reduce) do."
      }
    ],
    "answer": "A",
    "why": "A broadcast variable distributes <b>large, read-only data</b> — lookup tables, model parameters — to all workers. It is efficient because the value is shipped <b>once per executor and cached</b>; otherwise it is captured in every task's closure and re-sent with each task, which is a large network cost.",
    "tip": "Decision rule: one large + one small → broadcast the small one; read-only sharing → broadcast; accumulate a counter → accumulator.",
    "ref": "Exercise 7 · Q6",
    "slide": [
      {
        "deck": "L8 Spark",
        "file": "L8_Spark_2026.pdf",
        "page": "p.62"
      }
    ]
  },
  {
    "id": "e7-iter",
    "ex": 7,
    "topic": "Why iteration is faster",
    "type": "mcq",
    "stem": "Iterative algorithms such as k-means or logistic regression run far faster on Spark than on Hadoop MapReduce. What is the primary architectural reason?",
    "options": [
      {
        "k": "A",
        "t": "Spark can cache the data in memory across iterations, whereas MapReduce reads from HDFS and writes intermediate results back to disk on every round",
        "ok": true
      },
      {
        "k": "B",
        "t": "Spark's programming language is faster",
        "fb": "A language difference cannot explain an order-of-magnitude gap. What matters is whether the data stays in memory."
      },
      {
        "k": "C",
        "t": "Spark automatically rewrites algorithms into parallel versions",
        "fb": "Rewriting the algorithm is the developer's job. Spark supplies an execution engine, not algorithmic magic."
      },
      {
        "k": "D",
        "t": "Spark needs no shuffle at all",
        "fb": "Spark absolutely shuffles — groupByKey and join do. It merely keeps intermediate data in memory where it can."
      }
    ],
    "answer": "A",
    "why": "Each MapReduce iteration is a full read-from-HDFS → compute → write-to-HDFS cycle, so repeated disk I/O dominates. Spark's <code>cache()</code>/<code>persist()</code> keeps the intermediate RDD in memory, so the next iteration reads from RAM, which is orders of magnitude faster.",
    "tip": "Answer template: MR writes to disk each round → disk I/O is the bottleneck → Spark caches in memory across rounds → biggest win on iterative workloads.",
    "ref": "Exercise 7 · Q7",
    "slide": [
      {
        "deck": "L8 Spark",
        "file": "L8_Spark_2026.pdf",
        "page": "p.13"
      }
    ]
  },
  {
    "id": "e7-acc",
    "ex": 7,
    "topic": "Accumulators",
    "type": "mcq",
    "stem": "What is a Spark accumulator for, and what is the key restriction on how tasks may use it?",
    "options": [
      {
        "k": "A",
        "t": "It performs aggregate accumulation (counters, sums) in parallel; tasks may only write — they add to it but cannot read it, and only the driver can read the final value",
        "ok": true
      },
      {
        "k": "B",
        "t": "It shares a readable and writable large table between tasks",
        "fb": "That is the role of a broadcast variable (read-only) or external storage. An accumulator is not a general shared container."
      },
      {
        "k": "C",
        "t": "It caches intermediate RDDs to avoid recomputation",
        "fb": "Caching is what cache()/persist() do, nothing to do with accumulators."
      },
      {
        "k": "D",
        "t": "It writes results back to HDFS",
        "fb": "Writing to storage is the job of actions such as saveAsTextFile."
      }
    ],
    "answer": "A",
    "why": "<b>Purpose</b>: accumulate counts or sums in parallel on the workers — errors seen, records processed — and aggregate back to the driver. <b>Restriction</b>: tasks are <b>write-only</b>; an executor can add to the accumulator but cannot read the current value. Only the driver reads the final aggregate after the job finishes.",
    "tip": "Also beware: task retries and speculative execution can double-count, so an accumulator is not exactly-once — mention this if the question asks for a caveat.",
    "ref": "Exercise 7 · Q8",
    "slide": [
      {
        "deck": "L8 Spark",
        "file": "L8_Spark_2026.pdf",
        "page": "p.64"
      }
    ]
  },
  {
    "id": "e8-table",
    "ex": 8,
    "topic": "MPI vs OpenMP memory model",
    "type": "fill",
    "stem": "Compare the memory models: MPI uses ______ memory (each process has private memory), while OpenMP uses ______ memory (threads access the same address space directly).",
    "blanks": [
      {
        "label": "MPI =",
        "hint": "name of the memory model",
        "accept": [
          "distributed",
          "distributed memory",
          "distributedmemory",
          "分布式"
        ]
      },
      {
        "label": "OpenMP =",
        "hint": "name of the memory model",
        "accept": [
          "shared",
          "shared memory",
          "sharedmemory",
          "共享"
        ]
      }
    ],
    "why": "MPI is <b>distributed memory</b> with explicit message passing (MPI_Send, MPI_Bcast, MPI_Reduce): each process has private memory and cooperation happens by sending messages. OpenMP is <b>shared memory</b> with compiler directives (<code>#pragma omp parallel</code>): threads read and write the same address space.",
    "tip": "Learn all four rows of the comparison: memory model, communication method, mechanism, unit of parallelism (process vs thread).",
    "ref": "Exercise 8 · Q1 (table)",
    "slide": [
      {
        "deck": "L9 Other parallel",
        "file": "L9_ParallelComputingOthers_2026.pdf",
        "page": "p.10–11"
      }
    ]
  },
  {
    "id": "e8-forkjoin",
    "ex": 8,
    "topic": "fork-join model",
    "type": "mcq",
    "stem": "How does the fork-join execution model used by OpenMP work?",
    "options": [
      {
        "k": "A",
        "t": "A master thread enters a parallel region, forks a team of threads that run the region's code concurrently, then synchronises and joins at the end while the master continues alone",
        "ok": true
      },
      {
        "k": "B",
        "t": "Each thread starts its own process and writes results to a file at the end",
        "fb": "That is multi-process with file-based exchange; OpenMP uses threads in one process sharing memory."
      },
      {
        "k": "C",
        "t": "Threads persist forever and the master is just one of them",
        "fb": "OpenMP's worker threads are recycled (joined) at the end of each parallel region; they are not resident."
      },
      {
        "k": "D",
        "t": "Forking duplicates the data for every thread so nothing is shared",
        "fb": "The opposite: OpenMP threads share one address space, and variables are shared unless declared private."
      }
    ],
    "answer": "A",
    "why": "Fork-join starts from a single <b>master thread</b>. At <code>#pragma omp parallel</code> it <b>forks</b> a team; the team executes the region concurrently; at the end of the region they <b>synchronise and join</b>, and the master continues single-threaded.",
    "tip": "This model fits programs that alternate serial and parallel sections, and it is what makes incremental parallelisation with OpenMP practical.",
    "ref": "Exercise 8 · Q2",
    "slide": [
      {
        "deck": "L9 Other parallel",
        "file": "L9_ParallelComputingOthers_2026.pdf",
        "page": "p.33"
      }
    ]
  },
  {
    "id": "e8-collective",
    "ex": 8,
    "topic": "Collective operations",
    "type": "mcq",
    "stem": "What are the communication patterns of MPI_Bcast and MPI_Reduce?",
    "options": [
      {
        "k": "A",
        "t": "MPI_Bcast is one-to-all (the root sends the same data to every process); MPI_Reduce is all-to-one (all processes reduce down to the root)",
        "ok": true
      },
      {
        "k": "B",
        "t": "MPI_Bcast is all-to-one; MPI_Reduce is one-to-all",
        "fb": "Reversed. Broadcast means broadcasting — one to all."
      },
      {
        "k": "C",
        "t": "Both are one-to-one, differing only in message size",
        "fb": "Both are collective operations involving every process in the communicator, not point-to-point."
      },
      {
        "k": "D",
        "t": "Both are all-to-all: gather everything, then distribute",
        "fb": "That is MPI_Allreduce. Neither Bcast nor Reduce has that semantics."
      }
    ],
    "answer": "A",
    "why": "<b>MPI_Bcast</b>: the designated <b>root</b> sends one copy of the data to every other process — <b>one-to-all</b>. <b>MPI_Reduce</b>: data from all processes is collected, combined with an operation (sum, max, min) and stored on the <b>root</b> — <b>all-to-one</b>.",
    "tip": "Two more worth knowing: MPI_Scatter hands different chunks from the root to each process; MPI_Gather collects each process's contribution onto the root.",
    "ref": "Exercise 8 · Q3",
    "slide": [
      {
        "deck": "L9 Other parallel",
        "file": "L9_ParallelComputingOthers_2026.pdf",
        "page": "p.24"
      }
    ]
  },
  {
    "id": "e8-gpu",
    "ex": 8,
    "topic": "CPU vs GPU",
    "type": "mcq",
    "stem": "What is the fundamental architectural difference between a CPU and a GPU, and why does it suit matrix algebra?",
    "options": [
      {
        "k": "A",
        "t": "A CPU has a few powerful, complex cores tuned for low-latency single-threaded work; a GPU has hundreds or thousands of smaller, simpler cores tuned for throughput on independent data",
        "ok": true
      },
      {
        "k": "B",
        "t": "Every GPU core is far faster than a CPU core",
        "fb": "Per core, a GPU core is usually <b>slower</b>. The advantage is the number of cores and the resulting throughput."
      },
      {
        "k": "C",
        "t": "The GPU has far more disk capacity",
        "fb": "Disk or VRAM capacity is not the source of parallel capability; core count and memory bandwidth are."
      },
      {
        "k": "D",
        "t": "A GPU automatically parallelises any program",
        "fb": "Only workloads decomposable into many independent, identical operations benefit. Strongly dependent tasks run slower on a GPU."
      }
    ],
    "answer": "A",
    "why": "A CPU is built around a few complex cores with branch prediction, optimising <b>latency</b> — finish one task quickly. A GPU is built around many simple cores optimising <b>throughput</b> — the same instruction over masses of data. Matrix multiplication is nothing but a huge number of independent multiply-adds, so it maps perfectly.",
    "tip": "One line: the CPU makes one thing finish fast; the GPU makes many things finish at once.",
    "ref": "Exercise 8 · Q4",
    "slide": [
      {
        "deck": "L9 Other parallel",
        "file": "L9_ParallelComputingOthers_2026.pdf",
        "page": "p.60"
      },
      {
        "deck": "L9 Other parallel",
        "file": "L9_ParallelComputingOthers_2026.pdf",
        "page": "p.63"
      }
    ]
  },
  {
    "id": "e8-polars",
    "ex": 8,
    "topic": "Why Polars is fast",
    "type": "mcq",
    "stem": "Which set all appears among the reasons the lecture gives for Polars outperforming older libraries such as pandas?",
    "options": [
      {
        "k": "A",
        "t": "Automatic multi-core execution, a Rust core, Apache Arrow zero-copy, its own query optimiser, and out-of-core streaming",
        "ok": true
      },
      {
        "k": "B",
        "t": "A core rewritten in Python, a pandas backend, and mandatory row-wise storage",
        "fb": "The opposite: Polars' core is Rust, storage is columnar Arrow, and it does not depend on pandas."
      },
      {
        "k": "C",
        "t": "GPU-only execution requiring hand-written CUDA kernels",
        "fb": "The lecture is about CPU multicore execution and columnar layout, not about writing CUDA."
      },
      {
        "k": "D",
        "t": "Loading everything into RAM and staying single-threaded to avoid contention",
        "fb": "Single-threading and whole-data-in-RAM are the old model Polars moves away from; it supports out-of-core streaming."
      }
    ],
    "answer": "A",
    "why": "Five reasons (any two earn the marks): <b>embarrassingly parallel</b> — uses all CPU cores automatically; <b>written in Rust</b> — fine-grained memory control and speed; <b>Apache Arrow</b> — zero-copy data sharing; <b>query optimiser</b>; <b>out-of-core streaming</b> — handles data larger than RAM.",
    "tip": "Answer with the chain “columnar + Arrow + multicore + optimiser” rather than only “it is written in Rust”.",
    "ref": "Exercise 8 · Q5",
    "slide": [
      {
        "deck": "L9 Other parallel",
        "file": "L9_ParallelComputingOthers_2026.pdf",
        "page": "p.46"
      }
    ]
  },
  {
    "id": "e8-spectrum",
    "ex": 8,
    "topic": "Explicit vs implicit control",
    "type": "mcq",
    "stem": "Along the spectrum from explicit control (MPI) to implicit control (Spark), what is the main trade-off for a developer?",
    "options": [
      {
        "k": "A",
        "t": "Explicit control gives fine-grained control over communication, data distribution and synchronisation — high performance ceiling but hard to write; implicit control automates scheduling, distribution and fault tolerance — easy to develop but restrictive and hard to tune",
        "ok": true
      },
      {
        "k": "B",
        "t": "Explicit control is easier to write and implicit control performs better",
        "fb": "Reversed. Explicit is fast but hard; implicit is restrictive but easy."
      },
      {
        "k": "C",
        "t": "They differ only in programming language, with identical performance",
        "fb": "The difference is the granularity of control, which sets both the performance ceiling and the development cost."
      },
      {
        "k": "D",
        "t": "Implicit control needs no thought about data distribution, so it is always better",
        "fb": "You do not think about it because the framework decides for you — and you also lose the ability to optimise it."
      }
    ],
    "answer": "A",
    "why": "<b>Explicit</b> (MPI): fine-grained control over process communication, data distribution and synchronisation — maximum optimisation, high complexity, “fast but hard”. <b>Implicit</b> (Spark): the framework handles scheduling, distribution and fault tolerance — fast to build, but restrictive with little low-level tuning, “restrictive but easy”.",
    "tip": "This spectrum is the spine of the course: MPI/OpenMP → CUDA/OpenACC → Spark/Hadoop. To the right it gets easier and gives up control.",
    "ref": "Exercise 8 · Q6"
  },
  {
    "id": "e8-wordcount",
    "ex": 8,
    "topic": "Word count benchmark",
    "type": "mcq",
    "stem": "In the word-count benchmark, MPI/OpenMP beats Apache Spark. What is the best explanation?",
    "options": [
      {
        "k": "A",
        "t": "Spark pays for scalability and fault tolerance — scheduling, shuffling and lineage bookkeeping; MPI/OpenMP target tightly-coupled HPC, assume reliable hardware and have very low overhead",
        "ok": true
      },
      {
        "k": "B",
        "t": "Spark's word-count implementation has a bug and miscounts",
        "fb": "This is a performance difference, not a correctness one. Spark's word count is correct."
      },
      {
        "k": "C",
        "t": "MPI automatically uses the GPU while Spark cannot",
        "fb": "MPI does not automatically use a GPU; that needs CUDA or OpenACC. It is not the explanation here."
      },
      {
        "k": "D",
        "t": "Spark only handles small data and degrades to a single machine",
        "fb": "The opposite: Spark's strength is massive data. It looks heavy only on modest, compute-bound workloads."
      }
    ],
    "answer": "A",
    "why": "Spark is designed for <b>scale plus fault tolerance</b>, which costs task scheduling, cross-node shuffle and lineage tracking so failed work can be recomputed. MPI/OpenMP target <b>tightly-coupled HPC</b> with direct control over communication and the assumption that hardware is reliable, so overhead is minimal. On a compute-bound, fixed-size task, the low-overhead side wins.",
    "tip": "State the fixed overhead the framework pays for scalability — that answers the “why” far better than “Spark is slow”.",
    "ref": "Exercise 8 · Q7"
  },
  {
    "id": "e8-openacc",
    "ex": 8,
    "topic": "OpenACC",
    "type": "mcq",
    "stem": "What mechanism does OpenACC use for GPU acceleration, and how does it simplify life compared with hand-written CUDA?",
    "options": [
      {
        "k": "A",
        "t": "Compiler directives such as #pragma acc kernels mark hot loops; the compiler generates the GPU kernels and manages data transfers, so nothing has to be rewritten",
        "ok": true
      },
      {
        "k": "B",
        "t": "Hand-written assembly kernels with explicit register control",
        "fb": "That is even lower level than CUDA — the opposite of “simpler than CUDA”."
      },
      {
        "k": "C",
        "t": "Automatic translation of Python into CUDA C",
        "fb": "Some DSLs and compilers do that, but it is not OpenACC's mechanism."
      },
      {
        "k": "D",
        "t": "The runtime decides which loops go to the GPU with no annotations at all",
        "fb": "OpenACC requires the programmer to mark the regions to offload with directives. With no annotations it has nothing to act on."
      }
    ],
    "answer": "A",
    "why": "The mechanism is <b>compiler directives</b> — <code>#pragma acc kernels</code> in C, <code>!$acc kernels</code> in Fortran. You annotate existing hot loops; the compiler produces the GPU kernel, arranges host-device transfers and runs the parallel code. That enables <b>incremental parallelisation</b> instead of a full rewrite.",
    "tip": "Abstraction ladder from low to high: CUDA → OpenACC → higher-level frameworks. Higher means less effort and less control.",
    "ref": "Exercise 8 · Q8",
    "slide": [
      {
        "deck": "L9 Other parallel",
        "file": "L9_ParallelComputingOthers_2026.pdf",
        "page": "p.68"
      }
    ]
  },
  {
    "id": "lq-rdd-props",
    "ex": 9,
    "topic": "RDD characteristics",
    "type": "multi",
    "stem": "What are the three main characteristics of an RDD in Apache Spark?",
    "options": [
      {
        "k": "A",
        "t": "Fault tolerance",
        "ok": true,
        "fb": "Correct: an RDD rebuilds a lost partition by replaying its lineage, so a node failure does not lose data."
      },
      {
        "k": "B",
        "t": "Scalability",
        "ok": true,
        "fb": "Correct: partitions spread across the cluster, so adding nodes adds capacity."
      },
      {
        "k": "C",
        "t": "Data locality",
        "ok": true,
        "fb": "Correct: Spark schedules tasks next to the partitions they read, avoiding network transfer."
      },
      {
        "k": "D",
        "t": "Redundancy",
        "fb": "Not one of them. RDDs survive failures by recomputation from lineage, not by keeping redundant copies — that is precisely what makes them cheaper."
      },
      {
        "k": "E",
        "t": "Data dependency",
        "fb": "Not one of them. Dependencies between operations are what lineage records, but “data dependency” is a parallel-programming hazard, not an RDD characteristic."
      },
      {
        "k": "F",
        "t": "Readiness",
        "fb": "Not one of them. It is a made-up distractor; readiness says nothing about why RDDs are fault-tolerant or parallel."
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "why": "The lecture's three: <b>fault tolerance</b> (recompute from lineage), <b>scalability</b> (partitioned, add nodes), <b>data locality</b> (schedule work where the data is).",
    "tip": "Careful — Exercise 7 phrases the same idea as resilient / distributed / immutable, while the lecture quiz uses fault tolerance / scalability / data locality. They describe the same properties from different angles; answer whichever vocabulary the question uses.",
    "ref": "Lecture · Spark (RDD characteristics)",
    "slide": [
      {
        "deck": "L8 Spark",
        "file": "L8_Spark_2026.pdf",
        "page": "p.34"
      }
    ]
  },
  {
    "id": "lq-flink",
    "ex": 9,
    "topic": "Flink vs Spark",
    "type": "mcq",
    "stem": "True or false: Apache Flink is the third-generation big data engine, and it <b>always</b> outperforms earlier engines such as Apache Spark.",
    "options": [
      {
        "k": "A",
        "t": "True",
        "fb": "The word “always” is what sinks it. Flink is indeed a newer generation with strong streaming support, but no engine wins on every workload — Spark still wins on mature in-memory batch and on ecosystem breadth."
      },
      {
        "k": "B",
        "t": "False",
        "ok": true
      }
    ],
    "answer": "B",
    "why": "Flink is a newer generation engine with genuinely better streaming semantics (true event-at-a-time, low latency), but “always outperforms” is false: performance depends on the workload, and Spark remains competitive or better on many batch and ML workloads.",
    "tip": "Exam statements containing <b>always</b>, <b>never</b> or <b>can only</b> are usually false. Say what it is better <i>at</i>, not that it is better everywhere.",
    "ref": "Lecture · Spark / Flink"
  },
  {
    "id": "lq-spark-lang",
    "ex": 9,
    "topic": "Spark's native language",
    "type": "mcq",
    "stem": "Apache Spark is native in which language?",
    "options": [
      {
        "k": "A",
        "t": "Python",
        "fb": "PySpark is a binding over the JVM engine. Python is the most popular way to <i>use</i> Spark, but the engine is not written in it."
      },
      {
        "k": "B",
        "t": "Java",
        "fb": "Spark runs on the JVM and is often used from Java, but Java is not the language it was written in."
      },
      {
        "k": "C",
        "t": "Scala",
        "ok": true
      },
      {
        "k": "D",
        "t": "R",
        "fb": "SparkR is a binding for R users; the engine itself is not written in R."
      }
    ],
    "answer": "C",
    "why": "Spark is written in <b>Scala</b> and runs on the JVM. Python, Java, R and SQL are APIs layered on top of the same engine.",
    "tip": "If the question says “native language”, it means the implementation language, not the most-used API. That distinction is exactly what the poll tested.",
    "ref": "Lecture · Spark (language)",
    "slide": [
      {
        "deck": "L8 Spark",
        "file": "L8_Spark_2026.pdf",
        "page": "p.10"
      }
    ]
  },
  {
    "id": "lq-hybrid",
    "ex": 9,
    "topic": "MPI + OpenMP hybrid",
    "type": "mcq",
    "stem": "True or false: MPI targets distributed memory and OpenMP targets shared memory, so they are often combined in hybrid architectures on modern supercomputers.",
    "options": [
      {
        "k": "A",
        "t": "True",
        "ok": true
      },
      {
        "k": "B",
        "t": "False",
        "fb": "Both halves are right: MPI is the distributed-memory model and OpenMP the shared-memory one, and combining them is standard practice on clusters of multicore nodes."
      }
    ],
    "answer": "A",
    "why": "A supercomputer is a cluster of multicore nodes: <b>MPI across nodes</b> (message passing between processes) and <b>OpenMP within a node</b> (threads sharing memory). Using both is the hybrid model, and it reduces the number of MPI ranks while still exploiting on-node parallelism.",
    "tip": "The usual layout is one MPI process per NUMA domain or per socket, with OpenMP threads inside it.",
    "ref": "Lecture · MPI/OpenMP",
    "slide": [
      {
        "deck": "L9 MPI distributed, OpenMP shared",
        "file": "L9_ParallelComputingOthers_2026.pdf",
        "page": "p.10–11"
      }
    ]
  },
  {
    "id": "lq-spark-trends",
    "ex": 9,
    "topic": "Trends behind Spark",
    "type": "multi",
    "stem": "What are the four trends that led to Apache Spark?",
    "options": [
      {
        "k": "A",
        "t": "Distributed computing",
        "ok": true,
        "fb": "Correct: Spark assumes a cluster of commodity machines, continuing the MapReduce direction."
      },
      {
        "k": "B",
        "t": "Big data",
        "ok": true,
        "fb": "Correct: data volumes outgrew a single machine, which is what motivates a distributed engine."
      },
      {
        "k": "C",
        "t": "Machine learning",
        "ok": true,
        "fb": "Correct: MLlib exists because iterative, repeated-pass workloads are exactly what disk-based MapReduce does badly."
      },
      {
        "k": "D",
        "t": "Data processing",
        "ok": true,
        "fb": "Correct: general-purpose data processing (SQL, ETL, graphs) drove the unification under one engine."
      },
      {
        "k": "E",
        "t": "Memory cost",
        "fb": "Not one of the four. Falling memory prices made in-memory caching practical — a precondition — but the lecture does not list it as one of the four trends."
      },
      {
        "k": "F",
        "t": "Large language models",
        "fb": "Not one of the four. LLMs postdate Spark and played no part in its design."
      },
      {
        "k": "G",
        "t": "Data stream velocity",
        "fb": "Not one of the four. Streaming is handled by Spark Streaming, but velocity is not listed among the four trends that produced Spark."
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "why": "The four: <b>distributed computing</b>, <b>big data</b>, <b>machine learning</b>, <b>data processing</b>. Spark unified batch, SQL, streaming and ML on one in-memory engine.",
    "tip": "This was the poll most people got wrong — they picked “memory cost” or “stream velocity”. Learn the exact four.",
    "ref": "Lecture · Spark (motivation)",
    "slide": [
      {
        "deck": "L8 Spark",
        "file": "L8_Spark_2026.pdf",
        "page": "p.3–5"
      }
    ]
  },
  {
    "id": "lq-pig-hive",
    "ex": 9,
    "topic": "Pig Latin vs HiveQL",
    "type": "mcq",
    "stem": "True or false: in Pig Latin the command <code>foreach … generate …</code> corresponds to <code>select … from …</code> in HiveQL.",
    "options": [
      {
        "k": "A",
        "t": "True",
        "ok": true
      },
      {
        "k": "B",
        "t": "False",
        "fb": "It is exactly the correspondence: foreach/generate iterates over records and projects fields, which is what a projection (select … from …) does."
      }
    ],
    "answer": "A",
    "why": "<code>FOREACH … GENERATE</code> iterates over the input relation and emits selected or computed fields — semantically the same as a <b>projection</b> in SQL, i.e. <code>SELECT … FROM …</code>.",
    "tip": "The broader mapping: Pig Latin is procedural data flow (LOAD → FOREACH/GENERATE → GROUP → STORE), HiveQL is declarative SQL. Same work, different style.",
    "ref": "Lecture · Pig / Hive",
    "slide": [
      {
        "deck": "L5 Hadoop",
        "file": "L5_Hadoop_2026.pdf",
        "page": "p.59"
      }
    ]
  },
  {
    "id": "lq-ts-components",
    "ex": 9,
    "topic": "Components of a time series",
    "type": "multi",
    "stem": "According to the lecture, which are the four main components of a time series?",
    "options": [
      {
        "k": "A",
        "t": "Randomness",
        "ok": true,
        "fb": "Correct: the irregular, unpredictable remainder left after the other components are removed."
      },
      {
        "k": "B",
        "t": "Cyclicity",
        "ok": true,
        "fb": "Correct: longer, non-fixed-period swings (business cycles), distinct from a fixed-period seasonal pattern."
      },
      {
        "k": "C",
        "t": "Seasonality",
        "ok": true,
        "fb": "Correct: a pattern repeating at a fixed period — 12 for monthly data, 7 for daily data."
      },
      {
        "k": "D",
        "t": "Liquidity",
        "fb": "Not a time-series component at all — that is a finance term. It is the planted distractor."
      },
      {
        "k": "E",
        "t": "Trend",
        "ok": true,
        "fb": "Correct: the long-term direction — upward, downward or flat — which is removed by differencing."
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "E"
    ],
    "why": "The four components are <b>trend</b>, <b>seasonality</b>, <b>cyclicity</b> and <b>randomness</b> (irregular). A common formulation writes the series as a combination of these four.",
    "tip": "Seasonality has a fixed, known period; cyclicity does not. Randomness is what should be left over when the model is good — exactly the white-noise residual from Exercise 6.",
    "ref": "Lecture · Time series components",
    "slide": [
      {
        "deck": "L7 Time series",
        "file": "L7_TimeSeries_2026.pdf",
        "page": "p.27"
      }
    ]
  },
  {
    "id": "lq-arima-two",
    "ex": 9,
    "topic": "Parts of ARIMA",
    "type": "mcq",
    "stem": "True or false: an ARIMA model has two components, an autoregressive one and a moving-average one.",
    "options": [
      {
        "k": "A",
        "t": "True",
        "fb": "This is the trap the poll was built around — 54% chose it. AR and MA are only two of the three; the I (integrated, the differencing order) is missing."
      },
      {
        "k": "B",
        "t": "False",
        "ok": true
      }
    ],
    "answer": "B",
    "why": "ARIMA has <b>three</b> parts: <b>AR</b> (autoregressive), <b>I</b> (integrated — the number of differences needed for stationarity) and <b>MA</b> (moving average). An ARMA model is the two-component one; adding the I is what makes it ARIMA.",
    "tip": "The name itself is the formula: AR-I-MA(p,d,q). If a statement mentions only AR and MA, it is describing ARMA, not ARIMA.",
    "ref": "Lecture · ARIMA",
    "slide": [
      {
        "deck": "L7 Time series",
        "file": "L7_TimeSeries_2026.pdf",
        "page": "p.30"
      }
    ]
  },
  {
    "id": "lq-differencing",
    "ex": 9,
    "topic": "Differencing",
    "type": "mcq",
    "stem": "True or false: differencing can stabilise the statistical properties of a time series so it becomes stationary for modelling, and the differencing step can be applied repeatedly where needed.",
    "options": [
      {
        "k": "A",
        "t": "True",
        "ok": true
      },
      {
        "k": "B",
        "t": "False",
        "fb": "Both statements hold. Differencing removes trend and seasonality to make the series stationary, and it can be applied more than once — the number of applications is exactly the d in ARIMA(p,d,q)."
      }
    ],
    "answer": "A",
    "why": "Differencing subtracts the previous value (or the value one season back), which removes a trend or a seasonal pattern and makes the mean stationary. Applying it repeatedly gives higher-order differencing, and the order used is the <b>d</b> in ARIMA.",
    "tip": "Do not over-difference: each extra difference inflates variance and can introduce artificial negative autocorrelation. Usually d = 0, 1 or 2.",
    "ref": "Lecture · Time series / differencing",
    "slide": [
      {
        "deck": "L7 Time series",
        "file": "L7_TimeSeries_2026.pdf",
        "page": "p.36"
      }
    ]
  },
  {
    "id": "lq-mr-philosophy",
    "ex": 9,
    "topic": "MapReduce philosophy",
    "type": "mcq",
    "stem": "True or false: the main philosophy of MapReduce is to scale <b>vertically</b> with computing throughput.",
    "options": [
      {
        "k": "A",
        "t": "True",
        "fb": "The wrong half of the poll. MapReduce scales <b>horizontally</b> — that is the entire point of shipping code to many commodity machines."
      },
      {
        "k": "B",
        "t": "False",
        "ok": true
      }
    ],
    "answer": "B",
    "why": "MapReduce scales <b>horizontally</b>: add more commodity nodes and the same code runs on more splits. Scaling vertically (buying a bigger machine) is the approach MapReduce was designed to escape, because it is expensive and hits a ceiling.",
    "tip": "This is the same vertical/horizontal distinction as the SQL-vs-NoSQL table — one idea, asked twice.",
    "ref": "Lecture · MapReduce",
    "slide": [
      {
        "deck": "L5 Hadoop",
        "file": "L5_Hadoop_2026.pdf",
        "page": "p.7"
      }
    ]
  },
  {
    "id": "lq-map-reduce-connect",
    "ex": 9,
    "topic": "Map to Reduce link",
    "type": "multi",
    "stem": "In the MapReduce framework, which data-transmission strategies does Apache Hadoop use to connect the Map and Reduce stages?",
    "options": [
      {
        "k": "A",
        "t": "Key-value data pairing",
        "ok": true,
        "fb": "Correct: Map emits (key, value) pairs, and the key is what determines routing to a reducer."
      },
      {
        "k": "B",
        "t": "Directed acyclic graph",
        "fb": "Not the mechanism here. DAGs describe the execution plan in engines such as Spark or Tez, not the Map-to-Reduce data path in Hadoop."
      },
      {
        "k": "C",
        "t": "Horizontal scaling",
        "fb": "Not a data-transmission strategy — it is a scaling property of the whole cluster."
      },
      {
        "k": "D",
        "t": "Shuffle and sort",
        "ok": true,
        "fb": "Correct: the shuffle partitions Map output by key and sorts each partition, so a reducer sees all values for a key together."
      },
      {
        "k": "E",
        "t": "In-memory transmission",
        "fb": "Not how Hadoop MapReduce does it — it writes intermediate output to local disk. In-memory passing is Spark's approach, which is exactly what makes Spark faster on iteration."
      }
    ],
    "answer": [
      "A",
      "D"
    ],
    "why": "Map emits <b>key-value pairs</b>; the framework then runs a <b>shuffle and sort</b> that moves all values sharing a key to the same reducer, in sorted order. Those two together are the bridge between the phases.",
    "tip": "The shuffle is the expensive part — every join and groupByKey pays for it. Holding “shuffle = network + disk” in mind explains most MapReduce performance questions.",
    "ref": "Lecture · MapReduce",
    "slide": [
      {
        "deck": "L5 Hadoop",
        "file": "L5_Hadoop_2026.pdf",
        "page": "p.21"
      }
    ]
  },
  {
    "id": "lq-pig-client",
    "ex": 9,
    "topic": "Pig compilation",
    "type": "mcq",
    "stem": "True or false: Apache Pig compiles a Pig Latin statement into MapReduce jobs on the client side.",
    "options": [
      {
        "k": "A",
        "t": "True",
        "ok": true
      },
      {
        "k": "B",
        "t": "False",
        "fb": "It does compile on the client: Pig parses and optimises the script and turns it into a series of MapReduce jobs before submitting them to the cluster."
      }
    ],
    "answer": "A",
    "why": "Pig's front end parses the Pig Latin script, applies logical and physical optimisations, and compiles it into one or more MapReduce jobs — all on the <b>client side</b>, before anything is submitted to YARN.",
    "tip": "So Pig is a translator, not an execution engine: the cluster only ever sees MapReduce jobs.",
    "ref": "Lecture · Pig",
    "slide": [
      {
        "deck": "L5 Hadoop",
        "file": "L5_Hadoop_2026.pdf",
        "page": "p.59"
      }
    ]
  },
  {
    "id": "lq-pig-dataflow",
    "ex": 9,
    "topic": "Pig Latin paradigm",
    "type": "mcq",
    "stem": "True or false: Pig Latin is a data-flow programming language.",
    "options": [
      {
        "k": "A",
        "t": "True",
        "ok": true
      },
      {
        "k": "B",
        "t": "False",
        "fb": "It is exactly a data-flow language: you write a pipeline of operations (LOAD → FILTER → FOREACH/GENERATE → GROUP → STORE) and data flows through them."
      }
    ],
    "answer": "A",
    "why": "Pig Latin describes a <b>data flow</b> — a directed pipeline of transformations over relations — rather than a sequence of imperative statements. That is why it is called a data-flow language and why HiveQL (declarative SQL) is its natural counterpart.",
    "tip": "Three paradigms worth naming in an answer: declarative (SQL/HiveQL), data-flow (Pig Latin), and low-level procedural (raw MapReduce).",
    "ref": "Lecture · Pig",
    "slide": [
      {
        "deck": "L5 Hadoop",
        "file": "L5_Hadoop_2026.pdf",
        "page": "p.36"
      }
    ]
  },
  {
    "id": "lq-zipf",
    "ex": 9,
    "topic": "Zipf's law",
    "type": "mcq",
    "stem": "True or false: in text analysis, Zipf's law states that the frequency of a word is <b>directly proportional</b> to its rank in the frequency table.",
    "options": [
      {
        "k": "A",
        "t": "True",
        "fb": "The word that makes this false is “directly”. Zipf's law is an <b>inverse</b> relationship: frequency ∝ 1 / rank, so the top-ranked word is about twice as frequent as the second, three times the third, and so on."
      },
      {
        "k": "B",
        "t": "False",
        "ok": true
      }
    ],
    "answer": "B",
    "why": "Zipf's law: <b>frequency ∝ 1 / rank</b> — frequency is <b>inversely</b> proportional to rank. The most frequent word occurs roughly twice as often as the second most frequent, three times as often as the third, and so on, giving the familiar long tail.",
    "tip": "Consequence for search engines: a handful of terms cover most occurrences. This is why stop words carry little information and why IDF down-weights them.",
    "ref": "Lecture · Text analysis",
    "slide": [
      {
        "deck": "L3 Text",
        "file": "L3_TextData_2026.pdf",
        "page": "p.52"
      }
    ]
  },
  {
    "id": "lq-flynn-dim",
    "ex": 9,
    "topic": "Flynn's dimensions",
    "type": "multi",
    "stem": "Which dimensions does Flynn's classical taxonomy use to classify parallel computers?",
    "options": [
      {
        "k": "A",
        "t": "Input modality",
        "fb": "Not a Flynn dimension. Four combinations of instruction and data streams are all the taxonomy uses."
      },
      {
        "k": "B",
        "t": "Instruction stream",
        "ok": true,
        "fb": "Correct: how many instruction streams execute — single or multiple."
      },
      {
        "k": "C",
        "t": "Data stream",
        "ok": true,
        "fb": "Correct: how many data streams are processed — single or multiple."
      },
      {
        "k": "D",
        "t": "Data modality",
        "fb": "Not a Flynn dimension. It is a plausible-sounding distractor built to look like “input modality”."
      }
    ],
    "answer": [
      "B",
      "C"
    ],
    "why": "Flynn crosses exactly two dimensions: <b>instruction stream</b> (single or multiple) and <b>data stream</b> (single or multiple), giving SISD, SIMD, MISD and MIMD. Nothing else enters the taxonomy.",
    "tip": "Because it is only a 2×2, you can always reconstruct all four classes even if you forget one — which is why the exam likes it.",
    "ref": "Lecture · Flynn's taxonomy",
    "slide": [
      {
        "deck": "L4 Parallel theory",
        "file": "L4_ParallelComputingTheory_2026.pdf",
        "page": "p.21"
      }
    ]
  },
  {
    "id": "lq-dist-comm",
    "ex": 9,
    "topic": "Distributed memory interconnect",
    "type": "mcq",
    "stem": "In parallel computing, which communication medium connects a distributed-memory architecture?",
    "options": [
      {
        "k": "A",
        "t": "Interconnection network",
        "ok": true
      },
      {
        "k": "B",
        "t": "High-speed data bus",
        "fb": "A bus is the shared-medium inside one machine — typical of shared memory and SMP systems. A distributed-memory system spans many nodes, so it needs a network."
      },
      {
        "k": "C",
        "t": "Universal Serial Bus",
        "fb": "USB is a peripheral interface for attaching devices, not an inter-processor communication fabric."
      },
      {
        "k": "D",
        "t": "Analogue cable",
        "fb": "A single analogue cable carries no message routing; distributed memory needs a switched digital network."
      }
    ],
    "answer": "A",
    "why": "Nodes in a distributed-memory system are joined by an <b>interconnection network</b> — a switched fabric such as InfiniBand or a custom torus/mesh — over which messages travel. The network's topology and latency largely determine how well MPI applications scale.",
    "tip": "Contrast the two: shared memory communicates over a bus or crossbar inside the machine; distributed memory communicates over an interconnection network between machines.",
    "ref": "Lecture · Parallel architecture",
    "slide": [
      {
        "deck": "L4 Parallel theory",
        "file": "L4_ParallelComputingTheory_2026.pdf",
        "page": "p.41"
      }
    ]
  },
  {
    "id": "lq-porter",
    "ex": 9,
    "topic": "Porter's stemmer",
    "type": "mcq",
    "stem": "True or false: Porter's stemming algorithm can work without any dictionary.",
    "options": [
      {
        "k": "A",
        "t": "True",
        "ok": true
      },
      {
        "k": "B",
        "t": "False",
        "fb": "Stemming is purely rule-based: it strips suffixes by pattern (‑ing, ‑ed, ‑ation …) and needs no vocabulary. That is precisely what separates it from lemmatization."
      }
    ],
    "answer": "A",
    "why": "Porter's stemmer is a set of <b>suffix-stripping rules</b> applied by pattern, with no lexical resource. That is why it is fast and language-agnostic in principle — and also why its output may not be a real word (studies → studi).",
    "tip": "The exam-friendly contrast: <b>stemming</b> = rules only, no dictionary, output can be a non-word; <b>lemmatization</b> = dictionary plus POS, output is always a real lemma.",
    "ref": "Lecture · Text preprocessing",
    "slide": [
      {
        "deck": "L3 Text",
        "file": "L3_TextData_2026.pdf",
        "page": "p.24"
      }
    ]
  },
  {
    "id": "lq-cache",
    "ex": 9,
    "topic": "cache() semantics",
    "type": "mcq",
    "stem": "True or false: after <code>cache()</code> is called on an RDD, its data content is put into main memory.",
    "options": [
      {
        "k": "A",
        "t": "True",
        "fb": "This is the trap — 29% fell for it. cache() only marks the RDD for caching; nothing is materialised until an action forces a computation."
      },
      {
        "k": "B",
        "t": "False",
        "ok": true
      }
    ],
    "answer": "B",
    "why": "<code>cache()</code> is a <b>lazy</b> annotation, not an eager load. It marks the RDD so that the first time an action computes it, the partitions are retained in memory for reuse. Immediately after the call, memory holds nothing new.",
    "tip": "This one question pins together lazy evaluation, the transformation/action split, and why cache() is useful: the data lands in memory on the <i>first action</i>, and every later action reuses it.",
    "ref": "Lecture · Spark (caching)",
    "slide": [
      {
        "deck": "L8 Spark",
        "file": "L8_Spark_2026.pdf",
        "page": "p.41"
      },
      {
        "deck": "L8 Spark",
        "file": "L8_Spark_2026.pdf",
        "page": "p.13"
      }
    ]
  },
  {
    "id": "lq-dm-tm",
    "ex": 9,
    "topic": "Data mining vs text mining",
    "type": "mcq",
    "stem": "According to the lecture, what is the main difference between data mining and text mining?",
    "options": [
      {
        "k": "A",
        "t": "Data collection / scraping",
        "fb": "Collection happens before mining in both cases; it is not what separates the two."
      },
      {
        "k": "B",
        "t": "Machine learning",
        "fb": "Both use machine learning. It is a shared toolkit, not a differentiator."
      },
      {
        "k": "C",
        "t": "Feature engineering",
        "fb": "Both need features. Text mining does more of it (turning words into vectors), but that is a consequence of the data type, not the defining difference."
      },
      {
        "k": "D",
        "t": "Result visualisation",
        "fb": "Visualisation is a presentation step downstream of mining, common to both."
      },
      {
        "k": "E",
        "t": "Statistical test",
        "ok": true
      }
    ],
    "answer": "E",
    "why": "The lecture's answer is <b>statistical testing</b> — the emphasis on hypothesis testing and significance on top of the models. Text mining adds the representation problem (turning unstructured text into features) and then applies statistics and ML; the distinguishing methodological element the lecture points to is the statistical test.",
    "tip": "If this resurfaces, answer with the lecture's framing rather than a general textbook one — the poll is testing the slide, not the literature.",
    "ref": "Lecture · Text mining",
    "slide": [
      {
        "deck": "L3 Text",
        "file": "L3_TextData_2026.pdf",
        "page": "p.38"
      },
      {
        "deck": "L3 Text",
        "file": "L3_TextData_2026.pdf",
        "page": "p.40"
      }
    ]
  },
  {
    "id": "lq-design-considerations",
    "ex": 9,
    "topic": "Parallel design considerations",
    "type": "multi",
    "stem": "Which considerations were <b>not</b> mentioned in the lecture as part of parallel program design?",
    "options": [
      {
        "k": "A",
        "t": "Problem understanding",
        "fb": "It <i>was</i> mentioned — you must understand the problem before deciding what can be parallelised."
      },
      {
        "k": "B",
        "t": "Communication overhead",
        "fb": "It <i>was</i> mentioned — message cost is the central constraint in distributed-memory designs."
      },
      {
        "k": "C",
        "t": "Technology availability",
        "ok": true,
        "fb": "Correct — not mentioned. The lecture addresses design trade-offs, not procurement or tooling availability."
      },
      {
        "k": "D",
        "t": "Data dependencies",
        "fb": "It <i>was</i> mentioned — dependencies are what limit how much of the program can run in parallel."
      },
      {
        "k": "E",
        "t": "Artificial intelligence",
        "ok": true,
        "fb": "Correct — not mentioned. AI is an application area, not a parallel-design consideration."
      },
      {
        "k": "F",
        "t": "User acceptance",
        "ok": true,
        "fb": "Correct — not mentioned. That is a product concern; a parallel program's design is judged on performance and correctness."
      },
      {
        "k": "G",
        "t": "Load balancing",
        "fb": "It <i>was</i> mentioned — Exercise 4 asks for its purpose directly."
      },
      {
        "k": "H",
        "t": "Input/output (I/O)",
        "fb": "It <i>was</i> mentioned — I/O is one of the costs that limits speedup."
      }
    ],
    "answer": [
      "C",
      "E",
      "F"
    ],
    "why": "The lecture's design considerations are technical: understanding the problem, data dependencies, load balancing, communication overhead and I/O. <b>Technology availability</b>, <b>artificial intelligence</b> and <b>user acceptance</b> are organisational or product concerns and were not part of the list.",
    "tip": "Read the question carefully — it asks which were <b>not</b> mentioned. On a “which are NOT” item, the majority of options are correct-sounding statements about the topic; the answer is the odd ones out.",
    "ref": "Lecture · Parallel program design",
    "slide": [
      {
        "deck": "L4 Parallel theory",
        "file": "L4_ParallelComputingTheory_2026.pdf",
        "page": "p.65"
      },
      {
        "deck": "L4 Parallel theory",
        "file": "L4_ParallelComputingTheory_2026.pdf",
        "page": "p.70"
      },
      {
        "deck": "L4 Parallel theory",
        "file": "L4_ParallelComputingTheory_2026.pdf",
        "page": "p.72"
      }
    ]
  }
];
