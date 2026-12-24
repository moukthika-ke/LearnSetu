
/* =====================================================
   LEARNSETU
   Complete JavaScript Functionality
===================================================== */


/* =====================================================
   1. DEFAULT DATA AND LOCAL STORAGE
===================================================== */

// Get saved data from browser
function getSavedData(key, defaultValue) {
    const saved = localStorage.getItem(key);

    if (saved === null) {
        return defaultValue;
    }

    try {
        return JSON.parse(saved);
    } catch (error) {
        console.error("Could not read saved data:", error);
        return defaultValue;
    }
}

// Save data in browser
function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}


// Default student projects
let projects = getSavedData("learnsetu_projects", [
    {
        id: 1,
        title: "Smart Plant Monitoring",
        description: "An IoT project that monitors plant conditions using sensors.",
        category: "IoT & Electronics",
        status: "In progress"
    },
    {
        id: 2,
        title: "Student Portfolio Website",
        description: "A personal website to showcase skills and projects.",
        category: "Web Development",
        status: "Submitted"
    },
    {
        id: 3,
        title: "LED Automation System",
        description: "Controlling LEDs using an ESP8266 development board.",
        category: "IoT & Electronics",
        status: "Approved"
    }
]);


// Default feedback
let feedbacks = getSavedData("learnsetu_feedback", [
    {
        project: "LED Automation System",
        topic: "Technical approach",
        message: "How can I improve the circuit design?",
        response: "Your approach is good. Add a clear circuit diagram and explain the GPIO connections.",
        status: "Responded"
    }
]);


// Default skills
let skills = getSavedData("learnsetu_skills", [
    {
        name: "HTML Fundamentals",
        description: "Understanding webpage structure and semantic elements.",
        icon: "⌘"
    },
    {
        name: "CSS Styling",
        description: "Creating layouts, colors and responsive interfaces.",
        icon: "◈"
    },
    {
        name: "JavaScript Basics",
        description: "Working with variables, functions and events.",
        icon: "JS"
    },
    {
        name: "ESP8266 Basics",
        description: "Understanding GPIO pins and basic IoT programming.",
        icon: "⚡"
    }
]);


// Default resources
let resources = [
    {
        id: 1,
        title: "HTML Learning Guide",
        description: "Learn webpage structure, elements and forms.",
        category: "Web Development",
        icon: "⌘"
    },
    {
        id: 2,
        title: "CSS Reference Notes",
        description: "Learn styling, layouts, Flexbox and Grid.",
        category: "Web Development",
        icon: "◈"
    },
    {
        id: 3,
        title: "JavaScript Fundamentals",
        description: "Understand variables, functions and events.",
        category: "Programming",
        icon: "JS"
    },
    {
        id: 4,
        title: "ESP8266 Programming",
        description: "Explore GPIO, Wi-Fi and Arduino IDE programming.",
        category: "IoT",
        icon: "⚡"
    },
    {
        id: 5,
        title: "Sensor Interfacing",
        description: "Learn how sensors communicate with microcontrollers.",
        category: "Electronics",
        icon: "◉"
    },
    {
        id: 6,
        title: "Project Documentation",
        description: "Learn how to explain and present your projects.",
        category: "Projects",
        icon: "▤"
    }
];

let savedResources = getSavedData("learnsetu_resources", []);


// Student profile
let profile = getSavedData("learnsetu_profile", {
    name: "Ananya Sharma",
    email: "ananya@example.com",
    institution: "LearnSetu Demo College",
    course: "Electronics & Communication",
    about: "Curious learner exploring electronics, coding and practical projects."
});


// Theme preference
let darkMode = getSavedData("learnsetu_darkmode", false);

if (darkMode) {
    document.body.classList.add("dark");
}


/* =====================================================
   2. COMMON FUNCTIONS
===================================================== */

// Select an HTML element
function $(selector) {
    return document.querySelector(selector);
}

// Select multiple HTML elements
function $$(selector) {
    return document.querySelectorAll(selector);
}

// Show notification
let toastTimer;

