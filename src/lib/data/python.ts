
import { TheoryTopic, PracticeQuestion } from '../types';

export const pythonTopics: TheoryTopic[] = [
  {
    id: 'py-intro',
    title: 'Introduction to Python',
    introduction: 'Python is a high-level, interpreted programming language known for its readability and versatility.',
    keyConcepts: ['Easy-to-read syntax', 'Interpreted language', 'Dynamically typed', 'Large standard library'],
    syntax: 'print("Hello, World!")',
    exampleCode: 'print("Welcome to Python Programming!")',
    codeExplanation: ['The print() function outputs text to the console.', 'Strings can be enclosed in single or double quotes.'],
    practiceId: 'py-parsons-1'
  },
  {
    id: 'py-install',
    title: 'Installing Python and Running Programs',
    introduction: 'To start coding, you need to install Python from python.org and set up your environment.',
    keyConcepts: ['Download from python.org', 'Using the terminal/command prompt', 'Running .py files', 'Interactive mode (REPL)'],
    syntax: 'python filename.py',
    exampleCode: '# Verify version:\n# python --version',
    codeExplanation: ['You run Python scripts using the python command followed by the filename.', 'The .py extension identifies a Python source file.']
  },
  {
    id: 'py-syntax',
    title: 'Python Syntax and Indentation',
    introduction: 'Python uses whitespace (indentation) to define code blocks, unlike many other languages that use braces.',
    keyConcepts: ['Case sensitivity', 'Indentation is mandatory', 'Comments use #', 'No semicolons required'],
    syntax: 'if True:\n    print("Indented block")',
    exampleCode: 'if 5 > 2:\n    print("Five is greater than two!")',
    codeExplanation: ['The colon (:) starts a new block of code.', 'The indentation defines the scope of the block.'],
    practiceId: 'py-code-1'
  },
  {
    id: 'py-variables',
    title: 'Variables in Python',
    introduction: 'Variables are used to store data values. In Python, variables are created when you assign a value to them.',
    keyConcepts: ['No declaration required', 'Case-sensitive names', 'Dynamic re-assignment'],
    syntax: 'variable_name = value',
    exampleCode: 'x = 5\ny = "John"',
    codeExplanation: ['x stores an integer value.', 'Python automatically determines the type.'],
    practiceId: 'py-parsons-2'
  },
  {
    id: 'py-datatypes',
    title: 'Python Data Types',
    introduction: 'Python has several built-in data types categorized into numbers, sequences, mappings, etc.',
    keyConcepts: ['int, float, complex', 'str (string)', 'list, tuple, range', 'dict (dictionary)', 'bool (boolean)'],
    syntax: 'x = 10      # int\ny = 10.5    # float',
    exampleCode: 'a = 5\nb = 3.14\nc = True',
    codeExplanation: ['The type() function returns the data type.', 'Booleans are True or False.'],
    practiceId: 'py-code-8'
  },
  {
    id: 'py-io',
    title: 'Input and Output in Python',
    introduction: 'Use input() to take data from the user and print() to display data.',
    keyConcepts: ['input() returns a string', 'Type casting with int()', 'f-strings'],
    syntax: 'name = input("Enter name: ")',
    exampleCode: 'age = int(input("Enter age: "))\nprint(f"Age is {age}")',
    codeExplanation: ['input() waits for user input.', 'int() converts input to integer.'],
    practiceId: 'py-code-3'
  },
  {
    id: 'py-operators',
    title: 'Python Operators',
    introduction: 'Operators are used to perform operations on variables and values.',
    keyConcepts: ['Arithmetic (+, -, *, /)', 'Comparison (==, !=)', 'Logical (and, or)'],
    syntax: 'result = a + b',
    exampleCode: 'a = 10\nb = 3\nprint(a // b) # Floor division',
    codeExplanation: ['/ returns float.', '// returns integer part.'],
    practiceId: 'py-logic-2'
  },
  {
    id: 'py-conditionals',
    title: 'Conditional Statements in Python',
    introduction: 'Control the flow of your program using if, elif, and else.',
    keyConcepts: ['Decision making', 'Logical conditions', 'Nested if'],
    syntax: 'if cond:\n    # code',
    exampleCode: 'if x > 0:\n    print("Pos")\nelse:\n    print("Neg")',
    codeExplanation: ['elif is "else if".', 'else executes if no conditions met.'],
    practiceId: 'py-parsons-3'
  },
  {
    id: 'py-forloop',
    title: 'For Loop in Python',
    introduction: 'A for loop is used for iterating over a sequence (list, tuple, string) or range.',
    keyConcepts: ['Iteration', 'range() function', 'Iterating lists'],
    syntax: 'for item in sequence:\n    # code',
    exampleCode: 'for i in range(5):\n    print(i)',
    codeExplanation: ['range(5) generates 0-4.', 'Loop variable takes value of each item.'],
    practiceId: 'py-code-4'
  },
  {
    id: 'py-whileloop',
    title: 'While Loop in Python',
    introduction: 'A while loop executes a set of statements as long as a condition is true.',
    keyConcepts: ['Condition-based looping', 'Infinite loops', 'Updating loop variable'],
    syntax: 'while condition:\n    # code',
    exampleCode: 'i = 1\nwhile i <= 5:\n    i += 1',
    codeExplanation: ['Loop continues while condition is True.', 'Updating variable is crucial.'],
    practiceId: 'py-parsons-7'
  },
  {
    id: 'py-break',
    title: 'Break and Continue in Python',
    introduction: 'Use break to exit a loop and continue to skip the current iteration.',
    keyConcepts: ['Loop control', 'Premature exit', 'Skipping iterations'],
    syntax: 'break\ncontinue',
    exampleCode: 'for i in range(10):\n    if i == 3: continue\n    if i == 7: break',
    codeExplanation: ['break exits loop.', 'continue skips to next iteration.']
  },
  {
    id: 'py-functions',
    title: 'Functions in Python',
    introduction: 'A function is a block of code which only runs when it is called.',
    keyConcepts: ['Reusability', 'Parameters', 'Return values'],
    syntax: 'def my_function(param):\n    return param',
    exampleCode: 'def greet(name):\n    return f"Hello {name}"',
    codeExplanation: ['def defines a function.', 'return sends value back.'],
    practiceId: 'py-parsons-5'
  },
  {
    id: 'py-lists',
    title: 'Lists in Python',
    introduction: 'Lists are used to store multiple items in a single variable.',
    keyConcepts: ['Indexing', 'Mutable', 'append(), remove()'],
    syntax: 'my_list = [1, 2, 3]',
    exampleCode: 'fruits = ["apple", "banana"]\nfruits.append("orange")',
    codeExplanation: ['Lists use square brackets.', 'Index starts at 0.'],
    practiceId: 'py-parsons-6'
  },
  {
    id: 'py-tuples',
    title: 'Tuples in Python',
    introduction: 'Tuples are ordered and unchangeable (immutable).',
    keyConcepts: ['Immutable', 'Round brackets', 'Faster than lists'],
    syntax: 'my_tuple = (1, 2)',
    exampleCode: 'colors = ("red", "blue")',
    codeExplanation: ['Tuples cannot be modified.', 'Used for fixed data.']
  },
  {
    id: 'py-dicts',
    title: 'Dictionaries in Python',
    introduction: 'Dictionaries store data in key:value pairs.',
    keyConcepts: ['Key-value mapping', 'Unique keys', 'Mutable'],
    syntax: 'my_dict = {"key": "value"}',
    exampleCode: 'car = {"brand": "Ford", "year": 1964}',
    codeExplanation: ['Curly braces for dicts.', 'Access values via keys.']
  },
  {
    id: 'py-strings',
    title: 'Strings in Python',
    introduction: 'Strings are surrounded by single or double quotes.',
    keyConcepts: ['Slicing', 'Methods (upper, strip)', 'Concatenation'],
    syntax: 's = "Hello"',
    exampleCode: 'msg = " Hello "\nprint(msg.strip())',
    codeExplanation: ['Strings are arrays of characters.', 'Immutable sequence.'],
    practiceId: 'py-code-6'
  },
  {
    id: 'py-files',
    title: 'File Handling in Python',
    introduction: 'Functions for creating, reading, updating, and deleting files.',
    keyConcepts: ['open() function', 'r, w, a modes', 'with statement'],
    syntax: 'with open("file.txt", "r") as f:',
    exampleCode: 'with open("test.txt", "w") as f:\n    f.write("Hi")',
    codeExplanation: ['with handles closing files.', 'w overwrites file.'],
    practiceId: 'py-code-9'
  },
  {
    id: 'py-exceptions',
    title: 'Exception Handling in Python',
    introduction: 'Handling errors during program execution.',
    keyConcepts: ['try, except, finally', 'Specific errors', 'Custom errors'],
    syntax: 'try:\n    # code\nexcept Error:',
    exampleCode: 'try:\n    x = 1/0\nexcept ZeroDivisionError:\n    print("Error")',
    codeExplanation: ['try block might fail.', 'finally always runs.'],
    practiceId: 'py-parsons-10'
  },
  {
    id: 'py-oop-intro',
    title: 'Introduction to OOP in Python',
    introduction: 'Paradigm based on the concept of objects.',
    keyConcepts: ['Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction'],
    syntax: 'class MyClass:\n    pass',
    exampleCode: 'class Person:\n    pass',
    codeExplanation: ['Blueprints for objects.', 'Organizes complex code.']
  },
  {
    id: 'py-classes',
    title: 'Classes and Objects in Python',
    introduction: 'To create a class, use the keyword class.',
    keyConcepts: ['__init__ method', 'self parameter', 'Instance methods'],
    syntax: 'class Name:\n    def __init__(self):',
    exampleCode: 'class Dog:\n    def __init__(self, name):\n        self.name = name',
    codeExplanation: ['__init__ runs on creation.', 'self is the instance.'],
    practiceId: 'py-parsons-9'
  },
  {
    id: 'py-project',
    title: 'Simple Python Project Example',
    introduction: 'A basic Todo List application.',
    keyConcepts: ['Combining lists/loops', 'Functions', 'UI logic'],
    syntax: 'todos = []',
    exampleCode: 'todos = []\ndef add(t): todos.append(t)',
    codeExplanation: ['Uses list for storage.', 'Basic interactive logic.']
  }
];

