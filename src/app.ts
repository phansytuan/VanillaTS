// ================================================================
//  FOCUS — Personal Productivity Dashboard
//  src/app.ts — Main Application Logic
//
//  LEARNING GUIDE: This file is structured as a TypeScript
//  "course in a file". Each section teaches one or more core concepts. Read it from top to bottom!
//
//  SECTIONS:
//    1. Types, Interfaces & Enums  (lines ~40–130)
//    2. DOM Queries & Type Assertions (lines ~133–210)
//    3. Clock & Date Utilities     (lines ~213–255)
//    4. Task Manager (CRUD)        (lines ~258–520)
//    5. Async/Await & Fetch API    (lines ~523–700)
//    6. Progress Widget            (lines ~703–750)
//    7. App Initialization         (lines ~753–800)
// ================================================================

// ================================================================
//  SECTION 1: VARIABLES, PRIMITIVE TYPES, INTERFACES & ENUMS
// ================================================================

// CONCEPT: TypeScript Enums
// An Enum is a named set of constants. Instead of using raw strings
// like "high", "medium", "low" everywhere (which could have typos!),
// we define them once here. TypeScript will catch mismatches.
//
// 'const enum' is even more efficient — it gets inlined by the
// compiler, meaning no extra code is generated at runtime.
const enum Priority {
  Low    = "low",
  Medium = "medium",
  High   = "high",
}

const enum FilterType {
  All       = "all",
  Active    = "active",
  Completed = "completed",
}

// CONCEPT: TypeScript Interfaces
// An Interface is a "contract" that describes the SHAPE of an object.
// Think of it as a blueprint. When you say a variable is of type `Task`,
// TypeScript guarantees it MUST have all these properties with these types.
// If a property is optional, we use the `?` syntax.
interface Task {
  id: string;          // A unique identifier (we generate this as a timestamp string)
  text: string;        // The task description — must be a string
  completed: boolean;  // Whether it's done — must be true or false
  priority: Priority;  // Must be one of our Priority enum values (not just any string!)
  createdAt: number;   // Unix timestamp — must be a number
}

// CONCEPT: Interfaces for API Responses
// When we fetch data from an API, we don't know its shape at compile time.
// By defining interfaces, TypeScript helps us access the data safely.
// The `?` means the property MIGHT not exist — always check before using it.
interface WeatherAPIResponse {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
  wind: {
    speed: number;
  };
  cod: number | string; // The API returns 200 for success, "404" for not found
}

// Interface for a processed/cleaned weather object we create ourselves
interface WeatherData {
  city: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
}

// Interface for the Quote API response
interface QuoteAPIResponse {
  content: string;
  author: string;
}

// CONCEPT: Variables & Primitive Types
// `const` means the BINDING cannot be reassigned (you can't do `API_KEY = 'other'`)
// but for objects/arrays, the CONTENTS can still change.
// `let` means the value CAN be reassigned later.
//
// Type annotation syntax: `variableName: TypeName = value`
// TypeScript can often INFER the type, so `const x = "hello"` → TypeScript knows x is a string.
// But being explicit is great for learning!
const LOCAL_STORAGE_KEY: string = "focus_tasks_v1";
const DEFAULT_CITY: string = "Hanoi";

// CONCEPT: Using 'let' for mutable state
// These variables will change over the app's lifetime, so we use `let`.
let currentTasks: Task[] = [];        // An array of Task objects — initially empty
let currentFilter: FilterType = FilterType.All;
let currentCity: string = DEFAULT_CITY;
let clockIntervalId: number = 0;      // Stores the ID returned by setInterval

// ================================================================
//  SECTION 2: DOM QUERIES & STRICT TYPE ASSERTIONS
// ================================================================

// CONCEPT: DOM Manipulation & Type Assertions
//
// `document.getElementById()` returns `HTMLElement | null`.
// TypeScript doesn't know WHICH kind of element it is, or even if it exists!
//
// The `as HTMLInputElement` syntax is called a "Type Assertion".
// We're telling TypeScript: "Trust me, I know this is specifically an
// HTMLInputElement, not just a generic HTMLElement. Give me the properties
// of an input (like .value)."
//
// BUT WAIT — what if the element doesn't exist? `getElementById` returns `null`!
// The `!` at the end is the "Non-Null Assertion Operator". We use it to tell
// TypeScript "This will not be null." Use it ONLY when you are 100% certain
// the element exists in the HTML (it's a promise to the compiler).
//
// A SAFER approach (used in the functions below) is to check for null first.

// ── Header Elements ──────────────────────────────────────────────
const liveClock = document.getElementById("live-clock")   as HTMLTimeElement;
const liveDate  = document.getElementById("live-date")    as HTMLSpanElement;

