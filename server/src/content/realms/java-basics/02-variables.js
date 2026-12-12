module.exports = {
  title: 'Backpack Basics: Variables & Data Types',
  summary: 'Store values in named boxes with the right type.',
  sections: [
    {
      type: 'text',
      body: 'Imagine your backpack. Each pocket has a label and holds one kind of thing: potions in one, gold coins in another. A **variable** works like a labelled pocket. It has a name, and it stores a value.'
    },
    {
      type: 'heading',
      body: 'Declaring a variable'
    },
    {
      type: 'text',
      body: 'To make a variable you write its **type**, its **name**, an equals sign and a value. Java is **statically typed**, which means every variable has a type and only holds that kind of value.'
    },
    {
      type: 'code',
      body: 'int level = 5;'
    },
    {
      type: 'list',
      items: [
        '`int` is the **type**: a whole number.',
        '`level` is the **name** you chose.',
        '`=` stores the value on the right into the variable on the left.',
        '`5` is the **value**.'
      ]
    },
    {
      type: 'heading',
      body: 'The basic data types'
    },
    {
      type: 'list',
      items: [
        '`int`: whole numbers like `5` or `-20`.',
        '`double`: decimal numbers like `9.99`.',
        '`boolean`: only `true` or `false`.',
        '`char`: a single character in single quotes, like `\'A\'`.',
        '`String`: text in double quotes, like `"Aria"`.'
      ]
    },
    {
      type: 'code',
      body: `int level = 5;
double price = 9.99;
boolean isReady = true;
char grade = 'A';
String name = "Aria";
System.out.println(name + " is level " + level);`,
      output: 'Aria is level 5'
    },
    {
      type: 'tip',
      body: '`String` starts with a capital S because it is a class, not a basic type. The first four types are lower-case and are called **primitive types**.'
    },
    {
      type: 'heading',
      body: 'Changing a value'
    },
    {
      type: 'text',
      body: 'You can give a variable a new value whenever you like. You only write the type the first time, when the variable is created.'
    },
    {
      type: 'code',
      body: `int hp = 100;
hp = 80;
System.out.println(hp);`,
      output: '80'
    },
    {
      type: 'warning',
      body: 'Writing `int hp = 80;` a second time for the same name is an error, because `hp` already exists. Also, `int level = "five";` will not compile: text cannot go into an `int` box.'
    },
    {
      type: 'heading',
      body: 'Naming rules'
    },
    {
      type: 'list',
      items: [
        'A name starts with a letter or `_`, and can then contain letters and digits.',
        'A name cannot be a Java keyword such as `class` or `int`.',
        'Use **camelCase**: the first word is lower-case and every next word starts with a capital, like `playerScore`.',
        'Pick clear names. `playerHp` tells a story, while `x` does not.'
      ]
    },
    {
      type: 'heading',
      body: 'Constants'
    },
    {
      type: 'text',
      body: 'Put `final` in front to make a **constant**: a value that can never change after it is set. By convention constants are written in CAPITAL_LETTERS.'
    },
    {
      type: 'code',
      body: 'final int MAX_HP = 100;'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        'A variable is a named box with a type.',
        'Declare it as `type name = value;`.',
        'Choose the type that fits the value: `int`, `double`, `boolean`, `char` or `String`.',
        'Use `final` for values that must never change.'
      ]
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
