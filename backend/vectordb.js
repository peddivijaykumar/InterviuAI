const questionsDB = [
  {
    question: "What is React?",
    options: ["Library", "Framework", "Language", "IDE"],
    answer: "Library",
    skill: "react",
  },
  {
    question: "What is useState?",
    options: ["Hook", "API", "Database", "Library"],
    answer: "Hook",
    skill: "react",
  },
  {
    question: "What is Node.js?",
    options: ["Frontend", "Backend runtime", "DB", "Tool"],
    answer: "Backend runtime",
    skill: "node",
  },
  {
    question: "What is MongoDB?",
    options: ["SQL DB", "NoSQL DB", "Language", "Tool"],
    answer: "NoSQL DB",
    skill: "mongodb",
  },
  {
    question: "What is SQL?",
    options: ["Language", "Framework", "Library", "Tool"],
    answer: "Language",
    skill: "sql",
  },

  // ===== JAVA =====
  {
    question: "What is JVM in Java?",
    options: ["Java Virtual Machine", "Java Variable Method", "Java Verified Machine", "None"],
    answer: "Java Virtual Machine",
    skill: "java",
  },
  {
    question: "Which keyword is used to inherit a class in Java?",
    options: ["this", "super", "extends", "implements"],
    answer: "extends",
    skill: "java",
  },
  {
    question: "What is the default value of int in Java?",
    options: ["0", "null", "undefined", "1"],
    answer: "0",
    skill: "java",
  },
  {
    question: "Which method is entry point of Java program?",
    options: ["start()", "main()", "run()", "init()"],
    answer: "main()",
    skill: "java",
  },

  // ===== MERN =====
  {
    question: "What is MERN stack?",
    options: ["MongoDB, Express, React, Node", "MySQL, Express, React, Node", "MongoDB, Angular, React, Node", "None"],
    answer: "MongoDB, Express, React, Node",
    skill: "mern",
  },
  {
    question: "Which part of MERN handles backend?",
    options: ["React", "MongoDB", "Node & Express", "CSS"],
    answer: "Node & Express",
    skill: "mern",
  },
  {
    question: "React is mainly used for?",
    options: ["Backend", "Frontend UI", "Database", "Testing"],
    answer: "Frontend UI",
    skill: "react",
  },
  {
    question: "What is Express.js?",
    options: ["Frontend library", "Backend framework", "Database", "Language"],
    answer: "Backend framework",
    skill: "express",
  },

  // ===== PYTHON =====
  {
    question: "What is Python known for?",
    options: ["Low readability", "Complex syntax", "Easy readability", "None"],
    answer: "Easy readability",
    skill: "python",
  },
  {
    question: "Which keyword is used to define function in Python?",
    options: ["function", "def", "fun", "define"],
    answer: "def",
    skill: "python",
  },
  {
    question: "Which data type is mutable in Python?",
    options: ["tuple", "string", "list", "int"],
    answer: "list",
    skill: "python",
  },
  {
    question: "What is indentation in Python?",
    options: ["Error", "Code structure", "Loop", "Function"],
    answer: "Code structure",
    skill: "python",
  },

  // ===== C =====
  {
    question: "Which symbol is used for pointers in C?",
    options: ["*", "&", "#", "%"],
    answer: "*",
    skill: "c",
  },
  {
    question: "What is sizeof() in C?",
    options: ["Operator", "Function", "Loop", "Variable"],
    answer: "Operator",
    skill: "c",
  },
  {
    question: "Which header file is used for printf?",
    options: ["stdlib.h", "stdio.h", "math.h", "string.h"],
    answer: "stdio.h",
    skill: "c",
  },

  // ===== DATA STRUCTURES =====
  {
    question: "What is a linked list?",
    options: ["Array", "Collection of nodes", "Stack", "Queue"],
    answer: "Collection of nodes",
    skill: "datastructures",
  },
  {
    question: "Which data structure uses FIFO?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    answer: "Queue",
    skill: "datastructures",
  },
  {
    question: "Which data structure uses LIFO?",
    options: ["Queue", "Stack", "Tree", "Graph"],
    answer: "Stack",
    skill: "datastructures",
  },
  {
    question: "What is time complexity of binary search?",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
    answer: "O(log n)",
    skill: "datastructures",
  },
  {
    question: "Which traversal is used in DFS?",
    options: ["Queue", "Stack", "Array", "Linked List"],
    answer: "Stack",
    skill: "datastructures",
  },
  {
    question: "What is a tree?",
    options: ["Linear structure", "Hierarchical structure", "Array", "Graph"],
    answer: "Hierarchical structure",
    skill: "datastructures",
  },
];

// 🔥 vector-like filtering
function getRelevantQuestions(skills) {
  let filtered = questionsDB.filter(q =>
    skills.some(skill =>
      q.skill.toLowerCase().includes(skill.toLowerCase())
    )
  );

  // 🔥 if less than 10, fill with random questions
  if (filtered.length < 20) {
    const extra = questionsDB.filter(q => !filtered.includes(q));
    filtered = [...filtered, ...extra];
  }

  return filtered;
}

module.exports = { getRelevantQuestions, questionsDB };