// ── Task Manager Elements ─────────────────────────────────────────
const taskForm    = document.getElementById("task-form")   as HTMLFormElement;
const taskInput   = document.getElementById("task-input")  as HTMLInputElement;
const prioritySelect = document.getElementById("priority-select") as HTMLSelectElement;
const taskList    = document.getElementById("task-list")   as HTMLUListElement;
const filterBar   = document.getElementById("filter-bar")  as HTMLDivElement;
const btnClearCompleted = document.getElementById("btn-clear-completed") as HTMLButtonElement;

// ── Stat Elements ─────────────────────────────────────────────────
const statTotal   = document.querySelector("#stat-total .stat-number")   as HTMLSpanElement;
const statActive  = document.querySelector("#stat-active .stat-number")  as HTMLSpanElement;
const statDone    = document.querySelector("#stat-done .stat-number")    as HTMLSpanElement;

// ── Weather Widget Elements ───────────────────────────────────────
const cityForm          = document.getElementById("city-form")           as HTMLFormElement;
const cityInput         = document.getElementById("city-input")          as HTMLInputElement;
const btnRefreshWeather = document.getElementById("btn-refresh-weather") as HTMLButtonElement;
const weatherLoading    = document.getElementById("weather-loading")     as HTMLDivElement;
const weatherError      = document.getElementById("weather-error")       as HTMLDivElement;
const weatherErrorMsg   = document.getElementById("weather-error-msg")   as HTMLParagraphElement;
const weatherData       = document.getElementById("weather-data")        as HTMLDivElement;
const weatherIcon       = document.getElementById("weather-icon")        as HTMLSpanElement;
const weatherTemp       = document.getElementById("weather-temp")        as HTMLSpanElement;
const weatherFeels      = document.getElementById("weather-feels")       as HTMLSpanElement;
const weatherCity       = document.getElementById("weather-city")        as HTMLParagraphElement;
const weatherDesc       = document.getElementById("weather-desc")        as HTMLParagraphElement;
const weatherHumidity   = document.getElementById("weather-humidity")    as HTMLSpanElement;
const weatherWind       = document.getElementById("weather-wind")        as HTMLSpanElement;

// ── Quote Widget Elements ─────────────────────────────────────────
const btnNewQuote   = document.getElementById("btn-new-quote")   as HTMLButtonElement;
const quoteLoading  = document.getElementById("quote-loading")   as HTMLDivElement;
const quoteDataEl   = document.getElementById("quote-data")      as HTMLDivElement;
const quoteText     = document.getElementById("quote-text")      as HTMLQuoteElement;
const quoteAuthor   = document.getElementById("quote-author")    as HTMLElement;

// ── Progress Elements ─────────────────────────────────────────────
const progressRingFill = document.getElementById("progress-ring-fill") as unknown as SVGCircleElement;
const progressPercent  = document.getElementById("progress-percent")   as HTMLSpanElement;
const progressMsg      = document.getElementById("progress-msg")       as HTMLParagraphElement;

// ================================================================
//  SECTION 3: UTILITIES — CLOCK & ID GENERATION
// ================================================================

// CONCEPT: Functions with Return Type Annotations
// The `: string` after the parentheses tells TypeScript this function
// MUST return a string. If we forgot to return something, TypeScript
// would show an error (thanks to "noImplicitReturns" in tsconfig.json).

/**
 * Generates a unique ID by combining the current timestamp with a
 * random number. This is a simple technique (not crypto-safe, but fine for a local app).
 */