function showToast(message) {
    const toast = $("#toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


// Convert text into initials
function getInitials(name) {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(word => word[0])
        .join("")
        .toUpperCase();
}


// Generate unique IDs
function generateId() {
    return Date.now() + Math.floor(Math.random() * 1000);
}


// Escape user text before displaying it as HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}


/* =====================================================
   3. PAGE NAVIGATION
===================================================== */

function showPage(pageName) {

    // Hide all pages
    $$(".page").forEach(page => {
        page.classList.remove("active");
    });

    // Display selected page
    const selectedPage = $("#page-" + pageName);

    if (!selectedPage) {
        return;
    }

    selectedPage.classList.add("active");

    // Update active sidebar button
    $$(".nav-link").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    // Update breadcrumb
    $("#breadcrumbCurrent").textContent =
        pageName === "labs"
            ? "Virtual Labs"
            : pageName.charAt(0).toUpperCase() + pageName.slice(1);

    // Close mobile sidebar
    $("#sidebar").classList.remove("open");

    // Refresh relevant page data
    if (pageName === "dashboard") {
        renderDashboard();
    }

    if (pageName === "projects") {
        renderProjects();
    }

    if (pageName === "mentor") {
        updateFeedbackProjects();
        renderFeedback();
    }

    if (pageName === "faculty") {
        renderFaculty();
    }

    if (pageName === "passport") {
        renderSkills();
    }

    if (pageName === "labs") {
        renderExperimentList();
    }

    if (pageName === "offline") {
        renderResources();
    }

    if (pageName === "profile") {
        renderProfile();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Navigation buttons
$$("[data-page]").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.page);
    });
});


/* =====================================================
   4. DASHBOARD
===================================================== */

function renderDashboard() {

    // Update student name
    const firstName = profile.name.split(" ")[0];

    $("#welcomeName").textContent = firstName;

    // Update statistics
    $("#statProjects").textContent = projects.length;

    $("#statLabs").textContent = getSavedData(
        "learnsetu_completed_labs",
        []
    ).length;

    $("#statSkills").textContent = skills.length;

    const pendingReviews = projects.filter(
        project => project.status === "Submitted"
    ).length;

    $("#statReviews").textContent = pendingReviews;

    // Display latest projects
    const recent = [...projects].slice(-3).reverse();

    if (recent.length === 0) {
        $("#recentProjects").innerHTML = `
            <div class="empty-state">
                <strong>No projects yet</strong>
                Start by adding your first project.
            </div>
        `;
        return;
    }

    $("#recentProjects").innerHTML = recent.map(project => `
        <div class="recent-item">
            <div class="project-symbol">▤</div>

            <div style="flex:1">
                <strong>${escapeHTML(project.title)}</strong>
                <small>${escapeHTML(project.category)}</small>
            </div>

            <span class="status-tag ${getStatusClass(project.status)}">
                ${escapeHTML(project.status)}
            </span>
        </div>
    `).join("");
}


// Convert project status to CSS class
function getStatusClass(status) {

    if (status === "Approved") {
        return "approved";
    }

    if (status === "Submitted") {
        return "submitted";
    }

    return "progress";
}


/* =====================================================
   5. PROJECT MANAGEMENT
===================================================== */

function renderProjects() {

    const searchText = $("#projectSearch").value.toLowerCase();

    const filterValue = $("#projectFilter").value;

    const filteredProjects = projects.filter(project => {

        const matchesSearch =
            project.title.toLowerCase().includes(searchText) ||
            project.description.toLowerCase().includes(searchText);

        const matchesStatus =
            filterValue === "all" ||
            project.status === filterValue;

        return matchesSearch && matchesStatus;
    });

    if (filteredProjects.length === 0) {

        $("#projectGrid").innerHTML = `
            <div class="empty-state">
                <strong>No projects found</strong>
                Try another search or add a new project.
            </div>
        `;

        return;
    }

    $("#projectGrid").innerHTML = filteredProjects.map(project => `

        <article class="project-card">

            <div class="project-card-top">
                <div class="project-symbol">▤</div>

                <span class="status-tag ${getStatusClass(project.status)}">
                    ${escapeHTML(project.status)}
                </span>
            </div>

            <h3>${escapeHTML(project.title)}</h3>

            <p>${escapeHTML(project.description)}</p>

            <div class="project-category">
                ${escapeHTML(project.category)}
            </div>

            <div class="project-actions">

                <button
                    class="small-btn"
                    data-edit-project="${project.id}">
                    Edit
                </button>

                ${project.status === "In progress" ? `
                    <button
                        class="small-btn"
                        data-submit-project="${project.id}">
                        Submit
                    </button>
                ` : ""}

                <button
                    class="small-btn danger"
                    data-delete-project="${project.id}">
                    Delete
                </button>

            </div>

        </article>

    `).join("");
}


