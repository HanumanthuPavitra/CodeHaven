
import { TheoryTopic, PracticeQuestion } from '../types';

export const cTopics: TheoryTopic[] = [
  {
    id: 'c-intro',
    title: 'Introduction to C Programming',
    introduction: 'C is a general-purpose programming language developed in 1972. It is highly efficient and close to hardware.',
    keyConcepts: [
      'Procedural programming',
      'Middle-level language',
      'Foundation for OS development',
      'Statically typed'
    ],
    syntax: '#include <stdio.h>\n\nint main() {\n    return 0;\n}',
    exampleCode: '#include <stdio.h>\n\nint main() {\n    printf("Hello C!");\n    return 0;\n}',
    codeExplanation: [
      '#include <stdio.h> is a preprocessor command.',
      'main() is the function where program execution starts.',
      'printf() prints output.'
    ],
    practiceId: 'c-parsons-1'
  },
  {
    id: 'c-structure',
    title: 'Structure of a C Program',
    introduction: 'A C program follows a specific structure comprising preprocessor directives, functions, and statements.',
    keyConcepts: [
      'Header files',
      'Global declarations',
      'Main function',
      'Return statement'
    ],
    syntax: '#include <...>\n\nint main() {\n    // statements\n    return 0;\n}',
    exampleCode: '#include <stdio.h>\n\nint main() {\n    // This is the body\n    return 0;\n}',
    codeExplanation: [
      'Header files provide library functions.',
      'Every statement must end with a semicolon (;).'
    ],
    practiceId: 'c-parsons-6'
  },
  {
    id: 'c-install',
    title: 'Installing C Compiler',
    introduction: 'To compile C code, you need a compiler like GCC (MinGW for Windows) or Clang.',
    keyConcepts: [
      'GCC installation',
      'Using an IDE (VS Code, CodeBlocks)',
      'Compiling via terminal'
    ],
    syntax: 'gcc filename.c -o outputname',
    exampleCode: '# No code required for installation\n# Verify version:\n# gcc --version',
    codeExplanation: [
      'gcc is the GNU C Compiler command.',
      '-o specifies the name of the output executable.'
    ]
  },
  {
    id: 'c-syntax',
    title: 'Basic Syntax in C',
    introduction: 'C syntax includes tokens like keywords, identifiers, constants, and operators.',
    keyConcepts: [
      'Case sensitivity',
      'Semicolons as terminators',
      'Comments (// or /* */)',
      'Reserved keywords'
    ],
    syntax: 'int number = 5;',
    exampleCode: '#include <stdio.h>\n\nint main() {\n    /* Multiline comment */\n    // Single line\n    return 0;\n}',
    codeExplanation: [
      'Semicolons tell the compiler where a command ends.',
      'C is a case-sensitive language.'
    ],
    practiceId: 'c-code-1'
  },
  {
    id: 'c-variables',
    title: 'Variables and Data Types in C',
    introduction: 'Variables are names given to memory locations. Data types define what kind of data can be stored.',
    keyConcepts: [
      'int, float, double, char',
      'Variable declaration vs definition',
      'Memory size of types'
    ],
    syntax: 'type variable_name = value;',
    exampleCode: 'int age = 20;\nfloat price = 10.5;\nchar grade = \'A\';',
    codeExplanation: [
      'char stores a single character using single quotes.',
      'float is for decimal numbers.'
    ],
    practiceId: 'c-parsons-2'
  },
  {
    id: 'c-io',
    title: 'Input and Output in C',
    introduction: 'Standard I/O functions are defined in stdio.h. printf() for output and scanf() for input.',
    keyConcepts: [
      'Format specifiers (%d, %f, %c, %s)',
      'Address-of operator (&)',
      'Buffer issues'
    ],
    syntax: 'scanf("%d", &variable);',
    exampleCode: '#include <stdio.h>\n\nint main() {\n    int age;\n    printf("Enter age: ");\n    scanf("%d", &age);\n    printf("Age is %d", age);\n    return 0;\n}',
    codeExplanation: [
      '%d is the format specifier for integers.',
      '&age provides the memory address for scanf.'
    ],
    practiceId: 'c-code-2'
  },
  {
    id: 'c-operators',
    title: 'Operators in C',
    introduction: 'Operators are symbols that trigger specific mathematical or logical manipulations.',
    keyConcepts: [
      'Arithmetic (+, -, *, /, %)',
      'Relational (==, !=, <, >)',
      'Logical (&&, ||, !)',
      'Increment/Decrement (++, --)'
    ],
    syntax: 'int sum = a + b;',
    exampleCode: 'int x = 10;\nx++; // Increments x to 11\nint mod = 10 % 3; // mod is 1',
    codeExplanation: [
      '% (modulus) gives the remainder of division.',
      '++ adds 1 to the variable.'
    ],
    practiceId: 'c-logic-2'
  },
  {
    id: 'c-conditionals',
    title: 'Conditional Statements in C',
    introduction: 'Decision-making structures require that the programmer specify one or more conditions to be evaluated.',
    keyConcepts: [
      'if...else',
      'Switch statement',
      'Ternary operator'
    ],
    syntax: 'if (condition) {\n    # code\n} else {\n    # code\n}',
    exampleCode: 'int age = 18;\nif (age >= 18) {\n    printf("Adult");\n} else {\n    printf("Minor");\n}',
    codeExplanation: [
      'The code block inside if executes only if the condition is true.',
      'else provides an alternative path.'
    ],
    practiceId: 'c-parsons-7'
  },
  {
    id: 'c-forloop',
    title: 'For Loop in C',
    introduction: 'A for loop is a repetition control structure that allows you to efficiently write a loop that executes a specific number of times.',
    keyConcepts: [
      'Initialization',
      'Condition check',
      'Increment/Decrement'
    ],
    syntax: 'for (init; cond; inc) {\n    # code\n}',
    exampleCode: 'for (int i = 0; i < 5; i++) {\n    printf("%d ", i);\n}',
    codeExplanation: [
      'i starts at 0.',
      'The loop runs as long as i < 5.',
      'i++ increments after each iteration.'
    ],
    practiceId: 'c-parsons-3'
  },
  {
    id: 'c-whileloop',
    title: 'While Loop in C',
    introduction: 'A while loop statement repeatedly executes a target statement as long as a given condition is true.',
    keyConcepts: [
      'Entry controlled loop',
      'Loop variable update',
      'Boolean condition'
    ],
    syntax: 'while (condition) {\n    # code\n}',
    exampleCode: 'int i = 0;\nwhile (i < 5) {\n    printf("%d ", i);\n    i++;\n}',
    codeExplanation: [
      'The condition is checked before entering the loop.',
      'If the condition is initially false, the loop never runs.'
    ]
  },
  {
    id: 'c-dowhile',
    title: 'Do While Loop in C',
    introduction: 'A do...while loop is similar to a while loop, except that a do...while loop is guaranteed to execute at least one time.',
    keyConcepts: [
      'Exit controlled loop',
      'Executes at least once',
      'Semicolon after while'
    ],
    syntax: 'do {\n    # code\n} while (condition);',
    exampleCode: 'int i = 10;\ndo {\n    printf("Runs once");\n} while (i < 5);',
    codeExplanation: [
      'The body runs first, then the condition is checked.',
      'Useful for menus or user input validation.'
    ],
    practiceId: 'c-parsons-7'
  },
  {
    id: 'c-break',
    title: 'Break and Continue in C',
    introduction: 'The break statement terminates the loop. The continue statement skips the current iteration.',
    keyConcepts: [
      'Jumping out of loops',
      'Skipping code',
      'Used in switch cases'
    ],
    syntax: 'break; // exit\ncontinue; // next',
    exampleCode: 'for (int i = 0; i < 10; i++) {\n    if (i == 5) break;\n    printf("%d ", i);\n}',
    codeExplanation: [
      'When i reaches 5, the loop terminates.',
      'Output will be 0 1 2 3 4.'
    ]
  },
  {
    id: 'c-functions',
    title: 'Functions in C',
    introduction: 'A function is a group of statements that together perform a task.',
    keyConcepts: [
      'Function prototype',
      'Parameters',
      'Return types',
      'Recursion'
    ],
    syntax: 'return_type name(params) {\n    # code\n}',
    exampleCode: 'int add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    int sum = add(5, 3);\n    return 0;\n}',
    codeExplanation: [
      'int is the return type of add.',
      'a and b are formal parameters.'
    ],
    practiceId: 'c-code-7'
  },
  {
    id: 'c-arrays',
    title: 'Arrays in C',
    introduction: 'An array is used to store a collection of data, but it is often more useful to think of an array as a collection of variables of the same type.',
    keyConcepts: [
      'Fixed size',
      'Zero-based indexing',
      'Contiguous memory'
    ],
    syntax: 'type name[size];',
    exampleCode: 'int numbers[5] = {1, 2, 3, 4, 5};\nprintf("%d", numbers[0]);',
    codeExplanation: [
      'The size must be defined at compile time (or using dynamic allocation).',
      'Accessing beyond the size leads to undefined behavior.'
    ],
    practiceId: 'c-code-4'
  },
  {
    id: 'c-strings',
    title: 'Strings in C',
    introduction: 'Strings are actually one-dimensional arrays of characters terminated by a null character \'\\0\'.',
    keyConcepts: [
      'Null terminator',
      'string.h library',
      'strcpy, strlen, strcmp'
    ],
    syntax: 'char str[] = "Hello";',
    exampleCode: '#include <string.h>\nchar name[20] = "Alice";\nint len = strlen(name);',
    codeExplanation: [
      '\\0 marks the end of a string.',
      'strlen() counts characters excluding the null terminator.'
    ],
    practiceId: 'c-parsons-8'
  },
  {
    id: 'c-pointers',
    title: 'Pointers in C',
    introduction: 'Pointers are variables that store the memory address of another variable.',
    keyConcepts: [
      'Address operator (&)',
      'Dereference operator (*)',
      'Pointer arithmetic',
      'Null pointers'
    ],
    syntax: 'type *ptr = &variable;',
    exampleCode: 'int x = 10;\nint *p = &x;\nprintf("Value: %d", *p); // prints 10',
    codeExplanation: [
      '*p accesses the value stored at the address in p.',
      'Pointers are powerful for memory management.'
    ],
    practiceId: 'c-logic-1'
  },
  {
    id: 'c-structures',
    title: 'Structures in C',
    introduction: 'A structure is a user-defined data type that allows combining data items of different kinds.',
    keyConcepts: [
      'struct keyword',
      'Member access (.)',
      'Array of structures'
    ],
    syntax: 'struct Name {\n    int member;\n};',
    exampleCode: 'struct Student {\n    int id;\n    char name[20];\n};\nstruct Student s1 = {1, "Bob"};',
    codeExplanation: [
      'Structures help group related data.',
      'Use the dot operator to access members.'
    ],
    practiceId: 'c-parsons-5'
  },
  {
    id: 'c-files',
    title: 'File Handling in C',
    introduction: 'File handling in C allows programs to read from and write to external files.',
    keyConcepts: [
      'FILE pointer',
      'fopen, fclose',
      'fprintf, fscanf, fgets'
    ],
    syntax: 'FILE *fp = fopen("file.txt", "w");',
    exampleCode: 'FILE *fp = fopen("out.txt", "w");\nfprintf(fp, "Hello File");\nfclose(fp);',
    codeExplanation: [
      'Always close a file after finishing operations.',
      'Modes include "r" (read), "w" (write), "a" (append).'
    ],
    practiceId: 'c-code-8'
  },
  {
    id: 'c-dynamic',
    title: 'Dynamic Memory Allocation in C',
    introduction: 'Dynamic memory allocation allows programs to request memory at runtime.',
    keyConcepts: [
      'malloc(), calloc()',
      'realloc()',
      'free()',
      'stdlib.h library'
    ],
    syntax: 'int *ptr = malloc(size);',
    exampleCode: '#include <stdlib.h>\nint *arr = (int*)malloc(5 * sizeof(int));\nfree(arr);',
    codeExplanation: [
      'malloc allocates raw bytes.',
      'free() is essential to prevent memory leaks.'
    ],
    practiceId: 'c-logic-6'
  },
  {
    id: 'c-project',
    title: 'Simple C Project Example',
    introduction: 'Let\'s design a simple Calculator program.',
    keyConcepts: [
      'Switch case for operations',
      'Functions for math',
      'Looping for multiple calculations'
    ],
    syntax: '# Project structure',
    exampleCode: '#include <stdio.h>\nint main() {\n    char op;\n    int a, b;\n    scanf("%c %d %d", &op, &a, &b);\n    switch(op) {\n        case \'+\': printf("%d", a+b); break;\n    }\n    return 0;\n}',
    codeExplanation: [
      'Uses switch to decide which operation to perform.',
      'This basic project combines I/O, operators, and control flow.'
    ]
  }
];

