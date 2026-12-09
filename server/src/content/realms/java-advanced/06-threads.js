module.exports = {
  title: 'Parallel Quests: Threads',
  summary: 'Run code at the same time and keep shared data safe.',
  xpBonus: 40,
  sections: [
    {
      type: 'text',
      body: 'A **thread** is a separate path of execution, so several things can happen at the same time. You give a thread a job, call `start()` to launch it, and `join()` to wait until it has finished.'
    },
    {
      type: 'code',
      body: `Thread t = new Thread(() -> System.out.println("Quest running"));
t.start();   // runs alongside the rest of the program
t.join();    // wait here until it is done`
    },
    {
      type: 'text',
      body: '`join()` can throw an `InterruptedException`, so the method that calls it must handle or declare it. Calling `run()` yourself does not create a thread: the job just runs on the current one.'
    },
    {
      type: 'text',
      body: 'When two threads change the same variable, updates can be lost. Marking a method `synchronized` lets only one thread run it at a time.'
    },
    {
      type: 'code',
      body: `class Counter {
    private int count = 0;

    synchronized void add() {
        count++;
    }

    int get() {
        return count;
    }
}`
    },
    {
      type: 'tip',
      body: 'Output from threads that are not joined can come out in a different order every run. Use `join()` when you need a predictable order.'
    }
  ],
  challenges: [
    {
      id: 'c1',
      type: 'multiple_choice',
      prompt: 'Which method launches a new thread?',
      options: ['start()', 'run()', 'begin()', 'launch()'],
      answer: 0,
      explanation: '`start()` creates the new thread. Calling `run()` directly does not.'
    },
    {
      id: 'c2',
      type: 'predict_output',
      prompt: 'What does this code print? Write each line of output on its own line.',
      code: `Thread t = new Thread(() -> System.out.println("Quest"));
t.start();
t.join();
System.out.println("Done");`,
      answers: ['Quest\nDone'],
      explanation: '`join()` makes the main thread wait, so Quest always prints before Done.'
    },
    {
      id: 'c3',
      type: 'predict_output',
      prompt: 'run() is called directly here. What does this code print?',
      code: `Thread t = new Thread(() -> System.out.println(Thread.currentThread().getName()));
t.run();`,
      answers: ['main'],
      explanation: 'No new thread was started, so the job ran on the main thread.'
    },
    {
      id: 'c4',
      type: 'multiple_choice',
      prompt: 'What does `t.join()` do?',
      options: [
        'Makes the current thread wait until t has finished',
        'Starts t',
        'Stops t immediately',
        'Joins two strings together'
      ],
      answer: 0,
      explanation: 'The calling thread pauses until thread t is done.'
    },
    {
      id: 'c5',
      type: 'fill_blank',
      prompt: 'Allow only one thread at a time to run this method.',
      code: `___ void add() {
    count++;
}`,
      answers: ['synchronized'],
      placeholder: 'modifier',
      explanation: '`synchronized` makes other threads wait until the current one leaves the method.'
    },
    {
      id: 'c6',
      type: 'predict_output',
      prompt: 'Two threads each add 1000 times. What does this code print?',
      code: `public class Main {
    public static void main(String[] args) throws Exception {
        Counter c = new Counter();
        Runnable work = () -> {
            for (int i = 0; i < 1000; i++) {
                c.add();
            }
        };
        Thread a = new Thread(work);
        Thread b = new Thread(work);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(c.get());
    }
}

class Counter {
    private int count = 0;

    synchronized void add() {
        count++;
    }

    int get() {
        return count;
    }
}`,
      answers: ['2000'],
      explanation: 'Because add() is synchronized, no update is lost: 1000 + 1000 = 2000.'
    },
    {
      id: 'c7',
      type: 'bug_hunt',
      prompt: 'Bug Hunt: the quest was meant to run in a new thread. Tap the buggy line.',
      lines: ['Thread t = new Thread(() -> System.out.println("Quest"));', 't.run();', 't.join();'],
      bugLine: 1,
      hint: 'Which method actually creates the thread?',
      explanation: '`run()` just executes the job on the current thread. Call `t.start()` to launch a new one.'
    }
  ]
}