function generateId(): string {
  // Date.now() returns a number like 1706123456789 — milliseconds since 1970.
  // Math.random() gives a decimal like 0.7234... 
  // We convert both to strings and combine them.
  return `task_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Updates the live clock and date in the header every second.
 * This uses setInterval to run a function repeatedly.
 */
function startClock(): void {
  // CONCEPT: An inner function called immediately, then on each interval.
  const tick = (): void => {
    const now: Date = new Date(); // `Date` is a built-in TypeScript/JS type

    // CONCEPT: Conditional (Ternary Operator)
    // condition ? valueIfTrue : valueIfFalse
    // padStart ensures we get "09" instead of "9" for single-digit hours/minutes/seconds.
    const hours:   string = String(now.getHours()).padStart(2, "0");
    const minutes: string = String(now.getMinutes()).padStart(2, "0");
    const seconds: string = String(now.getSeconds()).padStart(2, "0");

    liveClock.textContent = `${hours}:${minutes}:${seconds}`;
    liveClock.setAttribute("datetime", now.toISOString());

    // CONCEPT: toLocaleDateString with options for formatted date strings
    const dateOptions: Intl.DateTimeFormatOptions = {
      weekday: "long",
      month:   "long",
      day:     "numeric",
    };
    liveDate.textContent = now.toLocaleDateString("en-US", dateOptions);
  };

  tick(); // Run once immediately so there's no 1-second blank delay
  clockIntervalId = window.setInterval(tick, 1000); // Then repeat every 1000ms
  console.log(`⏰ Clock started. Interval ID: ${clockIntervalId}`);
}

// ================================================================
//  SECTION 4: LOCAL STORAGE — PERSISTING STATE
// ================================================================

// CONCEPT: Local Storage
// localStorage is a browser API for storing KEY-VALUE pairs as strings.
// Since we store complex objects (Tasks), we must:
//   1. Convert to JSON string when SAVING:   JSON.stringify(data) → string
//   2. Convert back to JS object when LOADING: JSON.parse(string) → object
//
// IMPORTANT: localStorage.getItem() returns `string | null`.
// We MUST handle the `null` case before calling JSON.parse!

/**
 * Saves the current tasks array to localStorage.
 * Called every time tasks are added, edited, or deleted.
 */
function saveTasksToStorage(tasks: Task[]): void {
  // debugger; // 💡 LEARNING TIP: Uncomment this line, open DevTools, and step
  //           // through the code to see exactly what gets saved!
  const serialized: string = JSON.stringify(tasks);
  localStorage.setItem(LOCAL_STORAGE_KEY, serialized);

  // This log shows you what's being saved in the Console tab of DevTools.
  // Look for the "💾 Saved to localStorage" message!
  console.log(`💾 Saved to localStorage. Key: "${LOCAL_STORAGE_KEY}"`, tasks);
}

/**
 * Loads tasks from localStorage when the app starts.
 * Returns an empty array if nothing is stored yet.
 */
function loadTasksFromStorage(): Task[] {
  // Step 1: Get the raw string value. It might be null if never saved before.
  const raw: string | null = localStorage.getItem(LOCAL_STORAGE_KEY);

  // CONCEPT: Strict Null Check
  // Because `strict: true` is set in tsconfig, TypeScript FORCES us to handle
  // the null case. We can't just call JSON.parse(raw) because raw might be null!
  if (raw === null) {
    console.log("📦 localStorage: No saved tasks found. Starting fresh!");
    return []; // Return an empty array as a default
  }

  // Step 2: Now we know `raw` is a string. Parse it back into an array.
  // We use `as Task[]` because JSON.parse returns `any` — we assert the type.
  const parsed = JSON.parse(raw) as Task[];
  console.log(`📦 Loaded ${parsed.length} tasks from localStorage:`, parsed);
  return parsed;
}

// ================================================================
//  SECTION 5: TASK MANAGER — CORE CRUD LOGIC
// ================================================================

// CONCEPT: CRUD = Create, Read, Update, Delete
// These are the four basic operations for managing data.

/**
 * CREATE: Adds a new task to the tasks array.
 */
function addTask(text: string, priority: Priority): void {
  // CONCEPT: Conditional (if/else)
  // We validate input before doing anything — a good habit!
  const trimmedText: string = text.trim(); // .trim() removes whitespace from both ends
  if (trimmedText === "") {
    console.warn("⚠️ Tried to add an empty task. Ignoring.");
    return; // Early return — stop the function here
  }

  // CONCEPT: Creating an object that satisfies our `Task` interface.
  // TypeScript will ERROR if we forget a required field or use a wrong type!
  const newTask: Task = {
    id:        generateId(),
    text:      trimmedText,
    completed: false,       // New tasks always start as incomplete
    priority:  priority,    // This MUST be a Priority enum value
    createdAt: Date.now(),  // Timestamp in milliseconds
  };

  console.log("✅ Adding new task:", newTask);

  // CONCEPT: Spreading arrays
  // `[...currentTasks, newTask]` creates a NEW array with all existing tasks
  // PLUS the new task at the end. This is cleaner than .push() for React-style thinking.
  currentTasks = [...currentTasks, newTask];

  saveTasksToStorage(currentTasks);
  renderTaskList();
  updateStats();
  updateProgress();
}

/**
 * UPDATE: Toggles the completed status of a task.
 */
function toggleTaskComplete(taskId: string): void {
  // CONCEPT: Array.map()
  // .map() creates a NEW array by transforming each element.
  // We loop over every task; if the id matches, we flip its `completed` value.
  // The spread `...task` copies all properties, then we override just `completed`.
  currentTasks = currentTasks.map((task: Task): Task => {
    if (task.id === taskId) {
      const updatedTask: Task = {
        ...task,                         // Copy all existing properties
        completed: !task.completed,      // Flip the boolean (true→false, false→true)
      };
      console.log(`🔄 Toggled task "${updatedTask.text}" → completed: ${updatedTask.completed}`);
      return updatedTask;
    }
    return task; // Return unchanged for all other tasks
  });

  saveTasksToStorage(currentTasks);
  renderTaskList();
  updateStats();
  updateProgress();
}

/**
 * DELETE: Removes a task by its ID.
 */
function deleteTask(taskId: string): void {
  // CONCEPT: Array.filter()
  // .filter() creates a NEW array containing only elements that pass a test.
  // Here, we keep every task EXCEPT the one with the matching id.
  const taskToDelete = currentTasks.find((t) => t.id === taskId);
  console.log(`🗑️ Deleting task:`, taskToDelete);

  currentTasks = currentTasks.filter((task: Task): boolean => task.id !== taskId);

  saveTasksToStorage(currentTasks);
  renderTaskList();
  updateStats();
  updateProgress();
}

/**
 * DELETE: Removes all completed tasks at once.
 */
function clearCompletedTasks(): void {
  const completedCount: number = currentTasks.filter((t) => t.completed).length;
  console.log(`🧹 Clearing ${completedCount} completed tasks.`);

  // Keep only the tasks that are NOT completed
  currentTasks = currentTasks.filter((task: Task): boolean => !task.completed);

  saveTasksToStorage(currentTasks);
  renderTaskList();
  updateStats();
  updateProgress();
}

/**
 * Returns a filtered subset of tasks based on the current filter.
 */
function getFilteredTasks(): Task[] {
  // CONCEPT: switch-case statement
  // switch/case is a clean alternative to many `if/else if` blocks.
  // Each `case` checks if `currentFilter` matches a specific value.
  switch (currentFilter) {
    case FilterType.Active:
      return currentTasks.filter((task) => !task.completed);
    case FilterType.Completed:
      return currentTasks.filter((task) => task.completed);
    case FilterType.All:
    default:               // `default` runs if no case matches — good safety net!
      return currentTasks;
  }
}

// ================================================================
//  SECTION 6: DOM RENDERING — BUILDING THE TASK LIST
// ================================================================

/**
 * READ: Renders the current (filtered) task list to the DOM.
 * This is called after every state change — it's our "re-render" function.
 */
function renderTaskList(): void {
  const filtered: Task[] = getFilteredTasks();

  console.log(`🎨 Rendering ${filtered.length} tasks (filter: "${currentFilter}")`);

  // CONCEPT: Clearing existing DOM content
  // We clear the list FIRST, then re-add everything. This is a simple but
  // effective pattern. A more advanced approach would "diff" the changes.
  taskList.innerHTML = "";

  // CONCEPT: Handling empty states (if/else)
  if (filtered.length === 0) {
    // Create an empty-state element when there are no tasks to show
    const emptyEl = document.createElement("li");
    emptyEl.className = "task-empty";

    const message: string =
      currentFilter === FilterType.Completed ? "No completed tasks yet." :
      currentFilter === FilterType.Active    ? "All caught up! No active tasks." :
                                               "Add a task above to get started!";

    emptyEl.innerHTML = `
      <span class="task-empty-icon">✦</span>
      <p>${message}</p>
    `;
    taskList.appendChild(emptyEl);
    return; // Stop here — nothing else to render
  }

  // CONCEPT: Array.forEach() to loop and build DOM
  // forEach runs a function for EACH element in the array.
  // It's perfect when you want to do something with each item (like rendering)
  // but don't need to create a new array (that's what .map() is for).
  filtered.forEach((task: Task): void => {
    const li: HTMLLIElement = document.createElement("li");

    // Set CSS classes based on task state
    li.className = `task-item ${task.completed ? "completed" : ""}`;

    // CONCEPT: data-* attributes
    // We store the task ID in the DOM so we can retrieve it during events.
    // data-id is custom data; any string starting with "data-" is valid HTML5.
    li.setAttribute("data-id", task.id);
    li.setAttribute("data-priority", task.priority);

    // Build the inner HTML for each task row
    li.innerHTML = `
      <div class="task-checkbox" role="checkbox" aria-checked="${task.completed}" aria-label="Toggle task"></div>
      <span class="task-text">${escapeHTML(task.text)}</span>
      <span class="task-priority ${task.priority}" aria-label="Priority: ${task.priority}">${task.priority}</span>
      <button class="task-delete" data-action="delete" aria-label="Delete task" title="Delete task">×</button>
    `;

    taskList.appendChild(li);
  });
}

/**
 * Updates the statistics counters above the task list.
 */
function updateStats(): void {
  // CONCEPT: Array.filter() + .length for counting
  const total:  number = currentTasks.length;
  const done:   number = currentTasks.filter((t) => t.completed).length;
  const active: number = total - done; // Simple arithmetic — no need to filter again!

  // CONCEPT: Array.reduce() — THE most powerful array method.
  // reduce() "reduces" an array to a single value by accumulating results.
  // Here it's computing the same count as .filter().length for demonstration.
  // Syntax: array.reduce((accumulator, currentItem) => newAccumulator, initialValue)
  const doneViaReduce: number = currentTasks.reduce(
    (count: number, task: Task) => task.completed ? count + 1 : count,
    0 // Initial value of `count`
  );
  console.log(`📊 Stats — Total: ${total}, Active: ${active}, Done: ${done} (via reduce: ${doneViaReduce})`);

  statTotal.textContent  = String(total);
  statActive.textContent = String(active);
  statDone.textContent   = String(done);
}

/**
 * A simple HTML escaping function to prevent XSS (injection attacks).
 * Never render user input directly as HTML without sanitizing it!
 */
function escapeHTML(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ================================================================
//  SECTION 7: EVENTS & EVENT DELEGATION
// ================================================================

// CONCEPT: Event Delegation — A Smart Pattern
//
// NAIVE APPROACH (bad for dynamic lists):
//   For each task, add a click listener directly to it.
//   Problem: When we re-render the list, those listeners are GONE.
//   We'd have to add new listeners every time we render. Messy!
//
// EVENT DELEGATION (better):
//   Add ONE listener to the PARENT element (taskList).
//   When ANY child is clicked, the event "bubbles up" to the parent.
//   We then inspect `event.target` to figure out WHAT was clicked.
//   This works perfectly even for dynamically added elements!

/**
 * Sets up all event listeners for the task manager section.
 */
function initTaskManagerEvents(): void {

  // ── 1. Form Submit Event ──────────────────────────────────────
  // CONCEPT: Form 'submit' event
  // The form fires 'submit' when the Enter key is pressed OR the submit button clicked.
  // `event.preventDefault()` stops the browser's default behavior (page reload).
  taskForm.addEventListener("submit", (event: SubmitEvent): void => {
    event.preventDefault(); // MUST call this to stop page reload!
    console.log("📝 Form submitted! Reading input values...");

    // Read values from the form elements
    const text: string = taskInput.value;
    const priority: Priority = prioritySelect.value as Priority;
    // NOTE: We use `as Priority` because .value is always a string.
    // We trust it's valid because our <select> only has valid Priority options.

    addTask(text, priority);

    // Clear the input after adding — good UX!
    taskInput.value = "";
    taskInput.focus(); // Return focus to input for quick entry of next task
  });

  // ── 2. Event Delegation for the Task List ────────────────────
  // ONE listener on the parent `taskList` handles ALL clicks inside it.
  taskList.addEventListener("click", (event: MouseEvent): void => {
    // `event.target` is the EXACT element that was clicked.
    // We need to cast it appropriately. `Element` is the base type.
    const target = event.target as Element;

    // CONCEPT: .closest() method
    // No matter what was clicked (the text, the checkbox, the button),
    // .closest(".task-item") walks UP the DOM tree to find the nearest
    // ancestor (or self) matching the selector. This robustly finds the task row.
    const taskItem = target.closest(".task-item") as HTMLLIElement | null;

    // If the click wasn't inside a task item, do nothing.
    if (!taskItem) return;

    // Get the task ID from the data attribute we set during rendering
    const taskId: string | undefined = taskItem.dataset["id"];
    if (!taskId) return; // Guard clause — TypeScript says dataset values might be undefined

    // Check if the delete button was clicked (it has data-action="delete")
    const deleteBtn = target.closest("[data-action='delete']");

    if (deleteBtn) {
      // DELETE ACTION
      event.stopPropagation(); // Prevent the toggle from also firing
      deleteTask(taskId);
    } else {
      // TOGGLE COMPLETE ACTION (clicking anywhere else on the task)
      toggleTaskComplete(taskId);
    }
  });

  // ── 3. Filter Bar — Event Delegation ─────────────────────────
  filterBar.addEventListener("click", (event: MouseEvent): void => {
    const target = event.target as HTMLElement;
    const filterBtn = target.closest(".filter-btn") as HTMLButtonElement | null;
    if (!filterBtn) return;

    // Read the data-filter attribute from the clicked button
    const filter: string | undefined = filterBtn.dataset["filter"];
    if (!filter) return;

    // Update the current filter state
    currentFilter = filter as FilterType; // Type assertion — we know it's a FilterType
    console.log(`🔍 Filter changed to: "${currentFilter}"`);

    // Update active button styling
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.classList.remove("active");
    });
    filterBtn.classList.add("active");

    renderTaskList();
  });

  // ── 4. Clear Completed Button ────────────────────────────────
  btnClearCompleted.addEventListener("click", (): void => {
    clearCompletedTasks();
  });
}

// ================================================================
//  SECTION 8: ASYNC/AWAIT & FETCH API — WEATHER WIDGET
// ================================================================

// CONCEPT: Asynchronous Code with async/await
//
// JavaScript is single-threaded — it can only do one thing at a time.
// But fetching data from the internet takes time (100ms to seconds).
// We DON'T want to freeze the entire app while waiting!
//
// `async` functions return a `Promise` — a guarantee that a value will
// arrive in the future. `await` pauses execution INSIDE the async function
// until the Promise resolves, without blocking the rest of the app.
//
// try/catch/finally is ESSENTIAL for async code:
//   try     → attempt the risky operation
//   catch   → handle any error gracefully (network down, API error, etc.)
//   finally → ALWAYS runs, even if there was an error (great for cleanup!)

// We're using the free Open-Meteo API, which requires no API key!
// It uses a 2-step process: 1) Get coordinates for a city name, 2) Get weather for those coords.

// Free Geocoding API (converts city names to lat/lng)
const GEO_API_URL = "https://geocoding-api.open-meteo.com/v1/search";
// Free Weather API (gets weather for lat/lng)
const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast";

// WMO Weather Interpretation Codes → Human readable text + emoji
// Full list: https://open-meteo.com/en/docs#weathervariables
const WMO_CODES: Record<number, { description: string; icon: string }> = {
  0:  { description: "clear sky",            icon: "☀️" },
  1:  { description: "mainly clear",         icon: "🌤️" },
  2:  { description: "partly cloudy",        icon: "⛅" },
  3:  { description: "overcast",             icon: "☁️" },
  45: { description: "foggy",                icon: "🌫️" },
  48: { description: "depositing rime fog",  icon: "🌫️" },
  51: { description: "light drizzle",        icon: "🌦️" },
  53: { description: "moderate drizzle",     icon: "🌧️" },
  61: { description: "slight rain",          icon: "🌧️" },
  63: { description: "moderate rain",        icon: "🌧️" },
  65: { description: "heavy rain",           icon: "🌧️" },
  71: { description: "slight snow",          icon: "🌨️" },
  73: { description: "moderate snow",        icon: "❄️" },
  75: { description: "heavy snow",           icon: "❄️" },
  80: { description: "slight rain showers",  icon: "🌦️" },
  81: { description: "moderate rain showers",icon: "🌦️" },
  95: { description: "thunderstorm",         icon: "⛈️" },
};

// Helper to show/hide weather display states
function setWeatherState(state: "loading" | "error" | "data", errorMessage?: string): void {
  // CONCEPT: forEach loop on NodeList to toggle visibility
  [weatherLoading, weatherError, weatherData].forEach((el) => el.classList.add("hidden"));

  // CONCEPT: switch-case
  switch (state) {
    case "loading":
      weatherLoading.classList.remove("hidden");
      break;
    case "error":
      weatherError.classList.remove("hidden");
      weatherErrorMsg.textContent = errorMessage ?? "An unknown error occurred.";
      break;
    case "data":
      weatherData.classList.remove("hidden");
      break;
  }
}

/**
 * Fetches weather data for a given city using the Open-Meteo API.
 * This is an `async` function — it will return a Promise<void>.
 */
async function fetchWeather(city: string): Promise<void> {
  console.group(`🌤️ fetchWeather("${city}")`); // console.group makes related logs collapsible!
  console.log("Step 1: Starting weather fetch sequence...");

  // Show spinner, hide other states
  setWeatherState("loading");
  btnRefreshWeather.classList.add("spinning");

  try {
    // ── STEP 1: Geocode the city name to get coordinates ──────
    console.log("Step 2: Geocoding city name → coordinates...");

    // debugger; // 💡 LEARNING TIP: Uncomment to pause here and inspect the URL!

    const geoUrl = `${GEO_API_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    console.log("  Geocoding URL:", geoUrl);

    // `fetch()` returns a Promise<Response>. We `await` it to get the Response object.
    const geoResponse: Response = await fetch(geoUrl);

    // CONCEPT: Checking HTTP status codes
    // A successful HTTP response has status 200–299. `ok` is a boolean shorthand.
    // Even a "404 not found" from the API is a SUCCESSFUL fetch (we got a response).
    // Only network failures throw an error automatically.
    if (!geoResponse.ok) {
      throw new Error(`Geocoding request failed. HTTP Status: ${geoResponse.status}`);
    }

    // `.json()` parses the response body as JSON. It's also async, so we await it.
    // `as any` is used here because the API shape doesn't match our interfaces.
    const geoData = await geoResponse.json() as { results?: Array<{ name: string; latitude: number; longitude: number }> };

    console.log("  Geocoding API response:", geoData);

    // Check if the API found any results for our city
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error(`City "${city}" not found. Please try a different name.`);
    }

    const location = geoData.results[0]!; // We know index 0 exists from the check above
    console.log(`  ✅ Found: ${location.name} (lat: ${location.latitude}, lng: ${location.longitude})`);

    // ── STEP 2: Fetch weather data using the coordinates ──────
    console.log("Step 3: Fetching weather data for coordinates...");

    const weatherUrl = `${WEATHER_API_URL}?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&wind_speed_unit=kmh&temperature_unit=celsius`;
    console.log("  Weather URL:", weatherUrl);

    const weatherResponse: Response = await fetch(weatherUrl);

    if (!weatherResponse.ok) {
      throw new Error(`Weather request failed. HTTP Status: ${weatherResponse.status}`);
    }

    const rawWeatherData = await weatherResponse.json() as {
      current: {
        temperature_2m: number;
        apparent_temperature: number;
        relative_humidity_2m: number;
        wind_speed_10m: number;
        weather_code: number;
      }
    };

    console.log("  Raw weather API response:", rawWeatherData);

    // ── STEP 3: Transform raw API data into our `WeatherData` interface ──
    const wmoInfo = WMO_CODES[rawWeatherData.current.weather_code] ??
      { description: "unknown conditions", icon: "🌡️" };

    const processedWeather: WeatherData = {
      city:        location.name,
      temp:        Math.round(rawWeatherData.current.temperature_2m),
      feelsLike:   Math.round(rawWeatherData.current.apparent_temperature),
      humidity:    rawWeatherData.current.relative_humidity_2m,
      windSpeed:   Math.round(rawWeatherData.current.wind_speed_10m),
      description: wmoInfo.description,
      icon:        wmoInfo.icon,
    };

    console.log("  ✅ Processed weather data:", processedWeather);

    // ── STEP 4: Update the DOM with the processed data ────────
    displayWeather(processedWeather);

  } catch (error: unknown) {
    // CONCEPT: Error Handling in try/catch
    // `error` is typed as `unknown` in strict TypeScript — we must check
    // what kind of error it is before using it.
    // The most common pattern: check if it's an instance of the `Error` class.
    const message: string =
      error instanceof Error ? error.message : "An unexpected error occurred.";

    console.error("❌ fetchWeather failed:", error);
    setWeatherState("error", message);

  } finally {
    // CONCEPT: finally block
    // This ALWAYS runs — whether the try succeeded OR the catch ran.
    // Perfect for cleanup operations like hiding a spinner.
    btnRefreshWeather.classList.remove("spinning");
    console.log("Step 4 (finally): Fetch sequence complete. Spinner stopped.");
    console.groupEnd(); // Close the console.group we opened at the start
  }
}

