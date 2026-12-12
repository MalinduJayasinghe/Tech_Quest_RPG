module.exports = {
  title: 'Universal Pouches: Generics',
  summary: 'Write one class or method that safely works with many types.',
  xpBonus: 40,
  sections: [
    {
      type: 'text',
      body: 'A magic pouch can hold anything, but you need to know **what** is inside when you reach in. **Generics** let you write one class or method that works with many types while the compiler still checks that you use them correctly.'
    },
    {
      type: 'heading',
      body: 'A generic class'
    },
    {
      type: 'text',
      body: 'The letter in angle brackets, usually `T`, is a **type parameter**: a placeholder for a real type that is chosen later.'
    },
    {
      type: 'code',
      body: `public class Main {
    public static void main(String[] args) {
        Pouch<String> p = new Pouch<>();
        p.put("Ruby");
        System.out.println(p.take());
    }
}

class Pouch<T> {
    private T item;

    void put(T item) {
        this.item = item;
    }

    T take() {
        return item;
    }
}`,
      output: 'Ruby'
    },
    {
      type: 'list',
      items: [
        '`class Pouch<T>` says that Pouch works with some type `T`.',
        '`Pouch<String>` fills in `T` with `String`, so `put` accepts only Strings and `take` gives back a String.',
        'You never need to convert the result, because Java already knows its type.'
      ]
    },
    {
      type: 'heading',
      body: 'The compiler protects you'
    },
    {
      type: 'text',
      body: 'A `Pouch<String>` will refuse a number. The mistake is found while you write the code, not while the game is running. You have already used generics without knowing it: `ArrayList<String>` is a generic class.'
    },
    {
      type: 'heading',
      body: 'Generic methods'
    },
    {
      type: 'text',
      body: 'A method can have its own type parameter, written before the return type.'
    },
    {
      type: 'code',
      body: `public class Main {
    static <T> void show(T value) {
        System.out.println("Item: " + value);
    }

    public static void main(String[] args) {
        show("Sword");
        show(42);
    }
}`,
      output: `Item: Sword
Item: 42`
    },
    {
      type: 'text',
      body: 'One method handles a String and a number. The same code works for every type.'
    },
    {
      type: 'heading',
      body: 'Why use generics?'
    },
    {
      type: 'list',
      items: [
        'Type mistakes are caught when you compile.',
        'You write the code once and reuse it for many types.',
        'No manual conversions are needed when reading values back.'
      ]
    },
    {
      type: 'warning',
      body: 'Generics work with objects only, so write `Pouch<Integer>`, never `Pouch<int>`.'
    },
    {
      type: 'tip',
      body: 'Short single letters are the convention: `T` for type, `E` for element, `K` and `V` for key and value.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        '`<T>` is a placeholder for a type.',
        '`Pouch<String>` chooses the type when you use the class.',
        'Generics make code reusable and type safe.'
      ]
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'What does `<T>` stand for in `class Pouch<T>`?',
      options: [
        'A placeholder for a type chosen later',
        'A tag name',
        'A template for text',
        'A table of values'
      ],
      answer: 0,
      explanation: '`T` is replaced by a real type, such as String, when the class is used.'
    },
    {
      id: 'c2',
      type: 'predict_output',
      prompt: 'What does this code print?',
      code: `public class Main {
    public static void main(String[] args) {
        Pouch<String> p = new Pouch<>();
        p.put("Ruby");
        System.out.println(p.take());
    }
}

class Pouch<T> {
    private T item;

    void put(T item) {
        this.item = item;
    }

    T take() {
        return item;
    }
}`,
      answers: ['Ruby'],
      explanation: 'The pouch stores the String and hands the same String back.'
    },
    {
      id: 'c3',
      type: 'fill_blank',
      prompt: 'Declare a list that only accepts Strings.',
      code: `ArrayList<___> names = new ArrayList<>();`,
      answers: ['String'],
      placeholder: 'type',
      explanation: 'The type in angle brackets tells the compiler what the list may hold.'
    },
    {
      id: 'c4',
      type: 'predict_output',
      prompt: 'What does this code print? Write each line of output on its own line.',
      code: `public class Main {
    static <T> void show(T value) {
        System.out.println("Item: " + value);
    }

    public static void main(String[] args) {
        show("Sword");
        show(42);
    }
}`,
      answers: ['Item: Sword\nItem: 42'],
      explanation: 'One generic method accepts a String and an Integer, so it prints both.'
    },
    {
      id: 'c5',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: the Pouch class is fine, but one line below it does not compile. Tap the buggy line.',
      lines: [
        'Pouch<String> p = new Pouch<>();',
        'p.put("Ruby");',
        'p.put(5);',
        'System.out.println(p.take());'
      ],
      bugLine: 2,
      hint: 'What type did this pouch promise to hold?',
      explanation: 'This pouch only accepts `String`, so putting the number 5 into it is a compile-time error.'
    },
    {
      id: 'c6',
      type: 'multiple_choice',
      prompt: 'What is the main benefit of generics?',
      options: [
        'Type mistakes are caught at compile time',
        'Programs run twice as fast',
        'Code becomes shorter in every case',
        'Objects use less memory'
      ],
      answer: 0,
      explanation: 'The compiler checks the type for you, so a wrong type never reaches the running program.'
    }
  ]
}
