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
    lesson_id:1,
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
    lesson_id:2,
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
    lesson_id:2,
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
    lesson_id:3,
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
    lesson_id:4,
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
// Short lessons to read before the exercises
export const lessons = [
  {
    id: 1,
    title: "Display something with write",
    content: "write sends characters to the screen. It needs 3 things: where to write (1 means the screen), the address of what to write, and how many characters.",
    example: `#include <unistd.h>

int main(void)
{
    write(1, "A", 1);
    return (0);
}`,
  },
  {
    id: 2,
    title: "Characters and loops",
    content: "In C, a character is a number: 'a' is 97 and 'b' is 98. So 'a' + 1 gives 'b'. A while loop repeats the same code until its condition is false.",
    example: `int i = 0;

while (i < 5)
{
    write(1, "*", 1);
    i++;
}`,
  },
  {
    id: 3,
    title: "Strings",
    content: "A string is a row of characters in memory. It always ends with a special character, \\0, that marks the end.",
    example: `char str[] = "hi";

// str[0] is 'h'
// str[1] is 'i'
// str[2] is '\\0'`,
  },
  {
    id: 4,
    title: "Pointers",
    content: "A pointer stores the address of a variable. & gives the address, and * goes to that address to read or change the value.",
    example: `int n = 5;
int *p = &n;

*p = 10;
// n is now 10`,
  },
];