// Open add project modal
function openProjectModal(project = null) {

    $("#projectForm").reset();

    if (project) {

        $("#modalTitle").textContent = "Edit project";

        $("#editProjectId").value = project.id;

        $("#projectTitle").value = project.title;

        $("#projectDescription").value = project.description;

        $("#projectCategory").value = project.category;

        $("#projectStatus").value =
            project.status === "Approved"
                ? "Submitted"
                : project.status;

    } else {

        $("#modalTitle").textContent = "Add a project";

        $("#editProjectId").value = "";
    }

    $("#projectModal").classList.add("open");

    $("#projectModal").setAttribute("aria-hidden", "false");
}


// Close modal
function closeProjectModal() {

    $("#projectModal").classList.remove("open");

    $("#projectModal").setAttribute("aria-hidden", "true");
}


// Open add button
$("#addProjectBtn").addEventListener("click", () => {
    openProjectModal();
});


// Close buttons
$("#closeModal").addEventListener("click", closeProjectModal);

$("#cancelModal").addEventListener("click", closeProjectModal);


// Save project form
$("#projectForm").addEventListener("submit", event => {

    event.preventDefault();

    const id = $("#editProjectId").value;

    const projectData = {

        title: $("#projectTitle").value.trim(),

        description: $("#projectDescription").value.trim(),

        category: $("#projectCategory").value,

        status: $("#projectStatus").value
    };

    if (!projectData.title || !projectData.description) {
        showToast("Please complete all project details.");
        return;
    }

    if (id) {

        const project = projects.find(
            item => item.id === Number(id)
        );

        if (project) {
            Object.assign(project, projectData);
        }

        showToast("Project updated successfully!");

    } else {

        projects.push({
            id: generateId(),
            ...projectData
        });

        showToast("New project added!");
    }

    saveData("learnsetu_projects", projects);

    closeProjectModal();

    renderProjects();

    renderDashboard();
});


// Search projects
$("#projectSearch").addEventListener("input", renderProjects);


// Filter projects
$("#projectFilter").addEventListener("change", renderProjects);


// Project card actions
$("#projectGrid").addEventListener("click", event => {

    const editButton = event.target.closest("[data-edit-project]");

    const deleteButton = event.target.closest("[data-delete-project]");

    const submitButton = event.target.closest("[data-submit-project]");


    if (editButton) {

        const id = Number(editButton.dataset.editProject);

        const project = projects.find(item => item.id === id);

        if (project) {
            openProjectModal(project);
        }
    }


    if (deleteButton) {

        const id = Number(deleteButton.dataset.deleteProject);

        const confirmed = confirm(
            "Are you sure you want to delete this project?"
        );

        if (!confirmed) return;

        projects = projects.filter(item => item.id !== id);

        saveData("learnsetu_projects", projects);

        renderProjects();

        renderDashboard();

        showToast("Project deleted.");
    }


    if (submitButton) {

        const id = Number(submitButton.dataset.submitProject);

        const project = projects.find(item => item.id === id);

        if (project) {

            project.status = "Submitted";

            saveData("learnsetu_projects", projects);

            renderProjects();

            renderDashboard();

            showToast("Project submitted for review!");
        }
    }
});


/* =====================================================
   6. MENTOR FEEDBACK
===================================================== */

function updateFeedbackProjects() {

    if (projects.length === 0) {

        $("#feedbackProject").innerHTML = `
            <option value="">Add a project first</option>
        `;

        return;
    }

    $("#feedbackProject").innerHTML = projects.map(project => `
        <option value="${project.id}">
            ${escapeHTML(project.title)}
        </option>
    `).join("");
}