export const cPractice: PracticeQuestion[] = [
  // LOGIC (10 Questions)
  { id: 'c-logic-1', title: 'Address Swap', description: 'Explain the logic of swapping two variables using pointers.', type: 'logic', difficulty: 'moderate' },
  { id: 'c-logic-2', title: 'Remainder Logic', description: 'How does the modulo operator (%) work with negative numbers in C?', type: 'logic', difficulty: 'moderate' },
  { id: 'c-logic-3', title: 'Switch Range', description: 'Can you use a range in a C switch statement? Explain why or why not.', type: 'logic', difficulty: 'easy' },
  { id: 'c-logic-4', title: 'Array Bounds', description: 'What happens logically if you access index 10 in a size 5 array?', type: 'logic', difficulty: 'easy' },
  { id: 'c-logic-5', title: 'Pointer Null', description: 'Describe the risk of dereferencing a NULL pointer.', type: 'logic', difficulty: 'moderate' },
  { id: 'c-logic-6', title: 'Malloc Flow', description: 'Outline the steps to safely allocate and free memory for an integer array.', type: 'logic', difficulty: 'moderate' },
  { id: 'c-logic-7', title: 'Static Local', description: 'Explain the persistence of a static variable inside a function.', type: 'logic', difficulty: 'hard' },
  { id: 'c-logic-8', title: 'Struct Padding', description: 'Why does a struct size often exceed the sum of its member sizes?', type: 'logic', difficulty: 'hard' },
  { id: 'c-logic-9', title: 'File Close', description: 'Logical consequences of forgetting to fclose() a file.', type: 'logic', difficulty: 'moderate' },
  { id: 'c-logic-10', title: 'Recursion Depth', description: 'What causes a Stack Overflow in recursive C functions?', type: 'logic', difficulty: 'moderate' },

  // PARSONS (10 Questions)
  { id: 'c-parsons-1', title: 'Hello Syntax', description: 'Arrange for basic Hello C output.', type: 'parsons', difficulty: 'easy', shuffledBlocks: ['#include <stdio.h>', 'int main() {', '  printf("Hi");', '  return 0;', '}'], solution: '#include <stdio.h>int main(){printf("Hi");return 0;}', parsonsType: 'drag-drop' },
  { id: 'c-parsons-2', title: 'Scanf Int', description: 'Fill blank to read integer.', type: 'parsons', difficulty: 'easy', initialCode: 'scanf("__", &x);', options: ['%d', '%f', '%c'], solution: '%d', parsonsType: 'fill-blank' },
  { id: 'c-parsons-3', title: 'For Loop C', description: 'Arrange blocks for a 0-9 loop.', type: 'parsons', difficulty: 'easy', shuffledBlocks: ['for(int i=0; i<10; i++) {', '  printf("%d", i);', '}'], solution: 'for(int i=0; i<10; i++){printf("%d", i);}', parsonsType: 'drag-drop' },
  { id: 'c-parsons-4', title: 'Pointer Set', description: 'Fill blank to point p to address of x.', type: 'parsons', difficulty: 'moderate', initialCode: 'int *p = __x;', options: ['&', '*', '#'], solution: '&', parsonsType: 'fill-blank' },
  { id: 'c-parsons-5', title: 'Struct Def', description: 'Arrange struct definition blocks.', type: 'parsons', difficulty: 'moderate', shuffledBlocks: ['struct Book {', '  int id;', '  char title[20];', '};'], solution: 'struct Book {int id;char title[20];};', parsonsType: 'drag-drop' },
  { id: 'c-parsons-6', title: 'Return Type', description: 'Fill blank for main return type.', type: 'parsons', difficulty: 'easy', initialCode: '___ main() { }', options: ['int', 'void', 'float'], solution: 'int', parsonsType: 'fill-blank' },
  { id: 'c-parsons-7', title: 'Do-While C', description: 'Arrange do-while blocks.', type: 'parsons', difficulty: 'moderate', shuffledBlocks: ['do {', '  x++;', '} while (x < 10);'], solution: 'do {x++;} while (x < 10);', parsonsType: 'drag-drop' },
  { id: 'c-parsons-8', title: 'String Header', description: 'Fill blank for string functions.', type: 'parsons', difficulty: 'easy', initialCode: '#include <____.h>', options: ['string', 'stdio', 'stdlib'], solution: 'string', parsonsType: 'fill-blank' },
  { id: 'c-parsons-9', title: 'Malloc Call', description: 'Arrange malloc usage blocks.', type: 'parsons', difficulty: 'hard', shuffledBlocks: ['int *ptr;', 'ptr = malloc(sizeof(int));', 'if(ptr == NULL) exit(1);'], solution: 'int *ptr;ptr = malloc(sizeof(int));if(ptr == NULL) exit(1);', parsonsType: 'drag-drop' },
  { id: 'c-parsons-10', title: 'File Open', description: 'Fill blank to open file for writing.', type: 'parsons', difficulty: 'moderate', initialCode: 'fopen("t.txt", "__")', options: ['"w"', '"r"', '"a"'], solution: '"w"', parsonsType: 'fill-blank' },

  // CODE (10 Questions)
  { id: 'c-code-1', title: 'Basic Print C', description: 'Write C code to print "Hello World".', type: 'code', difficulty: 'easy', initialCode: '#include <stdio.h>\nint main() {', solution: '#include <stdio.h>\nint main() {\n  printf("Hello World");\n  return 0;\n}' },
  { id: 'c-code-2', title: 'Sum Integers', description: 'Read two integers and print sum.', type: 'code', difficulty: 'moderate', initialCode: '#include <stdio.h>\nint main() {\n  int a, b;', solution: '#include <stdio.h>\nint main() {\n  int a, b;\n  scanf("%d %d", &a, &b);\n  printf("%d", a+b);\n  return 0;\n}' },
  { id: 'c-code-3', title: 'Max Macro', description: 'Define macro MAX(a,b).', type: 'code', difficulty: 'hard', initialCode: '#include <stdio.h>', solution: '#define MAX(a,b) (a>b?a:b)\nint main(){ printf("%d", MAX(5,10)); return 0; }' },
  { id: 'c-code-4', title: 'Array Sum', description: 'Sum elements of array {1,2,3}.', type: 'code', difficulty: 'moderate', initialCode: 'int main() {\n  int arr[]={1,2,3}, s=0;', solution: 'int main() {\n  int arr[]={1,2,3}, s=0;\n  for(int i=0;i<3;i++) s+=arr[i];\n  printf("%d", s);\n  return 0;\n}' },
  { id: 'c-code-5', title: 'Pointer Inc', description: 'Increment x using pointer p.', type: 'code', difficulty: 'moderate', initialCode: 'int x=10, *p=&x;', solution: 'int x=10, *p=&x;\n(*p)++;\nprintf("%d", x);' },
  { id: 'c-code-6', title: 'String Len', description: 'Calculate length of "C++" using strlen.', type: 'code', difficulty: 'easy', initialCode: '#include <string.h>\n#include <stdio.h>', solution: '#include <string.h>\n#include <stdio.h>\nint main(){ printf("%d", (int)strlen("C++")); return 0; }' },
  { id: 'c-code-7', title: 'Swap Func', description: 'Write swap(int *a, int *b) function.', type: 'code', difficulty: 'hard', initialCode: 'void swap(int *a, int *b) {', solution: 'void swap(int *a, int *b) {\n  int t = *a;\n  *a = *b;\n  *b = t;\n}' },
  { id: 'c-code-8', title: 'File Write C', description: 'Write "ok" to data.txt.', type: 'code', difficulty: 'hard', initialCode: '#include <stdio.h>', solution: '#include <stdio.h>\nint main(){\n  FILE *f = fopen("data.txt", "w");\n  fprintf(f, "ok");\n  fclose(f);\n  return 0;\n}' },
  { id: 'c-code-9', title: 'Recursive Sum', description: 'Sum 1 to N recursively.', type: 'code', difficulty: 'hard', initialCode: 'int sum(int n) {', solution: 'int sum(int n) {\n  if(n<=1) return n;\n  return n + sum(n-1);\n}' },
  { id: 'c-code-10', title: 'Dynamic Array', description: 'Malloc array of 5 ints.', type: 'code', difficulty: 'hard', initialCode: '#include <stdlib.h>', solution: '#include <stdlib.h>\nint main(){\n  int *a = malloc(5 * sizeof(int));\n  free(a);\n  return 0;\n}' }
];