/**
 * Renders weather data to the DOM.
 */
function displayWeather(data: WeatherData): void {
  weatherIcon.textContent    = data.icon;
  weatherTemp.textContent    = `${data.temp}°C`;
  weatherFeels.textContent   = `Feels like ${data.feelsLike}°C`;
  weatherCity.textContent    = data.city;
  weatherDesc.textContent    = data.description;
  weatherHumidity.textContent = `💧 ${data.humidity}%`;
  weatherWind.textContent    = `💨 ${data.windSpeed} km/h`;

  setWeatherState("data");
}

/**
 * Sets up event listeners for the weather widget.
 */
function initWeatherEvents(): void {
  // Fetch weather for the default city on app load
  fetchWeather(DEFAULT_CITY);

  cityForm.addEventListener("submit", (event: SubmitEvent): void => {
    event.preventDefault();
    const city: string = cityInput.value.trim();
    if (city !== "") {
      currentCity = city;
      fetchWeather(currentCity);
      cityInput.value = "";
    }
  });

  btnRefreshWeather.addEventListener("click", (): void => {
    fetchWeather(currentCity);
  });
}

// ================================================================
//  SECTION 9: ASYNC/AWAIT & FETCH API — QUOTE WIDGET
// ================================================================

/**
 * Fetches a random inspirational quote from the Quotable API.
 * Another `async` function to practice the pattern!
 */
