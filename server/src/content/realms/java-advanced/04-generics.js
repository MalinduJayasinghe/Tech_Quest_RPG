module.exports = {
  title: 'Universal Pouches: Generics',
  summary: 'Write one class or method that safely works with many types.',
  xpBonus: 40,
  sections: [
    {
      type: 'text',
      body: '**Generics** let you write code once and use it with different types while the compiler still checks them. The letter in angle brackets, usually `T`, is a placeholder for a type chosen later.'
    },
    {
      type: 'code',
      body: `class Pouch<T> {
    private T item;

    void put(T item) {
        this.item = item;
    }

    T take() {
        return item;
    }
}`
    },
    {
      type: 'code',
      body: `Pouch<String> a = new Pouch<>();
a.put("Ruby");
String s = a.take();   // no cast needed

Pouch<Integer> b = new Pouch<>();
b.put(5);`
    },
    {
      type: 'text',
      body: 'Mistakes are caught before the program runs: `a.put(5)` does not compile because `a` only accepts `String`. Methods can be generic too.'
    },
    {
      type: 'code',
      body: `static <T> void show(T value) {
    System.out.println("Item: " + value);
}`
    },
    {
      type: 'tip',
      body: 'Generics work with objects only, so write `Pouch<Integer>`, never `Pouch<int>`.'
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
