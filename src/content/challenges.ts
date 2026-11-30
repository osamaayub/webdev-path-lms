import type { CodeChallenge } from "./types";

/**
 * Coding challenges that run in the browser and check themselves.
 * Each test is a JavaScript expression evaluated after the learner's code, compared with `expected`.
 * Tests may use `await`. Solutions are shown only after the learner has run their code once.
 */
export const challenges: CodeChallenge[] = [
  // Module 2, week 5: JavaScript basics
  {
    slug: "ticket-price",
    title: "Cinema ticket price",
    phaseSlug: "javascript",
    lessonSlug: "js-basics",
    level: "Beginner",
    minutes: 15,
    skills: ["if / else", "Comparison operators"],
    prompt:
      "Write ticketPrice(age, isMatinee). Children under 12 pay 6, people aged 65 or more pay 8 and everyone else pays 12. A matinee show takes 2 off any ticket.",
    starter: `function ticketPrice(age, isMatinee) {
  // Your code here
}
`,
    tests: [
      { call: "ticketPrice(8, false)", expected: 6 },
      { call: "ticketPrice(30, false)", expected: 12 },
      { call: "ticketPrice(65, false)", expected: 8, label: "65 counts as a senior" },
      { call: "ticketPrice(12, false)", expected: 12, label: "12 is not a child any more" },
      { call: "ticketPrice(70, true)", expected: 6 },
      { call: "ticketPrice(5, true)", expected: 4 },
    ],
    hints: ["Work out the base price first, then subtract 2 if isMatinee is true.", "Check the edges: is it age < 12 or age <= 12? Is it age > 65 or age >= 65?"],
    solution: `function ticketPrice(age, isMatinee) {
  let price = 12;
  if (age < 12) price = 6;
  else if (age >= 65) price = 8;
  return isMatinee ? price - 2 : price;
}
`,
  },
  {
    slug: "fizzbuzz",
    title: "FizzBuzz",
    phaseSlug: "javascript",
    lessonSlug: "js-basics",
    level: "Beginner",
    minutes: 15,
    skills: ["Loops", "Remainder operator"],
    prompt:
      'Write fizzBuzz(n) that returns an array of strings from 1 to n. Multiples of 3 become "Fizz", multiples of 5 become "Buzz" and multiples of both become "FizzBuzz".',
    starter: `function fizzBuzz(n) {
  const out = [];
  // Loop from 1 to n and push the right string
  return out;
}
`,
    tests: [
      { call: "fizzBuzz(1)", expected: ["1"] },
      { call: "fizzBuzz(5)", expected: ["1", "2", "Fizz", "4", "Buzz"] },
      { call: "fizzBuzz(15).at(-1)", expected: "FizzBuzz", label: "15 is FizzBuzz" },
      { call: "fizzBuzz(0)", expected: [], label: "0 gives an empty array" },
    ],
    hints: ["i % 3 === 0 means i is a multiple of 3.", "Check the FizzBuzz case first, or it will never be reached.", "Numbers must be pushed as strings: String(i)."],
    solution: `function fizzBuzz(n) {
  const out = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) out.push("FizzBuzz");
    else if (i % 3 === 0) out.push("Fizz");
    else if (i % 5 === 0) out.push("Buzz");
    else out.push(String(i));
  }
  return out;
}
`,
  },
  {
    slug: "discount-price",
    title: "Discount price",
    phaseSlug: "javascript",
    lessonSlug: "js-basics",
    level: "Beginner",
    minutes: 15,
    skills: ["Functions", "Numbers", "Math.round"],
    prompt:
      "Write discountPrice(price, percent) that returns the price after the discount, rounded to 2 decimals. Percents below 0 count as 0 and above 100 count as 100.",
    starter: `function discountPrice(price, percent) {
  // Your code here
}
`,
    tests: [
      { call: "discountPrice(100, 20)", expected: 80 },
      { call: "discountPrice(19.99, 15)", expected: 16.99 },
      { call: "discountPrice(50, 150)", expected: 0, label: "more than 100% is capped" },
      { call: "discountPrice(50, -10)", expected: 50, label: "a negative percent is ignored" },
    ],
    hints: ["Math.min(100, Math.max(0, percent)) keeps a number between 0 and 100.", "Round to 2 decimals with Math.round(x * 100) / 100."],
    solution: `function discountPrice(price, percent) {
  const p = Math.min(100, Math.max(0, percent));
  return Math.round(price * (1 - p / 100) * 100) / 100;
}
`,
  },
  {
    slug: "greeting",
    title: "Friendly greeting",
    phaseSlug: "javascript",
    lessonSlug: "js-basics",
    level: "Beginner",
    minutes: 15,
    skills: ["Template literals", "String methods"],
    prompt:
      'Write greet(first, last) that returns "Hello, First Last!" with extra spaces removed and each name starting with a capital letter. If last is missing or empty, return "Hello, First!".',
    starter: `function greet(first, last) {
  // Use a template literal: \`Hello, \${...}!\`
}
`,
    tests: [
      { call: 'greet("ada", "lovelace")', expected: "Hello, Ada Lovelace!" },
      { call: 'greet("  grace ", " HOPPER")', expected: "Hello, Grace Hopper!" },
      { call: 'greet("alan")', expected: "Hello, Alan!", label: "no last name" },
      { call: 'greet("linus", "")', expected: "Hello, Linus!", label: "empty last name" },
    ],
    hints: ["Write a small helper cap(word) that trims, lowercases and capitalises the first letter.", "word[0].toUpperCase() + word.slice(1) capitalises a word."],
    solution: `function greet(first, last) {
  const cap = (w) => {
    const t = (w ?? "").trim().toLowerCase();
    return t ? t[0].toUpperCase() + t.slice(1) : "";
  };
  const name = [cap(first), cap(last)].filter(Boolean).join(" ");
  return \`Hello, \${name}!\`;
}
`,
  },
  {
    slug: "age-on-date",
    title: "Age calculator",
    phaseSlug: "javascript",
    lessonSlug: "js-basics",
    level: "Intermediate",
    minutes: 20,
    skills: ["Dates", "Edge cases"],
    prompt:
      'Write ageOn(birth, today) where both are "YYYY-MM-DD" strings. Return the age in full years on that day. Someone born on 2000-06-15 is still 23 on 2024-06-14 and turns 24 on 2024-06-15.',
    starter: `function ageOn(birth, today) {
  // Tip: split the strings instead of using new Date(), so time zones can't shift the day
}
`,
    tests: [
      { call: 'ageOn("2000-06-15", "2024-06-14")', expected: 23, label: "the day before the birthday" },
      { call: 'ageOn("2000-06-15", "2024-06-15")', expected: 24, label: "on the birthday" },
      { call: 'ageOn("1990-01-01", "2024-12-31")', expected: 34 },
      { call: 'ageOn("2024-03-10", "2024-03-10")', expected: 0, label: "born today" },
    ],
    hints: ['"2000-06-15".split("-").map(Number) gives [2000, 6, 15].', "Subtract the years, then take 1 off if this year's birthday hasn't happened yet."],
    solution: `function ageOn(birth, today) {
  const [by, bm, bd] = birth.split("-").map(Number);
  const [ty, tm, td] = today.split("-").map(Number);
  let age = ty - by;
  if (tm < bm || (tm === bm && td < bd)) age--;
  return age;
}
`,
  },

  // Module 2, week 6: arrays, objects and data
  {
    slug: "cart-total",
    title: "Shopping cart total",
    phaseSlug: "javascript",
    lessonSlug: "arrays-objects",
    level: "Beginner",
    minutes: 15,
    skills: ["reduce", "Arrays of objects"],
    prompt: "Write cartTotal(items) where each item is { price, qty }. Return the total rounded to 2 decimals. An empty cart costs 0.",
    starter: `function cartTotal(items) {
  // Try items.reduce(...)
}
`,
    tests: [
      { call: "cartTotal([{ price: 10, qty: 2 }, { price: 5.5, qty: 1 }])", expected: 25.5 },
      { call: "cartTotal([{ price: 0.1, qty: 3 }])", expected: 0.3, label: "no floating point noise" },
      { call: "cartTotal([])", expected: 0, label: "empty cart" },
    ],
    hints: ["reduce needs a starting value: items.reduce((sum, item) => ..., 0).", "0.1 * 3 is 0.30000000000000004 in JavaScript, so round at the end."],
    solution: `function cartTotal(items) {
  const total = items.reduce((sum, { price, qty }) => sum + price * qty, 0);
  return Math.round(total * 100) / 100;
}
`,
  },
  {
    slug: "describe-user",
    title: "Describe a user",
    phaseSlug: "javascript",
    lessonSlug: "arrays-objects",
    level: "Beginner",
    minutes: 15,
    skills: ["Objects", "Destructuring"],
    prompt:
      'Write describeUser(user) for a user like { name: "Ada", age: 36, city: "London" }. Return "Ada is 36 and lives in London." If there is no city, return "Ada is 36."',
    starter: `function describeUser(user) {
  // Destructure: const { name, age, city } = user;
}
`,
    tests: [
      { call: 'describeUser({ name: "Ada", age: 36, city: "London" })', expected: "Ada is 36 and lives in London." },
      { call: 'describeUser({ name: "Sam", age: 19 })', expected: "Sam is 19.", label: "no city" },
    ],
    hints: ["Build the first part, then add the city part only if city is truthy."],
    solution: `function describeUser({ name, age, city }) {
  return city ? \`\${name} is \${age} and lives in \${city}.\` : \`\${name} is \${age}.\`;
}
`,
  },
  {
    slug: "group-by",
    title: "Group products by category",
    phaseSlug: "javascript",
    lessonSlug: "arrays-objects",
    level: "Intermediate",
    minutes: 20,
    skills: ["Objects as maps", "Loops"],
    prompt:
      'Write groupBy(items, key) that returns an object whose keys are the values of item[key] and whose values are arrays of the matching items, in their original order.',
    starter: `function groupBy(items, key) {
  const groups = {};
  // Your code here
  return groups;
}
`,
    tests: [
      {
        call: 'groupBy([{ n: "Tea", c: "drink" }, { n: "Cake", c: "food" }, { n: "Juice", c: "drink" }], "c")',
        expected: { drink: [{ n: "Tea", c: "drink" }, { n: "Juice", c: "drink" }], food: [{ n: "Cake", c: "food" }] },
      },
      { call: 'groupBy([], "c")', expected: {}, label: "empty list" },
    ],
    hints: ["For each item, read const k = item[key].", "(groups[k] ??= []).push(item) creates the array the first time."],
    solution: `function groupBy(items, key) {
  const groups = {};
  for (const item of items) (groups[item[key]] ??= []).push(item);
  return groups;
}
`,
  },
  {
    slug: "word-frequency",
    title: "Word frequency",
    phaseSlug: "javascript",
    lessonSlug: "arrays-objects",
    level: "Intermediate",
    minutes: 20,
    skills: ["Strings", "Regular expressions", "Counting"],
    prompt:
      'Write wordFrequency(text) that counts each word, ignoring case and punctuation. wordFrequency("Hi, hi there!") returns { hi: 2, there: 1 }.',
    starter: `function wordFrequency(text) {
  // Your code here
}
`,
    tests: [
      { call: 'wordFrequency("Hi, hi there!")', expected: { hi: 2, there: 1 } },
      { call: 'wordFrequency("The cat. THE hat.")', expected: { the: 2, cat: 1, hat: 1 } },
      { call: 'wordFrequency("   ")', expected: {}, label: "only spaces" },
    ],
    hints: ['text.toLowerCase().match(/[a-z0-9\']+/g) returns the words, or null if there are none.', "Use ?? [] in case match returns null."],
    solution: `function wordFrequency(text) {
  const counts = {};
  for (const w of text.toLowerCase().match(/[a-z0-9']+/g) ?? []) counts[w] = (counts[w] ?? 0) + 1;
  return counts;
}
`,
  },

  // Module 2, week 7: the DOM and events (form logic you wire to the page)
  {
    slug: "validate-signup",
    title: "Sign-up form validation",
    phaseSlug: "javascript",
    lessonSlug: "dom-events",
    level: "Intermediate",
    minutes: 25,
    skills: ["Validation", "Arrays", "Regular expressions"],
    prompt:
      'Write validateSignup({ email, password, confirm }) that returns an array of error messages, or [] when the form is valid. Use exactly these messages: "Enter a valid email", "Password must be at least 8 characters", "Password needs a number", "Passwords do not match".',
    starter: `function validateSignup({ email, password, confirm }) {
  const errors = [];
  // Push a message for every rule that fails
  return errors;
}
`,
    tests: [
      { call: 'validateSignup({ email: "ada@site.com", password: "secret123", confirm: "secret123" })', expected: [], label: "a valid form" },
      { call: 'validateSignup({ email: "ada@", password: "secret123", confirm: "secret123" })', expected: ["Enter a valid email"] },
      { call: 'validateSignup({ email: "ada@site.com", password: "abc", confirm: "abc" })', expected: ["Password must be at least 8 characters", "Password needs a number"] },
      { call: 'validateSignup({ email: "ada@site.com", password: "secret123", confirm: "secret124" })', expected: ["Passwords do not match"] },
    ],
    hints: ["/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/ is a simple email check.", "/\\d/.test(password) is true when the password has a digit.", "Keep the rules in the same order as the messages above."],
    solution: `function validateSignup({ email, password, confirm }) {
  const errors = [];
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) errors.push("Enter a valid email");
  if (password.length < 8) errors.push("Password must be at least 8 characters");
  if (!/\\d/.test(password)) errors.push("Password needs a number");
  if (password !== confirm) errors.push("Passwords do not match");
  return errors;
}
`,
  },

  // Module 2, week 8: async JavaScript
  {
    slug: "settle-all",
    title: "Settle every promise",
    phaseSlug: "javascript",
    lessonSlug: "async-fetch",
    level: "Intermediate",
    minutes: 25,
    skills: ["Promises", "async / await", "try / catch"],
    prompt:
      "Write an async settleAll(promises) that waits for every promise and returns an array in the same order. A fulfilled promise becomes { ok: true, value } and a rejected one becomes { ok: false, error: message }. Don't use Promise.allSettled.",
    starter: `async function settleAll(promises) {
  // Your code here
}
`,
    tests: [
      { call: "await settleAll([Promise.resolve(1), Promise.resolve(2)])", expected: [{ ok: true, value: 1 }, { ok: true, value: 2 }] },
      { call: 'await settleAll([Promise.reject(new Error("offline")), Promise.resolve("ok")])', expected: [{ ok: false, error: "offline" }, { ok: true, value: "ok" }] },
      { call: "await settleAll([])", expected: [], label: "no promises" },
    ],
    hints: ["Map each promise to a new promise that never rejects: p.then(value => ..., err => ...).", "Then await Promise.all of those."],
    solution: `async function settleAll(promises) {
  return Promise.all(
    promises.map((p) => p.then((value) => ({ ok: true, value }), (err) => ({ ok: false, error: err.message })))
  );
}
`,
  },
  {
    slug: "debounce",
    title: "Debounce a search box",
    phaseSlug: "javascript",
    lessonSlug: "async-fetch",
    level: "Advanced",
    minutes: 30,
    skills: ["Closures", "setTimeout"],
    prompt:
      "Write debounce(fn, ms). It returns a new function that waits until it hasn't been called for ms milliseconds, then calls fn once with the latest arguments. This is how search boxes avoid a request on every key press.",
    starter: `function debounce(fn, ms) {
  // Keep the timer id in a variable the returned function can see
  return function (...args) {
  };
}
`,
    tests: [
      {
        call: "await (async () => { let n = 0; const f = debounce(() => n++, 20); f(); f(); f(); await new Promise((r) => setTimeout(r, 60)); return n; })()",
        expected: 1,
        label: "three quick calls run fn once",
      },
      {
        call: 'await (async () => { let last; const f = debounce((q) => (last = q), 20); f("r"); f("re"); f("react"); await new Promise((r) => setTimeout(r, 60)); return last; })()',
        expected: "react",
        label: "uses the latest arguments",
      },
      {
        call: "await (async () => { let n = 0; const f = debounce(() => n++, 10); f(); await new Promise((r) => setTimeout(r, 40)); f(); await new Promise((r) => setTimeout(r, 40)); return n; })()",
        expected: 2,
        label: "separate bursts each run once",
      },
    ],
    hints: ["let timer; outside the returned function keeps it between calls.", "Each call: clearTimeout(timer); timer = setTimeout(() => fn(...args), ms);"],
    solution: `function debounce(fn, ms) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
`,
  },

  // Module 2, week 9: debugging
  {
    slug: "fix-average",
    title: "Fix the buggy average",
    phaseSlug: "javascript",
    lessonSlug: "modules-tooling",
    level: "Beginner",
    minutes: 15,
    skills: ["Debugging", "console.log"],
    prompt:
      "This average(nums) function has two bugs. Run the tests, read what comes back, add console.log calls to see what's happening and fix it. An empty array should give 0.",
    starter: `function average(nums) {
  let total = 0;
  for (let i = 1; i <= nums.length; i++) {
    total += nums[i];
  }
  return total / nums.length;
}
`,
    tests: [
      { call: "average([2, 4, 6])", expected: 4 },
      { call: "average([5])", expected: 5 },
      { call: "average([])", expected: 0, label: "empty array" },
    ],
    hints: ["Arrays start at index 0. What is nums[nums.length]?", "0 / 0 is NaN. Return early when the array is empty."],
    solution: `function average(nums) {
  if (nums.length === 0) return 0;
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    total += nums[i];
  }
  return total / nums.length;
}
`,
  },

  // Module 3: React logic you can test without a browser
  {
    slug: "todo-reducer",
    title: "To-do reducer",
    phaseSlug: "react",
    lessonSlug: "react-state",
    level: "Intermediate",
    minutes: 25,
    skills: ["useReducer", "Immutable updates"],
    prompt:
      'Write todoReducer(state, action) for useReducer. state is an array of { id, text, done }. Handle { type: "add", id, text }, { type: "toggle", id } and { type: "remove", id }. Never change the old array: always return a new one. Unknown actions return state unchanged.',
    starter: `function todoReducer(state, action) {
  switch (action.type) {
    // case "add": ...
    default:
      return state;
  }
}
`,
    tests: [
      { call: 'todoReducer([], { type: "add", id: 1, text: "Learn JSX" })', expected: [{ id: 1, text: "Learn JSX", done: false }] },
      { call: 'todoReducer([{ id: 1, text: "A", done: false }], { type: "toggle", id: 1 })', expected: [{ id: 1, text: "A", done: true }] },
      { call: 'todoReducer([{ id: 1, text: "A", done: false }, { id: 2, text: "B", done: false }], { type: "remove", id: 1 })', expected: [{ id: 2, text: "B", done: false }] },
      { call: '(() => { const s = [{ id: 1, text: "A", done: false }]; const next = todoReducer(s, { type: "toggle", id: 1 }); return s[0].done === false && next !== s; })()', expected: true, label: "does not mutate the old state" },
      { call: '(() => { const s = []; return todoReducer(s, { type: "nope" }) === s; })()', expected: true, label: "unknown action returns the same state" },
    ],
    hints: ["Add: [...state, { id, text, done: false }].", "Toggle: state.map(t => t.id === action.id ? { ...t, done: !t.done } : t).", "Remove: state.filter(t => t.id !== action.id)."],
    solution: `function todoReducer(state, action) {
  switch (action.type) {
    case "add":
      return [...state, { id: action.id, text: action.text, done: false }];
    case "toggle":
      return state.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));
    case "remove":
      return state.filter((t) => t.id !== action.id);
    default:
      return state;
  }
}
`,
  },
  {
    slug: "filter-products",
    title: "Derived state: filter products",
    phaseSlug: "react",
    lessonSlug: "react-effects",
    level: "Intermediate",
    minutes: 20,
    skills: ["Derived state", "filter", "sort"],
    prompt:
      'Write visibleProducts(products, { category, maxPrice, sort }). Keep products in the category (or all when category is "all") that cost maxPrice or less. sort is "price-asc", "price-desc" or "none". Return a new array; don\'t sort the original.',
    starter: `function visibleProducts(products, { category, maxPrice, sort }) {
  // filter, then sort a copy
}
`,
    tests: [
      {
        call: 'visibleProducts([{ t: "A", c: "tea", p: 5 }, { t: "B", c: "coffee", p: 9 }, { t: "C", c: "tea", p: 3 }], { category: "tea", maxPrice: 10, sort: "price-asc" }).map((x) => x.t)',
        expected: ["C", "A"],
      },
      {
        call: 'visibleProducts([{ t: "A", c: "tea", p: 5 }, { t: "B", c: "coffee", p: 9 }], { category: "all", maxPrice: 6, sort: "none" }).map((x) => x.t)',
        expected: ["A"],
      },
      {
        call: '(() => { const list = [{ t: "A", c: "x", p: 2 }, { t: "B", c: "x", p: 1 }]; visibleProducts(list, { category: "all", maxPrice: 9, sort: "price-asc" }); return list[0].t; })()',
        expected: "A",
        label: "the original array keeps its order",
      },
    ],
    hints: ["filter already returns a new array, so sorting its result is safe.", "Sort numbers with (a, b) => a.p - b.p."],
    solution: `function visibleProducts(products, { category, maxPrice, sort }) {
  const list = products.filter((p) => (category === "all" || p.c === category) && p.p <= maxPrice);
  if (sort === "price-asc") list.sort((a, b) => a.p - b.p);
  if (sort === "price-desc") list.sort((a, b) => b.p - a.p);
  return list;
}
`,
  },

  // Module 5: backend and security
  {
    slug: "parse-query",
    title: "Parse a query string",
    phaseSlug: "backend-databases",
    lessonSlug: "node-express-apis",
    level: "Intermediate",
    minutes: 20,
    skills: ["URLs", "Strings", "REST APIs"],
    prompt:
      'Write parseQuery(url) that returns the query parameters as an object, like Express\'s req.query. Decode values, and turn a key that appears more than once into an array. parseQuery("/search?q=next%20js&tag=a&tag=b") returns { q: "next js", tag: ["a", "b"] }.',
    starter: `function parseQuery(url) {
  const query = {};
  // Your code here
  return query;
}
`,
    tests: [
      { call: 'parseQuery("/search?q=next%20js&page=2")', expected: { q: "next js", page: "2" } },
      { call: 'parseQuery("/search?tag=a&tag=b")', expected: { tag: ["a", "b"] }, label: "repeated keys" },
      { call: 'parseQuery("/about")', expected: {}, label: "no query string" },
    ],
    hints: ["new URL(url, \"http://x\").searchParams handles decoding for you.", "Loop over searchParams and check if the key is already in the object."],
    solution: `function parseQuery(url) {
  const query = {};
  for (const [k, v] of new URL(url, "http://x").searchParams) {
    if (k in query) query[k] = [].concat(query[k], v);
    else query[k] = v;
  }
  return query;
}
`,
  },
  {
    slug: "escape-html",
    title: "Escape HTML to stop XSS",
    phaseSlug: "backend-databases",
    lessonSlug: "security-testing",
    level: "Intermediate",
    minutes: 15,
    skills: ["Security", "XSS", "replace"],
    prompt:
      "Write escapeHtml(text) that replaces & < > \" and ' with &amp; &lt; &gt; &quot; and &#39; so user input can be shown safely inside HTML.",
    starter: `function escapeHtml(text) {
  // Your code here
}
`,
    tests: [
      { call: 'escapeHtml("<script>alert(1)</script>")', expected: "&lt;script&gt;alert(1)&lt;/script&gt;" },
      { call: 'escapeHtml("Tom & Jerry")', expected: "Tom &amp; Jerry" },
      { call: "escapeHtml(`\"It's\"`)", expected: "&quot;It&#39;s&quot;" },
      { call: 'escapeHtml("&lt;")', expected: "&amp;lt;", label: "escapes & only once" },
    ],
    hints: ["text.replace(/[&<>\"']/g, (ch) => map[ch]) replaces every character in one pass.", "One pass means &lt; can't be escaped twice."],
    solution: `function escapeHtml(text) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return text.replace(/[&<>"']/g, (ch) => map[ch]);
}
`,
  },

  // Module 6: interview practice
  {
    slug: "two-sum",
    title: "Interview: two sum",
    phaseSlug: "ai-and-careers",
    lessonSlug: "job-ready",
    level: "Intermediate",
    minutes: 20,
    skills: ["Hash maps", "Big O"],
    prompt:
      "Write twoSum(nums, target) that returns the indexes [i, j] (i < j) of the two numbers that add up to target, or null if there are none. Aim for one pass with a Map instead of two nested loops.",
    starter: `function twoSum(nums, target) {
  // Your code here
}
`,
    tests: [
      { call: "twoSum([2, 7, 11, 15], 9)", expected: [0, 1] },
      { call: "twoSum([3, 2, 4], 6)", expected: [1, 2] },
      { call: "twoSum([1, 2], 7)", expected: null, label: "no pair" },
      { call: "twoSum(Array.from({ length: 50000 }, (_, i) => i), 99997)", expected: [49998, 49999], label: "fast on 50,000 numbers" },
    ],
    hints: ["For each number, the partner you need is target - num.", "Store each number's index in a Map as you go, and check the Map before storing."],
    solution: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const j = seen.get(target - nums[i]);
    if (j !== undefined) return [j, i];
    seen.set(nums[i], i);
  }
  return null;
}
`,
  },
  {
    slug: "valid-brackets",
    title: "Interview: balanced brackets",
    phaseSlug: "ai-and-careers",
    lessonSlug: "job-ready",
    level: "Advanced",
    minutes: 25,
    skills: ["Stacks", "Strings"],
    prompt: "Write isBalanced(text) that returns true when every (, [ and { is closed by the matching bracket in the right order. Other characters are ignored.",
    starter: `function isBalanced(text) {
  // Your code here
}
`,
    tests: [
      { call: 'isBalanced("function f() { return [1, (2)]; }")', expected: true },
      { call: 'isBalanced("([)]")', expected: false, label: "wrong order" },
      { call: 'isBalanced("((")', expected: false, label: "never closed" },
      { call: 'isBalanced("")', expected: true, label: "empty string" },
    ],
    hints: ["Push opening brackets onto an array used as a stack.", "On a closing bracket, pop and check it matches. At the end the stack must be empty."],
    solution: `function isBalanced(text) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const ch of text) {
    if ("([{".includes(ch)) stack.push(ch);
    else if (ch in pairs && stack.pop() !== pairs[ch]) return false;
  }
  return stack.length === 0;
}
`,
  },
];

export const getChallenge = (slug: string) => challenges.find((c) => c.slug === slug);
export const challengesFor = (phaseSlug: string, lessonSlug?: string) =>
  challenges.filter((c) => c.phaseSlug === phaseSlug && (lessonSlug === undefined || c.lessonSlug === lessonSlug));
