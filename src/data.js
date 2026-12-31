// Fake data: it will come from the Laravel API later.

// The 5 steps of the roadmap, shown on the Home page
export const steps = [
  {
    id: 1,
    position: 1,
    title: "Sign up",
    content: "Create your account on the 1337 website.",
  },
  {
    id: 2,
    position: 2,
    title: "Online games",
    content: "Logic and memory games. No coding.",
  },
  {
    id: 3,
    position: 3,
    title: "Check-in",
    content: "A meeting with the campus.",
  },
  { id: 4, position: 4, title: "Piscine", content: "26 days of C on campus." },
  {
    id: 5,
    position: 5,
    title: "Result",
    content: "If you pass, you become a student.",
  },
];
// The C exercises. step_id: 4 means they belong to the "Piscine" step
export const exercises = [
  {
    id: 1,
    step_id: 4,
    position: 1,
    title: "ft_putchar",
    level: "easy",
    subject: "Write a function that displays one character.",
    description:
      "Learn how to use the write() function to display a single character.",
    prototype: "void ft_putchar(char c);",
    example_input: "'a'",
    expected_output: "a",
  },
  {
    id: 2,
    step_id: 4,
    position: 2,
    title: "ft_print_alphabet",
    level: "easy",
    subject: "Display the alphabet in lowercase, on one line.",
    description: "Practice loops by going through the alphabet in order.",
    prototype: "void ft_print_alphabet(void);",
    example_input: "(no input)",
    expected_output: "abcdefghijklmnopqrstuvwxyz",
  },
  {
    id: 3,
    step_id: 4,
    position: 3,
    title: "ft_print_numbers",
    level: "easy",
    subject: "Display all digits from 0 to 9, on one line.",
    description:
      "Work with character codes and loops to display digits in order.",
    prototype: "void ft_print_numbers(void);",
    example_input: "(no input)",
    expected_output: "0123456789",
  },
  {
    id: 4,
    step_id: 4,
    position: 4,
    title: "ft_strlen",
    level: "medium",
    subject: "Write a function that returns the length of a string.",
    description: "Understand how strings end with a null character in C.",
    prototype: "int ft_strlen(char *str);",
    example_input: '"hello"',
    expected_output: "5",
  },
  {
    id: 5,
    step_id: 4,
    position: 5,
    title: "ft_swap",
    level: "medium",
    subject: "Swap the values of two integers using pointers.",
    description:
      "Learn how pointers let a function change variables outside it.",
    prototype: "void ft_swap(int *a, int *b);",
    example_input: "a = 1, b = 2",
    expected_output: "a = 2, b = 1",
  },
];
// The progress of the student: one row per unlocked exercise.
// status is "pending" or "done". No row means the exercise is locked.
export const fakeProgress = [
  { exercise_id: 1, status: "pending" }
];