// Submit feedback
$("#feedbackForm").addEventListener("submit", event => {

    event.preventDefault();

    const projectId = Number($("#feedbackProject").value);

    const project = projects.find(item => item.id === projectId);

    if (!project) {
        showToast("Please add a project first.");
        return;
    }

    const newFeedback = {

        project: project.title,

        topic: $("#feedbackTopic").value,

        message: $("#feedbackMessage").value.trim(),

        response: "",

        status: "Pending"
    };

    feedbacks.unshift(newFeedback);

    saveData("learnsetu_feedback", feedbacks);

    $("#feedbackForm").reset();

    renderFeedback();

    showToast("Feedback request sent!");
});


// Display feedback
function renderFeedback() {

    if (feedbacks.length === 0) {

        $("#feedbackList").innerHTML = `
            <div class="empty-state">
                <strong>No feedback requests</strong>
                Your submitted requests will appear here.
            </div>
        `;

        return;
    }

    $("#feedbackList").innerHTML = feedbacks.map(feedback => `

        <div class="feedback-entry">

            <div style="display:flex;justify-content:space-between;gap:8px">

                <strong>${escapeHTML(feedback.project)}</strong>

                <span class="status-tag ${
                    feedback.status === "Responded"
                        ? "approved"
                        : "submitted"
                }">
                    ${escapeHTML(feedback.status)}
                </span>

            </div>

            <p><b>Topic:</b> ${escapeHTML(feedback.topic)}</p>

            <p>${escapeHTML(feedback.message)}</p>

            ${feedback.response ? `
                <p><b>Mentor response:</b> ${escapeHTML(feedback.response)}</p>
            ` : ""}

        </div>

    `).join("");
}


/* =====================================================
   7. FACULTY REVIEW
===================================================== */

function renderFaculty() {

    const submitted = projects.filter(project =>
        project.status === "Submitted"
    );

    $("#reviewCount").textContent =
        submitted.length + " ITEMS";

    if (submitted.length === 0) {

        $("#facultyList").innerHTML = `
            <div class="empty-state">
                <strong>No projects awaiting review</strong>
                Submit a project to see it here.
            </div>
        `;

        return;
    }

    $("#facultyList").innerHTML = submitted.map(project => `

        <div class="review-row">

            <div>
                <strong>${escapeHTML(project.title)}</strong>

                <small>${escapeHTML(project.category)}</small>
            </div>

            <div style="display:flex;gap:8px;flex-wrap:wrap">

                <button
                    class="small-btn"
                    data-review="${project.id}">
                    Approve
                </button>

                <button
                    class="small-btn danger"
                    data-reject="${project.id}">
                    Return
                </button>

            </div>

        </div>

    `).join("");
}


// Faculty actions
$("#facultyList").addEventListener("click", event => {

    const approveButton = event.target.closest("[data-review]");

    const rejectButton = event.target.closest("[data-reject]");


    if (approveButton) {

        const id = Number(approveButton.dataset.review);

        const project = projects.find(item => item.id === id);

        if (project) {

            project.status = "Approved";

            saveData("learnsetu_projects", projects);

            // Add a related skill
            if (!skills.some(skill => skill.name === project.category)) {

                skills.push({
                    name: project.category,
                    description: "Project-based learning achievement.",
                    icon: "✧"
                });

                saveData("learnsetu_skills", skills);
            }

            renderFaculty();

            renderDashboard();

            showToast("Demo review: project approved!");
        }
    }


    if (rejectButton) {

        const id = Number(rejectButton.dataset.reject);

        const project = projects.find(item => item.id === id);

        if (project) {

            project.status = "In progress";

            saveData("learnsetu_projects", projects);

            renderFaculty();

            renderDashboard();

            showToast("Project returned for improvement.");
        }
    }
});


/* =====================================================
   8. SKILL PASSPORT
===================================================== */

function renderSkills() {

    $("#passportName").textContent = profile.name;

    $("#passportCount").textContent = skills.length;

    if (skills.length === 0) {

        $("#skillsGrid").innerHTML = `
            <div class="empty-state">
                <strong>No skills earned yet</strong>
                Complete learning activities to build your passport.
            </div>
        `;

        return;
    }

    $("#skillsGrid").innerHTML = skills.map(skill => `

        <article class="skill-card">

            <div class="skill-icon">
                ${escapeHTML(skill.icon)}
            </div>

            <h3>${escapeHTML(skill.name)}</h3>

            <p>${escapeHTML(skill.description)}</p>

            <small>✓ Added to your passport</small>

        </article>

    `).join("");
}


