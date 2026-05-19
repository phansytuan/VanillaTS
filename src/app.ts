// ================================================================
//  FOCUS — Personal Productivity Dashboard
//  src/app.ts — Main Application Logic
// ================================================================

// ── Types ────────────────────────────────────────────────────────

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

interface Task {
  id:        string;
  text:      string;
  completed: boolean;
  priority:  Priority;
  createdAt: number;
}

interface WeatherData {
  city:        string;
  temp:        number;
  feelsLike:   number;
  humidity:    number;
  windSpeed:   number;
  description: string;
  icon:        string;
}

interface QuoteAPIResponse {
  content: string;
  author:  string;
}

// ── Constants & State ─────────────────────────────────────────────

const LOCAL_STORAGE_KEY = "focus_tasks_v1";
const DEFAULT_CITY      = "Hanoi";

let currentTasks:    Task[]     = [];
let currentFilter:   FilterType = FilterType.All;
let currentCity:     string     = DEFAULT_CITY;
let clockIntervalId: number     = 0;

// ── DOM References ────────────────────────────────────────────────

const liveClock  = document.getElementById("live-clock")  as HTMLTimeElement;
const liveDate   = document.getElementById("live-date")   as HTMLSpanElement;

const taskForm          = document.getElementById("task-form")           as HTMLFormElement;
const taskInput         = document.getElementById("task-input")          as HTMLInputElement;
const prioritySelect    = document.getElementById("priority-select")     as HTMLSelectElement;
const taskList          = document.getElementById("task-list")           as HTMLUListElement;
const filterBar         = document.getElementById("filter-bar")          as HTMLDivElement;
const btnClearCompleted = document.getElementById("btn-clear-completed") as HTMLButtonElement;

const statTotal  = document.querySelector("#stat-total .stat-number")  as HTMLSpanElement;
const statActive = document.querySelector("#stat-active .stat-number") as HTMLSpanElement;
const statDone   = document.querySelector("#stat-done .stat-number")   as HTMLSpanElement;

const cityForm          = document.getElementById("city-form")           as HTMLFormElement;
const cityInput         = document.getElementById("city-input")          as HTMLInputElement;
const btnRefreshWeather = document.getElementById("btn-refresh-weather") as HTMLButtonElement;
const weatherLoading    = document.getElementById("weather-loading")     as HTMLDivElement;
const weatherError      = document.getElementById("weather-error")       as HTMLDivElement;
const weatherErrorMsg   = document.getElementById("weather-error-msg")   as HTMLParagraphElement;
const weatherDataEl     = document.getElementById("weather-data")        as HTMLDivElement;
const weatherIcon       = document.getElementById("weather-icon")        as HTMLSpanElement;
const weatherTemp       = document.getElementById("weather-temp")        as HTMLSpanElement;
const weatherFeels      = document.getElementById("weather-feels")       as HTMLSpanElement;
const weatherCity       = document.getElementById("weather-city")        as HTMLParagraphElement;
const weatherDesc       = document.getElementById("weather-desc")        as HTMLParagraphElement;
const weatherHumidity   = document.getElementById("weather-humidity")    as HTMLSpanElement;
const weatherWind       = document.getElementById("weather-wind")        as HTMLSpanElement;

const btnNewQuote  = document.getElementById("btn-new-quote")  as HTMLButtonElement;
const quoteLoading = document.getElementById("quote-loading")  as HTMLDivElement;
const quoteDataEl  = document.getElementById("quote-data")     as HTMLDivElement;
const quoteText    = document.getElementById("quote-text")     as HTMLQuoteElement;
const quoteAuthor  = document.getElementById("quote-author")   as HTMLElement;

const progressRingFill = document.getElementById("progress-ring-fill") as unknown as SVGCircleElement;
const progressPercent  = document.getElementById("progress-percent")   as HTMLSpanElement;
const progressMsg      = document.getElementById("progress-msg")       as HTMLParagraphElement;

