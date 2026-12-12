module.exports = {
  title: 'Parallel Quests: Threads',
  summary: 'Run code at the same time and keep shared data safe.',
  xpBonus: 40,
  sections: [
    {
      type: 'text',
      body: 'A party of heroes can explore different rooms at the same time. A **thread** is a separate path of execution inside your program, so several things can happen at once. This is how apps download a file while you keep scrolling.'
    },
    {
      type: 'heading',
      body: 'Starting a thread'
    },
    {
      type: 'text',
      body: 'You give a thread a job, usually as a lambda, call `start()` to launch it, and call `join()` to wait until it has finished.'
    },
    {
      type: 'code',
      body: `Thread t = new Thread(() -> System.out.println("Quest"));
t.start();
t.join();
System.out.println("Done");`,
      output: `Quest
Done`
    },
    {
      type: 'list',
      items: [
        '`start()` creates a new thread that runs the job alongside the main program.',
        '`join()` makes the current thread wait until `t` has finished. Without it, "Done" could print first.',
        '`join()` may throw an `InterruptedException`, so the method that calls it has to handle or declare it.'
      ]
    },
    {
      type: 'heading',
      body: 'start() is not run()'
    },
    {
      type: 'text',
      body: 'Calling `run()` yourself does not create a thread. The job just runs on the current one.'
    },
    {
      type: 'code',
      body: `Thread t = new Thread(() -> System.out.println(Thread.currentThread().getName()));
t.run();`,
      output: 'main'
    },
    {
      type: 'text',
      body: 'The name printed is `main`, because the job ran on the main thread.'
    },
    {
      type: 'heading',
      body: 'Sharing data is risky'
    },
    {
      type: 'text',
      body: 'When two threads change the same variable at the same time, updates can get lost. This is called a **race condition**. Marking a method `synchronized` lets only one thread run it at a time.'
    },
    {
      type: 'code',
      body: `public class Main {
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
      output: '2000'
    },
    {
      type: 'text',
      body: 'Two threads each add 1000 times. Because `add` is `synchronized`, no update is lost and the total is exactly 2000.'
    },
    {
      type: 'warning',
      body: 'The output of threads that are not joined can come out in a different order every time you run the program. Use `join()` whenever you need a predictable order.'
    },
    {
      type: 'tip',
      body: 'Threads are powerful but easy to get wrong. Keep shared data to a minimum and protect it with `synchronized`.'
    },
    {
      type: 'heading',
      body: 'Quick recap'
    },
    {
      type: 'list',
      items: [
        'A thread is a separate path of execution.',
        '`start()` launches it and `join()` waits for it.',
        '`synchronized` stops two threads from changing shared data at once.'
      ]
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