// Print passport
$("#printPassport").addEventListener("click", () => {

    window.print();
});


/* =====================================================
   9. VIRTUAL LAB - EXPERIMENT DATA
===================================================== */

// Each experiment has its own description and Arduino code.

const experiments = [

    {
        id: "led",

        title: "LED Blinking",

        icon: "💡",

        description: "Control an LED connected to an ESP8266 GPIO pin.",

        objective: "Learn how to configure a GPIO pin as an output and switch an LED ON and OFF.",

        code: `#define LED_PIN D2

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_PIN, HIGH);
  delay(1000);

  digitalWrite(LED_PIN, LOW);
  delay(1000);
}`,

        explanation: "The ESP8266 sends HIGH and LOW signals to the LED pin. The delay function creates a one-second pause between each change."
    },

    {
        id: "button",

        title: "Push Button Control",

        icon: "🔘",

        description: "Use a push button to control an LED.",

        objective: "Understand digital input, pull-up resistors and conditional statements.",

        code: `#define BUTTON_PIN D5
#define LED_PIN D2

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
}

void loop() {

  int buttonState = digitalRead(BUTTON_PIN);

  if (buttonState == LOW) {
    digitalWrite(LED_PIN, HIGH);
  }
  else {
    digitalWrite(LED_PIN, LOW);
  }
}`,

        explanation: "With INPUT_PULLUP, the button input is normally HIGH. Pressing a correctly wired button connected to GND makes the input LOW and switches the LED ON."
    },

    {
        id: "sensor",

        title: "Sensor Alert System",

        icon: "🌡️",

        description: "Monitor sensor values and activate an alert.",

        objective: "Learn how to read a sensor and use if-else conditions to control an LED.",

        code: `#define LED_PIN D2

float temperature = 25.0;
float humidity = 70.0;

void setup() {
  Serial.begin(115200);
  pinMode(LED_PIN, OUTPUT);
}

void loop() {

  if (temperature < 20.0 ||
      temperature > 28.0 ||
      humidity < 80.0) {

    digitalWrite(LED_PIN, HIGH);
  }
  else {

    digitalWrite(LED_PIN, LOW);
  }

  delay(1000);
}`,

        explanation: "This demonstration uses sample values. In a real project, replace them with readings from a sensor such as the DHT22. The LED switches ON when any alert condition is true."
    },

    {
        id: "irrigation",

        title: "Smart Irrigation",

        icon: "💧",

        description: "Simulate automatic watering based on soil moisture.",

        objective: "Understand sensor thresholds and automatic output control.",

        code: `#define SOIL_PIN A0
#define PUMP_PIN D2

int moisture;

void setup() {
  Serial.begin(115200);
  pinMode(PUMP_PIN, OUTPUT);
}

void loop() {

  moisture = analogRead(SOIL_PIN);

  if (moisture < 500) {
    digitalWrite(PUMP_PIN, HIGH);
  }
  else {
    digitalWrite(PUMP_PIN, LOW);
  }

  delay(1000);
}`,

        explanation: "The sample threshold is 500. When the simulated moisture reading is below 500, the pump output switches ON. The actual threshold depends on your sensor and calibration."
    }
];


// Current experiment
let currentExperiment = "led";


// Simulation state
let ledState = false;

let buttonPressed = false;

let sensorTemperature = 25;

let soilMoisture = 650;


/* =====================================================
   10. VIRTUAL LAB - EXPERIMENT LIST
===================================================== */

function renderExperimentList() {

    $("#experimentList").innerHTML = experiments.map(experiment => `

        <button
            class="experiment-btn ${
                experiment.id === currentExperiment ? "active" : ""
            }"
            data-experiment="${experiment.id}">

            <span>${experiment.icon}</span>

            ${experiment.title}

        </button>

    `).join("");

    renderExperiment();
}