export const pythonPractice: PracticeQuestion[] = [
  // LOGIC (10 Questions)
  { id: 'py-logic-1', title: 'Swap Values', description: 'Describe the logical steps to swap two variables a and b without a third variable.', type: 'logic', difficulty: 'easy' },
  { id: 'py-logic-2', title: 'Even or Odd', description: 'What is the logic to check if a number is even or odd using the modulo operator?', type: 'logic', difficulty: 'easy' },
  { id: 'py-logic-3', title: 'Leap Year', description: 'Detail the algorithm to determine if a year is a leap year.', type: 'logic', difficulty: 'moderate' },
  { id: 'py-logic-4', title: 'Factorial', description: 'Explain the iterative logic to find the factorial of a number N.', type: 'logic', difficulty: 'moderate' },
  { id: 'py-logic-5', title: 'Prime Check', description: 'Describe the steps to verify if a number is prime.', type: 'logic', difficulty: 'moderate' },
  { id: 'py-logic-6', title: 'Fibonacci Sequence', description: 'Outline the logic to generate the first N Fibonacci numbers.', type: 'logic', difficulty: 'moderate' },
  { id: 'py-logic-7', title: 'Reverse String', description: 'How would you logically reverse a string without built-in functions?', type: 'logic', difficulty: 'moderate' },
  { id: 'py-logic-8', title: 'Palindrome', description: 'Explain the logic to check if a word is a palindrome.', type: 'logic', difficulty: 'moderate' },
  { id: 'py-logic-9', title: 'Max of Three', description: 'What are the conditional steps to find the maximum of three numbers?', type: 'logic', difficulty: 'easy' },
  { id: 'py-logic-10', title: 'Sum of Digits', description: 'Detail the steps to sum all digits of a given integer.', type: 'logic', difficulty: 'moderate' },

  // PARSONS (10 Questions)
  { id: 'py-parsons-1', title: 'Simple Hello', description: 'Arrange the blocks to print Hello.', type: 'parsons', difficulty: 'easy', shuffledBlocks: ['print(', '"Hello"', ')'], solution: 'print("Hello")', parsonsType: 'drag-drop' },
  { id: 'py-parsons-2', title: 'Assign Ten', description: 'Fill the blank to assign 10 to x.', type: 'parsons', difficulty: 'easy', initialCode: 'x __ 10', options: ['=', '==', ':'], solution: '=', parsonsType: 'fill-blank' },
  { id: 'py-parsons-3', title: 'If Block', description: 'Arrange the blocks for a basic if statement.', type: 'parsons', difficulty: 'easy', shuffledBlocks: ['if x > 5:', '    print("High")', 'else:', '    print("Low")'], solution: 'if x > 5:\n    print("High")\nelse:\n    print("Low")', parsonsType: 'drag-drop' },
  { id: 'py-parsons-4', title: 'Range Loop', description: 'Fill blank for loop to run 5 times.', type: 'parsons', difficulty: 'easy', initialCode: 'for i in ___(5):', options: ['range', 'list', 'loop'], solution: 'range', parsonsType: 'fill-blank' },
  { id: 'py-parsons-5', title: 'Def Greet', description: 'Arrange function definition.', type: 'parsons', difficulty: 'moderate', shuffledBlocks: ['def greet(n):', '    return "Hi " + n', 'print(greet("AI"))'], solution: 'def greet(n):\n    return "Hi " + n\nprint(greet("AI"))', parsonsType: 'drag-drop' },
  { id: 'py-parsons-6', title: 'List Append', description: 'Fill blank to add item to list.', type: 'parsons', difficulty: 'easy', initialCode: 'items.____(5)', options: ['append', 'add', 'insert'], solution: 'append', parsonsType: 'fill-blank' },
  { id: 'py-parsons-7', title: 'While Loop', description: 'Arrange while loop blocks.', type: 'parsons', difficulty: 'moderate', shuffledBlocks: ['i = 0', 'while i < 5:', '    print(i)', '    i += 1'], solution: 'i = 0\nwhile i < 5:\n    print(i)\n    i += 1', parsonsType: 'drag-drop' },
  { id: 'py-parsons-8', title: 'Input Cast', description: 'Fill blank to cast input to integer.', type: 'parsons', difficulty: 'easy', initialCode: 'val = ___(input())', options: ['int', 'float', 'str'], solution: 'int', parsonsType: 'fill-blank' },
  { id: 'py-parsons-9', title: 'Class Init', description: 'Arrange class blocks.', type: 'parsons', difficulty: 'hard', shuffledBlocks: ['class Cat:', '    def __init__(self, n):', '        self.name = n'], solution: 'class Cat:\n    def __init__(self, n):\n        self.name = n', parsonsType: 'drag-drop' },
  { id: 'py-parsons-10', title: 'Exception Block', description: 'Fill blank for error handling.', type: 'parsons', difficulty: 'moderate', initialCode: 'try:\n  x = 1/0\n____ ZeroDivisionError:', options: ['except', 'error', 'catch'], solution: 'except', parsonsType: 'fill-blank' },

  // CODE (10 Questions)
  { id: 'py-code-1', title: 'Add Two', description: 'Write code to print the sum of 10 and 20.', type: 'code', difficulty: 'easy', initialCode: 'a = 10\nb = 20\n# print sum', solution: 'print(a + b)' },
  { id: 'py-code-2', title: 'Circle Area', description: 'Print area of radius 5 (pi=3.14).', type: 'code', difficulty: 'moderate', initialCode: 'r = 5\npi = 3.14\n# area', solution: 'print(pi * r * r)' },
  { id: 'py-code-3', title: 'Name Greet', description: 'Ask for name and print "Hello [name]".', type: 'code', difficulty: 'easy', initialCode: '# get input and print', solution: 'n = input()\nprint(f"Hello {n}")' },
  { id: 'py-code-4', title: 'List Loop', description: 'Print items in list [1, 2, 3] one by one.', type: 'code', difficulty: 'easy', initialCode: 'L = [1, 2, 3]', solution: 'for x in L:\n    print(x)' },
  { id: 'py-code-5', title: 'Function Sum', description: 'Define function add(x, y) that returns sum.', type: 'code', difficulty: 'moderate', initialCode: 'def add(x, y):', solution: 'def add(x, y):\n    return x + y' },
  { id: 'py-code-6', title: 'String Upper', description: 'Convert string "python" to uppercase.', type: 'code', difficulty: 'easy', initialCode: 's = "python"', solution: 'print(s.upper())' },
  { id: 'py-code-7', title: 'Count Vowels', description: 'Count vowels in string "code companion".', type: 'code', difficulty: 'hard', initialCode: 's = "code companion"', solution: 'c = 0\nfor x in s:\n    if x in "aeiou": c += 1\nprint(c)' },
  { id: 'py-code-8', title: 'Dict Access', description: 'Print value of "age" from {"name": "X", "age": 20}.', type: 'code', difficulty: 'easy', initialCode: 'D = {"name": "X", "age": 20}', solution: 'print(D["age"])' },
  { id: 'py-code-9', title: 'File Write', description: 'Write "done" to a file named "log.txt".', type: 'code', difficulty: 'hard', initialCode: '# write file', solution: 'with open("log.txt", "w") as f:\n    f.write("done")' },
  { id: 'py-code-10', title: 'Recursion', description: 'Write recursive factorial(n) function.', type: 'code', difficulty: 'hard', initialCode: 'def fact(n):', solution: 'def fact(n):\n    if n == 1: return 1\n    return n * fact(n-1)' }
];
