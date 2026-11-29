
import { TheoryTopic, PracticeQuestion } from '../types';

export const javaTopics: TheoryTopic[] = [
  {
    id: 'java-intro',
    title: 'Introduction to Java',
    introduction: 'Java is a robust, object-oriented, high-level programming language developed by Sun Microsystems.',
    keyConcepts: [
      'Platform Independent',
      'Object Oriented',
      'Secure and Robust',
      'Multithreaded'
    ],
    syntax: 'public class Main {\n    public static void main(String[] args) {\n    }\n}',
    exampleCode: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello Java");\n    }\n}',
    codeExplanation: [
      'Java code is compiled into bytecode.',
      'Bytecode runs on the JVM (Java Virtual Machine).'
    ],
    practiceId: 'java-parsons-1'
  },
  {
    id: 'java-install',
    title: 'Installing Java and Setting Up JDK',
    introduction: 'To develop Java applications, you need the Java Development Kit (JDK).',
    keyConcepts: [
      'Downloading JDK from Oracle/OpenJDK',
      'Setting JAVA_HOME',
      'Verifying with java -version'
    ],
    syntax: 'javac filename.java\njava filename',
    exampleCode: '# No code for installation\n# Verify version:\n# java -version',
    codeExplanation: [
      'javac is the compiler.',
      'java is the interpreter that runs bytecode.'
    ]
  },
  {
    id: 'java-structure',
    title: 'Structure of a Java Program',
    introduction: 'Java programs are organized into classes and methods.',
    keyConcepts: [
      'Class definition',
      'Main method signature',
      'Package declarations',
      'Import statements'
    ],
    syntax: 'public class MyClass {\n    public static void main(String[] args) {\n    }\n}',
    exampleCode: 'package com.example;\npublic class HelloWorld {\n    public static void main(String[] args) {\n    }\n}',
    codeExplanation: [
      'The filename must match the public class name.',
      'Code execution starts from the main method.'
    ],
    practiceId: 'java-parsons-1'
  },
  {
    id: 'java-syntax',
    title: 'Java Syntax Basics',
    introduction: 'Java syntax is derived from C and C++.',
    keyConcepts: [
      'Case sensitivity',
      'Semicolon terminators',
      'Curly braces for blocks',
      'Naming conventions (CamelCase)'
    ],
    syntax: 'int x = 10;',
    exampleCode: 'public class Main {\n    public static void main(String[] args) {\n        // Comment\n        int count = 1;\n    }\n}',
    codeExplanation: [
      'Java follows strict syntactical rules.',
      'Variables must be declared before use.'
    ],
    practiceId: 'java-code-1'
  },
  {
    id: 'java-variables',
    title: 'Variables in Java',
    introduction: 'Variables are containers for storing data values.',
    keyConcepts: [
      'Instance variables',
      'Static variables',
      'Local variables'
    ],
    syntax: 'data_type name = value;',
    exampleCode: 'int speed = 100;\nString name = "Java";',
    codeExplanation: [
      'Variables have a specific type that cannot change.',
      'Naming follows the camelCase rule.'
    ],
    practiceId: 'java-parsons-8'
  },
  {
    id: 'java-datatypes',
    title: 'Data Types in Java',
    introduction: 'Java is a strongly typed language, which means every variable must have a declared type.',
    keyConcepts: [
      'Primitive types (int, float, char, boolean)',
      'Non-primitive types (String, Array, Class)',
      'Type casting (widening, narrowing)'
    ],
    syntax: 'int i = 5;\ndouble d = 5.5;',
    exampleCode: 'int num = 10;\nlong bigNum = num; // Widening casting',
    codeExplanation: [
      'Widening is automatic.',
      'Narrowing (double to int) requires explicit casting.'
    ],
    practiceId: 'java-parsons-6'
  },
  {
    id: 'java-operators',
    title: 'Operators in Java',
    introduction: 'Java provides a rich set of operators to manipulate variables.',
    keyConcepts: [
      'Arithmetic (+, -, *, /)',
      'Comparison (==, !=, <, >)',
      'Logical (&&, ||, !)',
      'Bitwise'
    ],
    syntax: 'int sum = a + b;',
    exampleCode: 'int a = 10, b = 20;\nboolean res = (a < b) && (b > 0);',
    codeExplanation: [
      '&& is the short-circuit AND operator.',
      'Comparison operators return boolean values.'
    ],
    practiceId: 'java-logic-7'
  },
  {
    id: 'java-io',
    title: 'Input and Output in Java',
    introduction: 'Java uses streams to perform input and output operations.',
    keyConcepts: [
      'System.out.println()',
      'Scanner class for input',
      'Format output with printf()'
    ],
    syntax: 'Scanner sc = new Scanner(System.in);\nint x = sc.nextInt();',
    exampleCode: 'import java.util.Scanner;\npublic class Input {\n    public static void main(String[] args) {\n        Scanner s = new Scanner(System.in);\n        System.out.print("Name: ");\n        String n = s.nextLine();\n    }\n}',
    codeExplanation: [
      'Scanner needs an import from java.util.',
      'System.out.print doesn\'t add a new line.'
    ],
    practiceId: 'java-code-2'
  },
  {
    id: 'java-conditionals',
    title: 'Conditional Statements in Java',
    introduction: 'Conditional statements are used to perform different actions based on different conditions.',
    keyConcepts: [
      'if, else if, else',
      'Switch-case',
      'Nested conditionals'
    ],
    syntax: 'if (cond) {\n} else if (cond2) {\n} else {\n}',
    exampleCode: 'int x = 20;\nif (x == 20) {\n    System.out.println("True");\n}',
    codeExplanation: [
      'Switch is useful for multiple branches based on a single variable.',
      'Conditions must result in a boolean value.'
    ],
    practiceId: 'java-code-5'
  },
  {
    id: 'java-forloop',
    title: 'For Loop in Java',
    introduction: 'The for loop is used when you know exactly how many times you want to loop through a block of code.',
    keyConcepts: [
      'Standard for loop',
      'For-each loop (Enhanced for loop)',
      'Nested loops'
    ],
    syntax: 'for (int i=0; i<n; i++) {\n}',
    exampleCode: 'for (int i = 0; i < 5; i++) {\n    System.out.println(i);\n}\n\nint[] arr = {1, 2};\nfor (int n : arr) {\n    System.out.println(n);\n}',
    codeExplanation: [
      'The enhanced for loop is simpler for arrays.',
      'Loop variables are typically scoped to the loop.'
    ],
    practiceId: 'java-parsons-3'
  },
  {
    id: 'java-whileloop',
    title: 'While Loop in Java',
    introduction: 'The while loop loops through a block of code as long as a specified condition is true.',
    keyConcepts: [
      'while',
      'do-while',
      'Infinite loops'
    ],
    syntax: 'while (condition) {\n}',
    exampleCode: 'int i = 0;\nwhile (i < 5) {\n    System.out.println(i);\n    i++;\n}',
    codeExplanation: [
      'while checks condition first.',
      'do-while checks condition at the end.'
    ]
  },
  {
    id: 'java-break',
    title: 'Break and Continue in Java',
    introduction: 'The break statement is used to jump out of a loop. The continue statement breaks one iteration.',
    keyConcepts: [
      'Loop termination',
      'Skipping iterations',
      'Labeled break'
    ],
    syntax: 'break;\ncontinue;',
    exampleCode: 'for (int i = 0; i < 10; i++) {\n    if (i == 4) continue;\n    if (i == 8) break;\n    System.out.println(i);\n}',
    codeExplanation: [
      '4 will be skipped.',
      'The loop stops at 8.'
    ]
  },
  {
    id: 'java-methods',
    title: 'Methods in Java',
    introduction: 'A method is a block of code which only runs when it is called.',
    keyConcepts: [
      'Parameters',
      'Return types',
      'Static vs Instance methods',
      'Overloading'
    ],
    syntax: 'public returnType name(params) {\n}',
    exampleCode: 'static int sum(int a, int b) {\n    return a + b;\n}\n\npublic static void main(String[] args) {\n    System.out.println(sum(5, 5));\n}',
    codeExplanation: [
      'static methods belong to the class.',
      'void means the method returns nothing.'
    ],
    practiceId: 'java-code-6'
  },
  {
    id: 'java-arrays',
    title: 'Arrays in Java',
    introduction: 'Arrays are used to store multiple values in a single variable.',
    keyConcepts: [
      'Object type in Java',
      'Fixed length',
      'Multidimensional arrays'
    ],
    syntax: 'int[] arr = new int[5];',
    exampleCode: 'String[] cars = {"Volvo", "BMW"};\nSystem.out.println(cars.length);',
    codeExplanation: [
      'Arrays are zero-indexed.',
      'length is a property, not a method.'
    ]
  },
  {
    id: 'java-strings',
    title: 'Strings in Java',
    introduction: 'Strings are used for storing text. A String variable contains a collection of characters surrounded by double quotes.',
    keyConcepts: [
      'Immutable',
      'String pool',
      'Methods: length(), toUpperCase(), charAt()'
    ],
    syntax: 'String text = "Hello";',
    exampleCode: 'String s = "Java";\nSystem.out.println(s.charAt(0));',
    codeExplanation: [
      'Strings are objects in Java.',
      'Methods like concat() create new strings.'
    ]
  },
  {
    id: 'java-oop',
    title: 'Object Oriented Programming in Java',
    introduction: 'OOP is a paradigm that provides concepts such as Objects, Classes, Inheritance, etc.',
    keyConcepts: [
      'Inheritance',
      'Polymorphism',
      'Encapsulation',
      'Abstraction'
    ],
    syntax: 'class SubClass extends SuperClass {\n}',
    exampleCode: '// Conceptual OOP intro.',
    codeExplanation: [
      'Java strictly follows OOP principles.',
      'Encapsulation uses private variables and public getters/setters.'
    ],
    practiceId: 'java-logic-1'
  },
  {
    id: 'java-classes',
    title: 'Classes and Objects in Java',
    introduction: 'Java is an object-oriented programming language. Everything in Java is associated with classes and objects.',
    keyConcepts: [
      'Attributes and Methods',
      'Multiple objects',
      'new keyword'
    ],
    syntax: 'ClassName obj = new ClassName();',
    exampleCode: 'class Pen {\n    String color;\n}\n\nPen p = new Pen();\np.color = "Blue";',
    codeExplanation: [
      'A class defines the blueprint.',
      'Objects are instances of the class.'
    ],
    practiceId: 'java-parsons-8'
  },
  {
    id: 'java-constructors',
    title: 'Constructors in Java',
    introduction: 'A constructor in Java is a special method that is used to initialize objects.',
    keyConcepts: [
      'Same name as class',
      'No return type',
      'Default vs Parameterized'
    ],
    syntax: 'public ClassName() {\n}',
    exampleCode: 'class User {\n    String name;\n    User(String n) {\n        name = n;\n    }\n}\nUser u = new User("Alice");',
    codeExplanation: [
      'Called when new object is created.',
      'If no constructor is provided, Java provides a default one.'
    ],
    practiceId: 'java-parsons-10'
  },
  {
    id: 'java-exceptions',
    title: 'Exception Handling in Java',
    introduction: 'Java exceptions are caught in a try-catch block.',
    keyConcepts: [
      'Checked vs Unchecked',
      'try, catch, finally',
      'throw and throws'
    ],
    syntax: 'try {\n} catch (Exception e) {\n}',
    exampleCode: 'try {\n    int x = 10/0;\n} catch (ArithmeticException e) {\n    System.out.println("Error");\n}',
    codeExplanation: [
      'ArithmeticException is an unchecked exception.',
      'finally block always executes.'
    ],
    practiceId: 'java-parsons-5'
  },
  {
    id: 'java-files',
    title: 'File Handling in Java',
    introduction: 'File handling in Java is done through classes in java.io and java.nio.',
    keyConcepts: [
      'File class',
      'FileWriter and FileReader',
      'Scanner for reading'
    ],
    syntax: 'File f = new File("test.txt");',
    exampleCode: 'import java.io.*;\nFile f = new File("out.txt");\n// basic file logic here',
    codeExplanation: [
      'Need to handle IOException.',
      'Always close writers to ensure data is saved.'
    ]
  },
  {
    id: 'java-project',
    title: 'Simple Java Project Example',
    introduction: 'Let\'s build a simple Student Management class.',
    keyConcepts: [
      'ArrayList usage',
      'Class methods',
      'Object interactions'
    ],
    syntax: '# Project structure',
    exampleCode: 'import java.util.ArrayList;\nclass School {\n    ArrayList<String> students = new ArrayList<>();\n    void add(String s) { students.add(s); }\n}',
    codeExplanation: [
      'Uses ArrayList for dynamic storage.',
      'This project demonstrates basic class and list management.'
    ]
  }
];