// Switch experiment
$("#experimentList").addEventListener("click", event => {

    const button = event.target.closest("[data-experiment]");

    if (!button) return;

    currentExperiment = button.dataset.experiment;

    ledState = false;

    buttonPressed = false;

    renderExperimentList();
});


// Display experiment workspace
function renderExperiment() {

    const experiment = experiments.find(
        item => item.id === currentExperiment
    );

    if (!experiment) return;

    let simulatorHTML = "";


    // LED blinking simulation
    if (currentExperiment === "led") {

        simulatorHTML = `

            <div>

                <div
                    id="simLED"
                    class="led-indicator">
                </div>

                <h3 id="ledStatus">LED is OFF</h3>

                <p>Press the button to switch the virtual LED.</p>

                <div class="sim-controls">

                    <button class="primary-btn" id="ledToggle">
                        Turn LED ON
                    </button>

                    <span class="sim-status" id="ledMessage">
                        Ready
                    </span>

                </div>

            </div>
        `;
    }


    // Push button simulation
    else if (currentExperiment === "button") {

        simulatorHTML = `

            <div>

                <div
                    id="simLED"
                    class="led-indicator">
                </div>

                <h3 id="buttonStatus">LED is OFF</h3>

                <p>Press and hold the virtual push button.</p>

                <div class="sim-controls">

                    <button
                        class="primary-btn"
                        id="virtualButton">
                        Press Button
                    </button>

                </div>

                <span class="sim-status" id="buttonMessage">
                    Button released
                </span>

            </div>
        `;
    }


    // Sensor simulation
    else if (currentExperiment === "sensor") {

        simulatorHTML = `

            <div style="width:100%;max-width:420px">

                <h3>Temperature simulation</h3>

                <div style="font-size:30px;margin:15px" id="temperatureValue">
                    ${sensorTemperature} °C
                </div>

                <input
                    id="temperatureSlider"
                    type="range"
                    min="10"
                    max="40"
                    value="${sensorTemperature}"
                    style="width:100%">

                <p style="margin-top:12px">
                    Change the temperature to test the alert.
                </p>

                <div class="sim-controls">

                    <div id="simLED" class="led-indicator"></div>

                    <h3 id="sensorStatus">Checking sensor...</h3>

                </div>

                <span class="sim-status" id="sensorMessage"></span>

            </div>
        `;
    }


    // Smart irrigation simulation
    else if (currentExperiment === "irrigation") {

        simulatorHTML = `

            <div style="width:100%;max-width:420px">

                <h3>Soil moisture simulation</h3>

                <div
                    id="moistureValue"
                    style="font-size:30px;margin:15px">
                    ${soilMoisture}
                </div>

                <input
                    type="range"
                    id="moistureSlider"
                    min="0"
                    max="1023"
                    value="${soilMoisture}"
                    style="width:100%">

                <p style="margin-top:12px">
                    Adjust soil moisture to control the pump.
                </p>

                <div class="sim-controls">

                    <div id="simLED" class="led-indicator"></div>

                    <h3 id="pumpStatus">Pump OFF</h3>

                </div>

                <span class="sim-status" id="pumpMessage"></span>

            </div>
        `;
    }


    // Complete experiment page
    $("#labContent").innerHTML = `

        <div class="lab-heading">

            <div>

                <span class="eyebrow">ESP8266 VIRTUAL EXPERIMENT</span>

                <h2>${experiment.icon} ${experiment.title}</h2>

                <p class="muted">${experiment.description}</p>

            </div>

            <span class="status-tag approved">Interactive</span>

        </div>


        <div class="simulator">

            ${simulatorHTML}

        </div>


        <div class="code-panel">

            <div class="code-heading">

                <span>Arduino IDE · ESP8266 CODE</span>

                <button
                    class="small-btn"
                    id="copyCode">
                    Copy code
                </button>

            </div>

            <pre><code id="experimentCode"></code></pre>

        </div>


        <div class="lab-explanation">

            <strong>Experiment objective</strong>

            <p>${experiment.objective}</p>

            <br>

            <strong>How it works</strong>

            <p>${experiment.explanation}</p>

        </div>


        <div style="margin-top:18px;display:flex;justify-content:flex-end">

            <button class="primary-btn" id="completeLab">
                ✓ Mark experiment completed
            </button>

        </div>

    `;


    // Safely insert code as text
    $("#experimentCode").textContent = experiment.code;


    // Connect controls for this experiment
    setupExperimentControls();
}


