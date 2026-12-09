module.exports = {
  title: 'Backpack Basics: Variables & Data Types',
  summary: 'Store values in named boxes with the right type.',
  sections: [
    {
      type: 'text',
      body: 'A **variable** is a named box that stores a value. In Java you must declare its **type**, because Java is statically typed.'
    },
    {
      type: 'code',
      body: `int level = 5;
double price = 9.99;
boolean isReady = true;
char grade = 'A';
String name = "Aria";`
    },
    {
      type: 'text',
      body: '`int` holds whole numbers, `double` holds decimals, `boolean` holds `true` or `false`, `char` holds one character in single quotes, and `String` holds text in double quotes. `String` starts with a capital S because it is a class, not a primitive type.'
    },
    {
      type: 'text',
      body: 'Variable names start with a letter and follow camelCase by convention (`playerScore`). They cannot be a keyword such as `class` or `int`. You can change a variable\'s value later, but never its type.'
    },
    {
      type: 'tip',
      body: 'Add `final` to make a constant that can never change: `final int MAX_HP = 100;`'
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'Which type is best for storing how many coins a player has?',
      options: ['int', 'double', 'boolean', 'String'],
      answer: 0,
      explanation: 'Coins are whole numbers, so `int` is the right choice.'
    },
    {
      id: 'c2',
      type: 'multiple_choice',
      prompt: 'Which of these is a valid char value?',
      options: ['"A"', "'A'", 'A', "'AB'"],
      answer: 1,
      hint: 'char literals use single quotes and hold exactly one character.',
      explanation: 'Single quotes with one character make a `char`. Double quotes make a `String`.'
    },
    {
      id: 'c3',
      type: 'fill_blank',
      prompt: 'Declare a variable that stores a decimal number.',
      code: '___ speed = 2.5;',
      answers: ['double'],
      placeholder: 'type',
      explanation: 'Decimal literals such as `2.5` are `double` by default.'
    },
    {
      id: 'c4',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `int hp = 10;
hp = 25;
System.out.println(hp);`,
      answers: ['25'],
      explanation: 'The second line replaces the old value, so `hp` is 25 when it is printed.'
    },
    {
      id: 'c5',
      type: 'multiple_choice',
      prompt: 'Which line causes a compile error?',
      options: ['int a = 5;', 'String s = "five";', 'int b = "five";', 'double d = 5;'],
      answer: 2,
      hint: 'Look for text being stored in a number type.',
      explanation: 'You cannot store text in an `int`. `double d = 5;` is fine because the whole number 5 widens to 5.0.'
    }
  ]
}