export const javaPractice: PracticeQuestion[] = [
  // LOGIC (10 Questions)
  { id: 'java-logic-1', title: 'JVM Workflow', description: 'Explain the logical steps from .java source code to execution on the JVM.', type: 'logic', difficulty: 'moderate' },
  { id: 'java-logic-2', title: 'Static Context', description: 'Why can you not access a non-static variable from a static method?', type: 'logic', difficulty: 'moderate' },
  { id: 'java-logic-3', title: 'Pass by Value', description: 'Detail the logic of how Java handles object references as method arguments.', type: 'logic', difficulty: 'hard' },
  { id: 'java-logic-4', title: 'Constructor Flow', description: 'Describe the order of execution for constructors in an inheritance hierarchy.', type: 'logic', difficulty: 'moderate' },
  { id: 'java-logic-5', title: 'Interface vs Abstract', description: 'When would you logically choose an interface over an abstract class?', type: 'logic', difficulty: 'easy' },
  { id: 'java-logic-6', title: 'Checked Exception', description: 'Explain the logical necessity of Checked Exceptions.', type: 'logic', difficulty: 'moderate' },
  { id: 'java-logic-7', title: 'Final Keyword', description: 'Logical implications of applying "final" to a class.', type: 'logic', difficulty: 'easy' },
  { id: 'java-logic-8', title: 'Garbage Collection', description: 'How does Java logically decide when to reclaim memory?', type: 'logic', difficulty: 'moderate' },
  { id: 'java-logic-9', title: 'Sync Logic', description: 'Describe the logic behind the "synchronized" keyword in multithreading.', type: 'logic', difficulty: 'hard' },
  { id: 'java-logic-10', title: 'Stream API', description: 'Outline the functional logic of map-reduce operations in Java Streams.', type: 'logic', difficulty: 'hard' },

  // PARSONS (10 Questions)
  { id: 'java-parsons-1', title: 'Hello Main', description: 'Arrange for Hello Java output.', type: 'parsons', difficulty: 'easy', shuffledBlocks: ['public class Main {', '  public static void main(String[] args) {', '    System.out.println("Hi");', '  }', '}'], solution: 'public class Main {public static void main(String[] args) {System.out.println("Hi");}}', parsonsType: 'drag-drop' },
  { id: 'java-parsons-2', title: 'Scanner Init', description: 'Fill blank for Scanner input.', type: 'parsons', difficulty: 'easy', initialCode: 'Scanner sc = new Scanner(____.in);', options: ['System', 'File', 'Input'], solution: 'System', parsonsType: 'fill-blank' },
  { id: 'java-parsons-3', title: 'For Loop J', description: 'Arrange blocks for array traversal.', type: 'parsons', difficulty: 'easy', shuffledBlocks: ['for(int i=0; i<arr.length; i++) {', '  System.out.println(arr[i]);', '}'], solution: 'for(int i=0; i<arr.length; i++){System.out.println(arr[i]);}', parsonsType: 'drag-drop' },
  { id: 'java-parsons-4', title: 'Class Extends', description: 'Fill blank for inheritance.', type: 'parsons', difficulty: 'easy', initialCode: 'class Dog ____ Animal { }', options: ['extends', 'implements', 'uses'], solution: 'extends', parsonsType: 'fill-blank' },
  { id: 'java-parsons-5', title: 'Try Catch J', description: 'Arrange exception blocks.', type: 'parsons', difficulty: 'moderate', shuffledBlocks: ['try {', '  int x = 10/0;', '} catch(Exception e) {', '  System.out.println("Error");', '}'], solution: 'try {int x = 10/0;} catch(Exception e) {System.out.println("Error");}', parsonsType: 'drag-drop' },
  { id: 'java-parsons-6', title: 'Boolean Check', description: 'Fill blank for boolean type.', type: 'parsons', difficulty: 'easy', initialCode: '____ isValid = true;', options: ['boolean', 'bool', 'int'], solution: 'boolean', parsonsType: 'fill-blank' },
  { id: 'java-parsons-7', title: 'Method Def', description: 'Arrange method definition.', type: 'parsons', difficulty: 'moderate', shuffledBlocks: ['public int sum(int a, int b) {', '  return a + b;', '}'], solution: 'public int sum(int a, int b) {return a + b;}', parsonsType: 'drag-drop' },
  { id: 'java-parsons-8', title: 'New Object', description: 'Fill blank to create object.', type: 'parsons', difficulty: 'easy', initialCode: 'User u = ___ User();', options: ['new', 'create', 'make'], solution: 'new', parsonsType: 'fill-blank' },
  { id: 'java-parsons-9', title: 'Interface J', description: 'Arrange interface declaration.', type: 'parsons', difficulty: 'moderate', shuffledBlocks: ['interface Playable {', '  void play();', '}'], solution: 'interface Playable {void play();}', parsonsType: 'drag-drop' },
  { id: 'java-parsons-10', title: 'Constructor J', description: 'Fill blank for constructor call.', type: 'parsons', difficulty: 'moderate', initialCode: 'public Book() {\n  ___("Title");\n}', options: ['this', 'super', 'call'], solution: 'this', parsonsType: 'fill-blank' },

  // CODE (10 Questions)
  { id: 'java-code-1', title: 'Basic Print Java', description: 'Write Java code to print "Hello World".', type: 'code', difficulty: 'easy', initialCode: 'public class Main {\n  public static void main(String[] args) {', solution: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello World");\n  }\n}' },
  { id: 'java-code-2', title: 'Input Sum Java', description: 'Read two ints with Scanner and print sum.', type: 'code', difficulty: 'moderate', initialCode: 'import java.util.Scanner;\npublic class Main {\n  public static void main(String[] args) {', solution: 'import java.util.Scanner;\npublic class Main {\n  public static void main(String[] args) {\n    Scanner s = new Scanner(System.in);\n    int a = s.nextInt();\n    int b = s.nextInt();\n    System.out.println(a + b);\n  }\n}' },
  { id: 'java-code-3', title: 'Array Length J', description: 'Print length of int[] arr={1,2,3}.', type: 'code', difficulty: 'easy', initialCode: 'int[] arr = {1,2,3};', solution: 'int[] arr = {1,2,3};\nSystem.out.println(arr.length);' },
  { id: 'java-code-4', title: 'String Concat J', description: 'Concat "Hi" and "User".', type: 'code', difficulty: 'easy', initialCode: 'String a="Hi", b="User";', solution: 'String a="Hi", b="User";\nSystem.out.println(a + b);' },
  { id: 'java-code-5', title: 'If Else Java', description: 'Check if x is positive.', type: 'code', difficulty: 'easy', initialCode: 'int x = 10;', solution: 'int x = 10;\nif(x > 0) System.out.println("Pos"); else System.out.println("Neg");' },
  { id: 'java-code-6', title: 'Static Method', description: 'Write static int multiply(int a, int b).', type: 'code', difficulty: 'moderate', initialCode: 'public class Calc {', solution: 'public class Calc {\n  static int multiply(int a, int b) { return a * b; }\n}' },
  { id: 'java-code-7', title: 'ArrayList Add', description: 'Add "A" to ArrayList<String>.', type: 'code', difficulty: 'moderate', initialCode: 'import java.util.ArrayList;\nArrayList<String> list = new ArrayList<>();', solution: 'import java.util.ArrayList;\nArrayList<String> list = new ArrayList<>();\nlist.add("A");\nSystem.out.println(list.get(0));' },
  { id: 'java-code-8', title: 'Constructor Param', description: 'Define class Box with width param.', type: 'code', difficulty: 'moderate', initialCode: 'class Box {', solution: 'class Box {\n  int w;\n  Box(int w) { this.w = w; }\n}' },
  { id: 'java-code-9', title: 'Exception Throw', description: 'Throw new Exception("Bad").', type: 'code', difficulty: 'hard', initialCode: 'void check() throws Exception {', solution: 'void check() throws Exception {\n  throw new Exception("Bad");\n}' },
  { id: 'java-code-10', title: 'Interface Impl', description: 'Impl Moveable with move().', type: 'code', difficulty: 'hard', initialCode: 'interface Moveable { void move(); }\nclass Car', solution: 'interface Moveable { void move(); }\nclass Car implements Moveable {\n  public void move() { System.out.println("Vroom"); }\n}' }
];