/* =====================================================
   11. VIRTUAL LAB - LED SIMULATION
===================================================== */

function setupExperimentControls() {

    const led = $("#simLED");


    // LED blinking
    if (currentExperiment === "led") {

        $("#ledToggle").addEventListener("click", () => {

            ledState = !ledState;

            led.classList.toggle("on", ledState);

            $("#ledStatus").textContent =
                ledState ? "LED is ON" : "LED is OFF";

            $("#ledToggle").textContent =
                ledState ? "Turn LED OFF" : "Turn LED ON";

            $("#ledMessage").textContent =
                ledState ? "GPIO output: HIGH" : "GPIO output: LOW";
        });
    }


    // Push button
    if (currentExperiment === "button") {

        const button = $("#virtualButton");

        function pressButton() {

            buttonPressed = true;

            led.classList.add("on");

            $("#buttonStatus").textContent = "LED is ON";

            $("#buttonMessage").textContent =
                "Button pressed · Input LOW";
        }

        function releaseButton() {

            buttonPressed = false;

            led.classList.remove("on");

            $("#buttonStatus").textContent = "LED is OFF";

            $("#buttonMessage").textContent =
                "Button released · Input HIGH";
        }

        button.addEventListener("pointerdown", pressButton);

        button.addEventListener("pointerup", releaseButton);

        button.addEventListener("pointerleave", releaseButton);

        button.addEventListener("pointercancel", releaseButton);
    }


    // Sensor temperature
    if (currentExperiment === "sensor") {

        $("#temperatureSlider").addEventListener("input", event => {

            sensorTemperature = Number(event.target.value);

            $("#temperatureValue").textContent =
                sensorTemperature + " °C";

            const alarm = sensorTemperature < 20 ||
                          sensorTemperature > 28;

            led.classList.toggle("on", alarm);

            $("#sensorStatus").textContent =
                alarm ? "ALERT: LED ON" : "Temperature normal";

            $("#sensorMessage").textContent =
                alarm
                    ? "GPIO output: HIGH"
                    : "GPIO output: LOW";
        });

        $("#temperatureSlider").dispatchEvent(
            new Event("input")
        );
    }


    // Smart irrigation
    if (currentExperiment === "irrigation") {

        $("#moistureSlider").addEventListener("input", event => {

            soilMoisture = Number(event.target.value);

            $("#moistureValue").textContent = soilMoisture;

            const pumpOn = soilMoisture < 500;

            led.classList.toggle("on", pumpOn);

            $("#pumpStatus").textContent =
                pumpOn ? "Pump ON" : "Pump OFF";

            $("#pumpMessage").textContent =
                pumpOn
                    ? "Soil is dry · Pump activated"
                    : "Soil moisture sufficient · Pump stopped";
        });

        $("#moistureSlider").dispatchEvent(
            new Event("input")
        );
    }


    // Copy experiment code
    $("#copyCode").addEventListener("click", async () => {

        const code = $("#experimentCode").textContent;

        try {

            await navigator.clipboard.writeText(code);

            showToast("ESP8266 code copied!");

        } catch (error) {

            // Fallback for browsers without clipboard permission
            const textArea = document.createElement("textarea");

            textArea.value = code;

            document.body.appendChild(textArea);

            textArea.select();

            document.execCommand("copy");

            textArea.remove();

            showToast("Code copied!");
        }
    });


    // Mark lab completed
    $("#completeLab").addEventListener("click", () => {

        let completedLabs = getSavedData(
            "learnsetu_completed_labs",
            []
        );

        if (!completedLabs.includes(currentExperiment)) {

            completedLabs.push(currentExperiment);

            saveData("learnsetu_completed_labs", completedLabs);

            showToast("Experiment marked as completed!");

        } else {

            showToast("You already completed this experiment.");
        }

        renderDashboard();
    });
}


/* =====================================================
   12. OFFLINE LEARNING RESOURCES
===================================================== */