async function fetchQuote(): Promise<void> {
  console.group("💬 fetchQuote()");

  // Show loading, hide quote
  quoteLoading.classList.remove("hidden");
  quoteDataEl.classList.add("hidden");
  btnNewQuote.classList.add("spinning");

  try {
    console.log("Fetching random quote from API...");

    // The Quotable API returns a random quote each call
    const response: Response = await fetch("https://api.quotable.io/random?maxLength=180");

    if (!response.ok) {
      throw new Error(`Quote API request failed. Status: ${response.status}`);
    }

    const data = await response.json() as QuoteAPIResponse;
    console.log("✅ Quote received:", data);

    // Update the DOM with the quote data
    quoteText.textContent   = data.content;
    quoteAuthor.textContent = `— ${data.author}`;

    quoteLoading.classList.add("hidden");
    quoteDataEl.classList.remove("hidden");

    // Add a small fade-in animation by toggling a class
    quoteDataEl.style.animation = "none";
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    quoteDataEl.offsetHeight; // Trigger reflow to restart animation
    quoteDataEl.style.animation = "";

  } catch (error: unknown) {
    // Fallback quote if the API fails — always have a plan B!
    console.warn("⚠️ Quote API failed. Using fallback quote.", error);
    quoteText.textContent   = "The secret of getting ahead is getting started.";
    quoteAuthor.textContent = "— Mark Twain";

    quoteLoading.classList.add("hidden");
    quoteDataEl.classList.remove("hidden");
  } finally {
    btnNewQuote.classList.remove("spinning");
    console.groupEnd();
  }
}

