import type { PlaygroundFiles } from "./sandbox";

export type PlaygroundTemplate = { id: string; label: string; files: PlaygroundFiles };

/** Starting points for the playground. Each one is small enough to read in a minute. */
export const templates: PlaygroundTemplate[] = [
  {
    id: "blank",
    label: "Blank page",
    files: {
      html: `<h1>Hello, web!</h1>\n<p>Edit the HTML, CSS and JS tabs. The preview updates as you type.</p>\n`,
      css: `body {\n  font-family: system-ui, sans-serif;\n  margin: 2rem;\n  line-height: 1.6;\n}\n`,
      js: `console.log("Your JavaScript runs here");\n`,
    },
  },
  {
    id: "profile-card",
    label: "Profile card (Flexbox)",
    files: {
      html: `<main class="page">
  <article class="card">
    <div class="avatar" aria-hidden="true">OA</div>
    <h1>Your Name</h1>
    <p>Front-end learner building one project a week.</p>
    <ul class="links">
      <li><a href="#">GitHub</a></li>
      <li><a href="#">LinkedIn</a></li>
      <li><a href="#">Portfolio</a></li>
    </ul>
  </article>
</main>
`,
      css: `* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; background: #eef2ff; }
.page { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 1rem; }
.card { background: #fff; padding: 2rem; border-radius: 1.25rem; box-shadow: 0 20px 40px -20px #3a57e8; text-align: center; max-width: 22rem; }
.avatar { width: 5rem; height: 5rem; margin: 0 auto 1rem; border-radius: 50%; display: grid; place-items: center; font-weight: 700; color: #fff; background: linear-gradient(135deg, #3a57e8, #8b5cf6); }
h1 { margin: 0; font-size: 1.5rem; }
p { color: #555; }
.links { list-style: none; padding: 0; display: flex; gap: 0.75rem; justify-content: center; }
.links a { color: #3a57e8; font-weight: 600; text-decoration: none; padding: 0.25rem 0.5rem; border-radius: 0.5rem; }
.links a:hover, .links a:focus-visible { background: #eef2ff; }
`,
      js: ``,
    },
  },
  {
    id: "counter",
    label: "Counter (DOM events)",
    files: {
      html: `<div class="counter">
  <button id="minus" aria-label="Decrease">-</button>
  <output id="count" aria-live="polite">0</output>
  <button id="plus" aria-label="Increase">+</button>
</div>
<button id="reset">Reset</button>
`,
      css: `body { font-family: system-ui, sans-serif; display: grid; place-items: center; gap: 1rem; min-height: 90vh; }
.counter { display: flex; align-items: center; gap: 1rem; }
button { font-size: 1.25rem; padding: 0.5rem 1rem; border-radius: 0.75rem; border: 1px solid #ccc; cursor: pointer; }
output { font-size: 3rem; font-weight: 700; min-width: 4ch; text-align: center; }
`,
      js: `let count = 0;
const output = document.querySelector("#count");

function render() {
  output.textContent = count;
  output.style.color = count < 0 ? "crimson" : "inherit";
}

document.querySelector("#plus").addEventListener("click", () => { count++; render(); });
document.querySelector("#minus").addEventListener("click", () => { count--; render(); });
document.querySelector("#reset").addEventListener("click", () => { count = 0; render(); });

// Try it: add a "+5" button, or stop the count going below 0.
`,
    },
  },
  {
    id: "todo",
    label: "To-do list (arrays + rendering)",
    files: {
      html: `<h1>To-do</h1>
<form id="form">
  <label for="task" class="sr-only">New task</label>
  <input id="task" placeholder="What needs doing?" required>
  <button>Add</button>
</form>
<ul id="list"></ul>
<p id="left"></p>
`,
      css: `body { font-family: system-ui, sans-serif; max-width: 28rem; margin: 2rem auto; padding: 0 1rem; }
form { display: flex; gap: 0.5rem; }
input { flex: 1; padding: 0.6rem; border-radius: 0.6rem; border: 1px solid #ccc; }
button { padding: 0.6rem 1rem; border-radius: 0.6rem; border: 0; background: #3a57e8; color: #fff; cursor: pointer; }
ul { list-style: none; padding: 0; }
li { display: flex; align-items: center; gap: 0.5rem; padding: 0.5rem 0; border-bottom: 1px solid #eee; }
li.done span { text-decoration: line-through; color: #888; }
li button { margin-left: auto; background: transparent; color: crimson; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
`,
      js: `let tasks = [
  { id: 1, text: "Learn arrays", done: true },
  { id: 2, text: "Render a list from data", done: false },
];

const list = document.querySelector("#list");

function render() {
  list.innerHTML = "";
  for (const task of tasks) {
    const li = document.createElement("li");
    li.className = task.done ? "done" : "";
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.addEventListener("change", () => { task.done = !task.done; render(); });
    const text = document.createElement("span");
    text.textContent = task.text; // textContent, never innerHTML, for user input
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.addEventListener("click", () => { tasks = tasks.filter((t) => t.id !== task.id); render(); });
    li.append(box, text, del);
    list.append(li);
  }
  document.querySelector("#left").textContent = tasks.filter((t) => !t.done).length + " left";
}

document.querySelector("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.querySelector("#task");
  tasks.push({ id: Date.now(), text: input.value.trim(), done: false });
  input.value = "";
  render();
});

render();
`,
    },
  },
  {
    id: "grid-gallery",
    label: "Responsive grid gallery",
    files: {
      html: `<h1>Gallery</h1>
<section class="grid">
  <div class="tile" style="--h: 210">One</div>
  <div class="tile" style="--h: 250">Two</div>
  <div class="tile wide" style="--h: 290">Three (wide)</div>
  <div class="tile" style="--h: 330">Four</div>
  <div class="tile" style="--h: 10">Five</div>
  <div class="tile tall" style="--h: 50">Six (tall)</div>
  <div class="tile" style="--h: 170">Seven</div>
</section>
`,
      css: `body { font-family: system-ui, sans-serif; margin: 1.5rem; }
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  grid-auto-rows: 120px;
  gap: 0.75rem;
}
.tile {
  display: grid; place-items: center; border-radius: 1rem; color: #fff; font-weight: 700;
  background: hsl(var(--h) 70% 50%);
}
.wide { grid-column: span 2; }
.tall { grid-row: span 2; }
/* Resize the preview: columns appear and disappear with no media queries. */
`,
      js: ``,
    },
  },
  {
    id: "fetch",
    label: "Async data (simulated API)",
    files: {
      html: `<h1>Users</h1>
<button id="load">Load users</button>
<p id="status" role="status"></p>
<ul id="users"></ul>
`,
      css: `body { font-family: system-ui, sans-serif; margin: 2rem; }
button { padding: 0.6rem 1rem; border-radius: 0.6rem; border: 0; background: #3a57e8; color: #fff; cursor: pointer; }
`,
      js: `// The playground can't reach other websites, so this fakes an API with a delay.
// Swap fakeFetch for the real fetch() in your own project.
function fakeFetch() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) reject(new Error("Network error, try again"));
      else resolve([{ name: "Ada" }, { name: "Grace" }, { name: "Linus" }]);
    }, 800);
  });
}

const status = document.querySelector("#status");
const list = document.querySelector("#users");

document.querySelector("#load").addEventListener("click", async () => {
  status.textContent = "Loading...";
  list.innerHTML = "";
  try {
    const users = await fakeFetch();
    list.innerHTML = users.map((u) => "<li>" + u.name + "</li>").join("");
    status.textContent = "Loaded " + users.length + " users";
  } catch (err) {
    status.textContent = err.message;
    console.error(err);
  }
});
`,
    },
  },
];