function renderResources() {

    $("#resourceGrid").innerHTML = resources.map(resource => {

        const isSaved = savedResources.includes(resource.id);

        return `

            <article class="resource-card">

                <div class="resource-icon">
                    ${resource.icon}
                </div>

                <h3>${escapeHTML(resource.title)}</h3>

                <p>${escapeHTML(resource.description)}</p>

                <button
                    class="${isSaved ? "secondary-btn" : "primary-btn"}"
                    data-save-resource="${resource.id}">

                    ${isSaved ? "✓ Saved" : "＋ Save resource"}

                </button>

            </article>

        `;
    }).join("");
}


// Save or unsave resource
$("#resourceGrid").addEventListener("click", event => {

    const button = event.target.closest("[data-save-resource]");

    if (!button) return;

    const id = Number(button.dataset.saveResource);

    if (savedResources.includes(id)) {

        savedResources = savedResources.filter(item => item !== id);

        showToast("Resource removed from saved list.");

    } else {

        savedResources.push(id);

        showToast("Resource saved!");
    }

    saveData("learnsetu_resources", savedResources);

    renderResources();
});


/* =====================================================
   13. STUDENT PROFILE
===================================================== */

function renderProfile() {

    $("#profileName").value = profile.name;

    $("#profileEmail").value = profile.email;

    $("#profileInstitution").value = profile.institution;

    $("#profileCourse").value = profile.course;

    $("#profileAbout").value = profile.about;

    $("#profileHeading").textContent = profile.name;

    $("#profileInitials").textContent = getInitials(profile.name);

    $("#sideName").textContent = profile.name;

    $("#topName").textContent = profile.name;

    $("#welcomeName").textContent = profile.name.split(" ")[0];

    $$(".avatar").forEach(avatar => {
        avatar.textContent = getInitials(profile.name);
    });
}


// Save profile
$("#profileForm").addEventListener("submit", event => {

    event.preventDefault();

    profile = {

        name: $("#profileName").value.trim(),

        email: $("#profileEmail").value.trim(),

        institution: $("#profileInstitution").value.trim(),

        course: $("#profileCourse").value.trim(),

        about: $("#profileAbout").value.trim()
    };

    if (!profile.name) {
        showToast("Please enter your name.");
        return;
    }

    saveData("learnsetu_profile", profile);

    renderProfile();

    renderDashboard();

    renderSkills();

    showToast("Profile updated successfully!");
});


/* =====================================================
   14. DARK MODE
===================================================== */

$("#themeToggle").addEventListener("click", () => {

    darkMode = !darkMode;

    document.body.classList.toggle("dark", darkMode);

    saveData("learnsetu_darkmode", darkMode);

    $("#themeToggle").textContent =
        darkMode ? "☀" : "☾";

    showToast(
        darkMode
            ? "Dark mode enabled"
            : "Light mode enabled"
    );
});


// Set correct icon when website opens
$("#themeToggle").textContent =
    darkMode ? "☀" : "☾";


/* =====================================================
   15. MOBILE SIDEBAR
===================================================== */

$("#menuToggle").addEventListener("click", () => {

    $("#sidebar").classList.toggle("open");
});


/* =====================================================
   16. LANGUAGE SELECTOR DEMO
===================================================== */

$("#languageSelect").addEventListener("change", event => {

    const language = event.target.value;

    if (language === "en") {
        showToast("English selected.");
    }

    if (language === "hi") {
        showToast("Hindi selected. Translation is a future feature.");
    }

    if (language === "te") {
        showToast("Telugu selected. Translation is a future feature.");
    }
});


/* =====================================================
   17. INITIALIZE WEBSITE
===================================================== */

function initializeWebsite() {

    // Load profile information
    renderProfile();

    // Load dashboard
    renderDashboard();

    // Load project section
    renderProjects();

    // Load feedback section
    updateFeedbackProjects();

    renderFeedback();

    // Load faculty section
    renderFaculty();

    // Load skill passport
    renderSkills();

    // Load virtual experiments
    renderExperimentList();

    // Load learning resources
    renderResources();

    console.log("LearnSetu initialized successfully!");
}


// Start website
initializeWebsite();