function initQuoteEvents(): void {
  fetchQuote(); // Fetch immediately on load

  btnNewQuote.addEventListener("click", (): void => {
    fetchQuote();
  });
}

// ================================================================
//  SECTION 10: PROGRESS RING WIDGET
// ================================================================

/**
 * Updates the circular SVG progress ring and motivational message.
 * This uses geometry to calculate the ring's stroke offset.
 */
function updateProgress(): void {
  const total:     number = currentTasks.length;
  const completed: number = currentTasks.filter((t) => t.completed).length;

  // CONCEPT: Conditional (ternary) for percentage calculation
  // Avoid dividing by zero when there are no tasks!
  const percent: number = total > 0 ? Math.round((completed / total) * 100) : 0;

  console.log(`📈 Progress update: ${completed}/${total} (${percent}%)`);

  // SVG Circle progress math:
  // circumference = 2 * π * radius = 2 * 3.14159 * 50 ≈ 314.16
  // dashoffset = circumference * (1 - percent/100)
  // dashoffset = 0      → full circle (100% complete)
  // dashoffset = 314.16 → no circle (0% complete)
  const circumference: number = 314.16;
  const offset: number = circumference - (percent / 100) * circumference;

  progressRingFill.style.strokeDashoffset = String(offset);
  progressPercent.textContent = `${percent}%`;

  // CONCEPT: Chained conditionals for dynamic messages
  // Change the ring color and message based on progress level
  if (total === 0) {
    progressRingFill.style.stroke = "var(--ink-faint)";
    progressMsg.textContent = "Add some tasks to get started!";
  } else if (percent === 100) {
    progressRingFill.style.stroke = "var(--success)";
    progressMsg.textContent = "🎉 Outstanding! You've completed everything!";
  } else if (percent >= 75) {
    progressRingFill.style.stroke = "var(--success)";
    progressMsg.textContent = "Almost there! Keep the momentum going.";
  } else if (percent >= 50) {
    progressRingFill.style.stroke = "var(--accent-gold)";
    progressMsg.textContent = "Great progress! You're past the halfway point.";
  } else if (percent > 0) {
    progressRingFill.style.stroke = "var(--accent)";
    progressMsg.textContent = "Good start! Keep chipping away at your list.";
  } else {
    progressRingFill.style.stroke = "var(--accent)";
    progressMsg.textContent = "Tasks are ready — start ticking them off!";
  }
}