// ── Utilities ─────────────────────────────────────────────────────

function generateId(): string {
  return `task_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function escapeHTML(str: string): string {
  return str
      .replace(/&/g,  "&amp;")
      .replace(/</g,  "&lt;")
      .replace(/>/g,  "&gt;")
      .replace(/"/g,  "&quot;");
}

// ── Clock ─────────────────────────────────────────────────────────

function startClock(): void {
  const tick = (): void => {
    const now = new Date();
    const hh  = String(now.getHours()).padStart(2, "0");
    const mm  = String(now.getMinutes()).padStart(2, "0");
    const ss  = String(now.getSeconds()).padStart(2, "0");

    liveClock.textContent = `${hh}:${mm}:${ss}`;
    liveClock.setAttribute("datetime", now.toISOString());
    liveDate.textContent = now.toLocaleDateString("en-US", {
      weekday: "long",
      month:   "long",
      day:     "numeric",
    });
  };

  tick();
  clockIntervalId = window.setInterval(tick, 1000);
}

// ── Storage ───────────────────────────────────────────────────────

function saveTasksToStorage(tasks: Task[]): void {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasksFromStorage(): Task[] {
  const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (raw === null) return [];
  return JSON.parse(raw) as Task[];
}

// ── Task CRUD ─────────────────────────────────────────────────────

function addTask(text: string, priority: Priority): void {
  const trimmed = text.trim();
  if (trimmed === "") return;

  const newTask: Task = {
    id:        generateId(),
    text:      trimmed,
    completed: false,
    priority,
    createdAt: Date.now(),
  };

  currentTasks = [...currentTasks, newTask];
  persistAndRender();
}

function toggleTaskComplete(taskId: string): void {
  currentTasks = currentTasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
  );
  persistAndRender();
}

function deleteTask(taskId: string): void {
  currentTasks = currentTasks.filter((task) => task.id !== taskId);
  persistAndRender();
}

function clearCompletedTasks(): void {
  currentTasks = currentTasks.filter((task) => !task.completed);
  persistAndRender();
}

function persistAndRender(): void {
  saveTasksToStorage(currentTasks);
  renderTaskList();
  updateStats();
  updateProgress();
}

// ── Task Rendering ────────────────────────────────────────────────

function getFilteredTasks(): Task[] {
  switch (currentFilter) {
    case FilterType.Active:    return currentTasks.filter((t) => !t.completed);
    case FilterType.Completed: return currentTasks.filter((t) =>  t.completed);
    default:                   return currentTasks;
  }
}

function renderTaskList(): void {
  const filtered = getFilteredTasks();
  taskList.innerHTML = "";

  if (filtered.length === 0) {
    const emptyEl = document.createElement("li");
    emptyEl.className = "task-empty";
    const message =
        currentFilter === FilterType.Completed ? "No completed tasks yet."         :
            currentFilter === FilterType.Active    ? "All caught up! No active tasks." :
                "Add a task above to get started!";
    emptyEl.innerHTML = `
      <span class="task-empty-icon">✦</span>
      <p>${message}</p>
    `;
    taskList.appendChild(emptyEl);
    return;
  }

  filtered.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;
    li.setAttribute("data-id", task.id);
    li.setAttribute("data-priority", task.priority);
    li.innerHTML = `
      <div class="task-checkbox" role="checkbox" aria-checked="${task.completed}" aria-label="Toggle task"></div>
      <span class="task-text">${escapeHTML(task.text)}</span>
      <span class="task-priority ${task.priority}" aria-label="Priority: ${task.priority}">${task.priority}</span>
      <button class="task-delete" data-action="delete" aria-label="Delete task" title="Delete task">×</button>
    `;
    taskList.appendChild(li);
  });
}

function updateStats(): void {
  const total  = currentTasks.length;
  const done   = currentTasks.filter((t) => t.completed).length;
  const active = total - done;

  statTotal.textContent  = String(total);
  statActive.textContent = String(active);
  statDone.textContent   = String(done);
}

// ── Task Events ───────────────────────────────────────────────────

function initTaskManagerEvents(): void {
  taskForm.addEventListener("submit", (event: SubmitEvent): void => {
    event.preventDefault();
    addTask(taskInput.value, prioritySelect.value as Priority);
    taskInput.value = "";
    taskInput.focus();
  });

  taskList.addEventListener("click", (event: MouseEvent): void => {
    const target   = event.target as Element;
    const taskItem = target.closest(".task-item") as HTMLLIElement | null;
    if (!taskItem) return;

    const taskId = taskItem.dataset["id"];
    if (!taskId) return;

    if (target.closest("[data-action='delete']")) {
      event.stopPropagation();
      deleteTask(taskId);
    } else {
      toggleTaskComplete(taskId);
    }
  });

  filterBar.addEventListener("click", (event: MouseEvent): void => {
    const filterBtn = (event.target as Element).closest(".filter-btn") as HTMLButtonElement | null;
    if (!filterBtn) return;

    const filter = filterBtn.dataset["filter"];
    if (!filter) return;

    currentFilter = filter as FilterType;
    document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
    filterBtn.classList.add("active");
    renderTaskList();
  });

  btnClearCompleted.addEventListener("click", clearCompletedTasks);
}

// ── Weather ───────────────────────────────────────────────────────

const GEO_API_URL     = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast";

const WMO_CODES: Record<number, { description: string; icon: string }> = {
  0:  { description: "clear sky",             icon: "☀️"  },
  1:  { description: "mainly clear",          icon: "🌤️" },
  2:  { description: "partly cloudy",         icon: "⛅"  },
  3:  { description: "overcast",              icon: "☁️"  },
  45: { description: "foggy",                 icon: "🌫️" },
  48: { description: "depositing rime fog",   icon: "🌫️" },
  51: { description: "light drizzle",         icon: "🌦️" },
  53: { description: "moderate drizzle",      icon: "🌧️" },
  61: { description: "slight rain",           icon: "🌧️" },
  63: { description: "moderate rain",         icon: "🌧️" },
  65: { description: "heavy rain",            icon: "🌧️" },
  71: { description: "slight snow",           icon: "🌨️" },
  73: { description: "moderate snow",         icon: "❄️"  },
  75: { description: "heavy snow",            icon: "❄️"  },
  80: { description: "slight rain showers",   icon: "🌦️" },
  81: { description: "moderate rain showers", icon: "🌦️" },
  95: { description: "thunderstorm",          icon: "⛈️" },
};

function setWeatherState(state: "loading" | "error" | "data", errorMessage?: string): void {
  [weatherLoading, weatherError, weatherDataEl].forEach((el) => el.classList.add("hidden"));
  switch (state) {
    case "loading": weatherLoading.classList.remove("hidden"); break;
    case "error":
      weatherError.classList.remove("hidden");
      weatherErrorMsg.textContent = errorMessage ?? "An unknown error occurred.";
      break;
    case "data": weatherDataEl.classList.remove("hidden"); break;
  }
}

async function fetchWeather(city: string): Promise<void> {
  setWeatherState("loading");
  btnRefreshWeather.classList.add("spinning");

  try {
    const geoUrl = `${GEO_API_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    const geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok) throw new Error(`Geocoding failed. HTTP ${geoResponse.status}`);

    const geoData = await geoResponse.json() as {
      results?: Array<{ name: string; latitude: number; longitude: number }>;
    };

    if (!geoData.results?.length) {
      throw new Error(`City "${city}" not found. Please try a different name.`);
    }

    const location = geoData.results[0]!;

    const weatherUrl = `${WEATHER_API_URL}?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&wind_speed_unit=kmh&temperature_unit=celsius`;
    const weatherResponse = await fetch(weatherUrl);
    if (!weatherResponse.ok) throw new Error(`Weather fetch failed. HTTP ${weatherResponse.status}`);

    const raw = await weatherResponse.json() as {
      current: {
        temperature_2m:       number;
        apparent_temperature: number;
        relative_humidity_2m: number;
        wind_speed_10m:       number;
        weather_code:         number;
      };
    };

    const wmo = WMO_CODES[raw.current.weather_code] ?? { description: "unknown conditions", icon: "🌡️" };

    displayWeather({
      city:        location.name,
      temp:        Math.round(raw.current.temperature_2m),
      feelsLike:   Math.round(raw.current.apparent_temperature),
      humidity:    raw.current.relative_humidity_2m,
      windSpeed:   Math.round(raw.current.wind_speed_10m),
      description: wmo.description,
      icon:        wmo.icon,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "An unexpected error occurred.";
    setWeatherState("error", message);
  } finally {
    btnRefreshWeather.classList.remove("spinning");
  }
}

function displayWeather(data: WeatherData): void {
  weatherIcon.textContent     = data.icon;
  weatherTemp.textContent     = `${data.temp}°C`;
  weatherFeels.textContent    = `Feels like ${data.feelsLike}°C`;
  weatherCity.textContent     = data.city;
  weatherDesc.textContent     = data.description;
  weatherHumidity.textContent = `💧 ${data.humidity}%`;
  weatherWind.textContent     = `💨 ${data.windSpeed} km/h`;
  setWeatherState("data");
}

function initWeatherEvents(): void {
  fetchWeather(DEFAULT_CITY);

  cityForm.addEventListener("submit", (event: SubmitEvent): void => {
    event.preventDefault();
    const city = cityInput.value.trim();
    if (city) {
      currentCity = city;
      fetchWeather(currentCity);
      cityInput.value = "";
    }
  });

  btnRefreshWeather.addEventListener("click", () => fetchWeather(currentCity));
}

// ── Quote ─────────────────────────────────────────────────────────

async function fetchQuote(): Promise<void> {
  quoteLoading.classList.remove("hidden");
  quoteDataEl.classList.add("hidden");
  btnNewQuote.classList.add("spinning");

  try {
    const response = await fetch("https://api.quotable.io/random?maxLength=180");
    if (!response.ok) throw new Error(`Quote API failed. Status: ${response.status}`);

    const data = await response.json() as QuoteAPIResponse;
    quoteText.textContent   = data.content;
    quoteAuthor.textContent = `— ${data.author}`;
  } catch {
    quoteText.textContent   = "The secret of getting ahead is getting started.";
    quoteAuthor.textContent = "— Mark Twain";
  } finally {
    quoteLoading.classList.add("hidden");
    quoteDataEl.classList.remove("hidden");

    // Restart fade-in animation
    quoteDataEl.style.animation = "none";
    void quoteDataEl.offsetHeight;
    quoteDataEl.style.animation = "";

    btnNewQuote.classList.remove("spinning");
  }
}

function initQuoteEvents(): void {
  fetchQuote();
  btnNewQuote.addEventListener("click", fetchQuote);
}

// ── Progress ──────────────────────────────────────────────────────

function updateProgress(): void {
  const total     = currentTasks.length;
  const completed = currentTasks.filter((t) => t.completed).length;
  const percent   = total > 0 ? Math.round((completed / total) * 100) : 0;

  const circumference = 314.16;
  progressRingFill.style.strokeDashoffset = String(circumference - (percent / 100) * circumference);
  progressPercent.textContent = `${percent}%`;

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

// ── Init ──────────────────────────────────────────────────────────

function initApp(): void {
  startClock();
  currentTasks = loadTasksFromStorage();
  renderTaskList();
  updateStats();
  updateProgress();
  initTaskManagerEvents();
  initWeatherEvents();
  initQuoteEvents();
}

document.addEventListener("DOMContentLoaded", initApp);