// ================================================================
//  SECTION 11: APP INITIALIZATION — PUTTING IT ALL TOGETHER
// ================================================================

/**
 * The main initialization function. This is called once when the
 * page loads. It kicks off every other part of the app.
 */
function initApp(): void {
  console.log("🚀 Focus Dashboard — Initializing...");
  console.log("📖 Open DevTools (F12) → Console to follow the data flow!");
  console.log("🗺️  Open DevTools → Sources → src/app.ts for TypeScript source maps!");

  // ── 1. Start the live clock ───────────────────────────────────
  startClock();

  // ── 2. Load persisted tasks from localStorage ─────────────────
  // This is called BEFORE rendering so we have data to show!
  currentTasks = loadTasksFromStorage();

  // ── 3. Render initial task list and stats ─────────────────────
  renderTaskList();
  updateStats();
  updateProgress();

  // ── 4. Wire up all event listeners ───────────────────────────
  initTaskManagerEvents();
  initWeatherEvents();
  initQuoteEvents();

  console.log("✅ Initialization complete! App is ready.");
  console.log("💡 TIP: Type `currentTasks` in the console to inspect the task array!");
}

// ================================================================
//  ENTRY POINT — Start the App
// ================================================================

// CONCEPT: DOMContentLoaded Event
// We listen for 'DOMContentLoaded' to ensure the HTML is fully parsed
// before our script tries to find elements like `document.getElementById`.
//
// In this project, the <script> tag is at the BOTTOM of the HTML body,
// so the DOM is already ready by the time this script runs. But listening
// for DOMContentLoaded is the safest and most explicit pattern.
document.addEventListener("DOMContentLoaded", (): void => {
  initApp();
});
