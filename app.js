// ===== EXERCISE DATA =====
// Easy to modify: just add/remove objects from these arrays
const exercises = {
    front: [
        {
            name: "Overhead Press (Barbell)",
            sets: "4 x 6-8",
            type: "compound",
            description: "The king of shoulder pressing. Stand with barbell at shoulder height, press overhead."
        },
        {
            name: "Dumbbell Shoulder Press",
            sets: "3 x 8-12",
            type: "compound",
            description: "Seated or standing, press dumbbells from shoulder level to overhead. Great for balanced development."
        },
        {
            name: "Arnold Press",
            sets: "3 x 10-12",
            type: "compound",
            description: "Start with palms facing you, rotate as you press up. Hits front and side delts."
        },
        {
            name: "Front Raises (Dumbbell)",
            sets: "3 x 12-15",
            type: "isolation",
            description: "Raise dumbbells in front of you to shoulder height. Keep a slight bend in elbows."
        },
        {
            name: "Cable Front Raise",
            sets: "3 x 12-15",
            type: "isolation",
            description: "Constant cable tension through the full range of motion for superior front delt activation."
        }
    ],
    side: [
        {
            name: "Lateral Raises (Dumbbell)",
            sets: "4 x 12-15",
            type: "isolation",
            description: "The #1 side delt builder. Raise arms to the sides, slight bend in elbows, controlled movement."
        },
        {
            name: "Cable Lateral Raises",
            sets: "3 x 12-15",
            type: "isolation",
            description: "Constant tension throughout the range of motion. Stand sideways to cable, raise arm out."
        },
        {
            name: "Machine Lateral Raises",
            sets: "3 x 12-15",
            type: "isolation",
            description: "Great for controlled reps and focusing on the mind-muscle connection with side delts."
        },
        {
            name: "Upright Rows (Wide Grip)",
            sets: "3 x 10-12",
            type: "compound",
            description: "Wide grip targets side delts. Pull bar up to chest height, elbows lead the movement."
        }
    ],
    rear: [
        {
            name: "Face Pulls",
            sets: "4 x 15-20",
            type: "isolation",
            description: "Cable rope attachment at face height. Pull toward face, squeeze shoulder blades. Also great for posture."
        },
        {
            name: "Rear Delt Fly (Bent-Over)",
            sets: "3 x 12-15",
            type: "isolation",
            description: "Bend at hips, raise dumbbells out to the sides. Squeeze at the top."
        },
        {
            name: "Seated Rear Lateral Raise",
            sets: "3 x 12-15",
            type: "isolation",
            description: "Sit on bench, lean forward, raise dumbbells out to sides. Highest rear delt activation per ACE research."
        },
        {
            name: "45-Degree Incline Row",
            sets: "3 x 10-12",
            type: "compound",
            description: "Lie face-down on incline bench, row dumbbells with elbows wide. Excellent rear delt and upper back builder."
        },
        {
            name: "Reverse Pec Deck",
            sets: "3 x 12-15",
            type: "isolation",
            description: "Face the pec deck machine, push handles backward. Constant tension on rear delts."
        }
    ]
};

// ===== WEEKLY SCHEDULE DATA =====
// Modify this to change the workout split
const schedule = [
    {
        day: "Monday",
        focus: "Shoulders + Arms",
        isShoulder: true,
        isRest: false,
        exercises: [
            "Overhead Press: 4x6-8",
            "Lateral Raises: 4x12-15",
            "Face Pulls: 4x15-20",
            "Rear Delt Fly: 3x12-15",
            "Bicep Curls: 3x10-12",
            "Tricep Pushdowns: 3x10-12"
        ]
    },
    {
        day: "Tuesday",
        focus: "Legs",
        isShoulder: false,
        isRest: false,
        exercises: [
            "Squats: 4x6-8",
            "Romanian Deadlift: 3x8-10",
            "Leg Press: 3x10-12",
            "Leg Curls: 3x12-15",
            "Calf Raises: 4x15-20"
        ]
    },
    {
        day: "Wednesday",
        focus: "Rest / Light Cardio",
        isShoulder: false,
        isRest: true,
        exercises: [
            "20-30 min light cardio",
            "Stretching / mobility work"
        ]
    },
    {
        day: "Thursday",
        focus: "Chest + Shoulders",
        isShoulder: true,
        isRest: false,
        exercises: [
            "Bench Press: 4x6-8",
            "Dumbbell Shoulder Press: 3x8-12",
            "Cable Lateral Raises: 3x12-15",
            "Seated Rear Lateral Raise: 3x12-15",
            "Arnold Press: 3x10-12",
            "Chest Flyes: 3x12-15"
        ]
    },
    {
        day: "Friday",
        focus: "Back + Rear Delts",
        isShoulder: false,
        isRest: false,
        exercises: [
            "Barbell Rows: 4x6-8",
            "Pull-ups: 3x8-12",
            "45-Degree Incline Row: 3x10-12",
            "Face Pulls: 3x15-20",
            "Lat Pulldowns: 3x10-12"
        ]
    },
    {
        day: "Saturday",
        focus: "Active Recovery",
        isShoulder: false,
        isRest: true,
        exercises: [
            "Light cardio",
            "Foam rolling",
            "Shoulder mobility drills"
        ]
    },
    {
        day: "Sunday",
        focus: "Full Rest",
        isShoulder: false,
        isRest: true,
        exercises: [
            "Rest and recover",
            "Meal prep for the week"
        ]
    }
];

// ===== NAVIGATION =====
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active nav button
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Show the target section
        const sectionId = btn.dataset.section;
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.getElementById(sectionId).classList.add('active');
    });
});

// ===== RENDER EXERCISES =====
function renderExercises() {
    const groups = { front: 'front-exercises', side: 'side-exercises', rear: 'rear-exercises' };

    Object.entries(groups).forEach(([key, containerId]) => {
        const container = document.getElementById(containerId);
        container.innerHTML = exercises[key].map(ex => `
            <div class="exercise-item">
                <div class="exercise-info">
                    <h4>${ex.name}</h4>
                    <p>${ex.sets} &mdash; ${ex.description}</p>
                </div>
                <span class="exercise-badge ${ex.type === 'compound' ? 'badge-compound' : 'badge-isolation'}">
                    ${ex.type}
                </span>
            </div>
        `).join('');
    });
}

// ===== RENDER SCHEDULE =====
function renderSchedule() {
    const grid = document.getElementById('schedule-grid');
    grid.innerHTML = schedule.map(day => `
        <div class="day-card ${day.isRest ? 'rest-day' : ''} ${day.isShoulder ? 'shoulder-day' : ''}">
            <div class="day-name">${day.day}</div>
            <div class="day-focus">${day.focus}</div>
            <ul class="day-exercises">
                ${day.exercises.map(ex => `<li>${ex}</li>`).join('')}
            </ul>
        </div>
    `).join('');
}

// ===== NUTRITION CALCULATOR =====
function calculateMacros() {
    const bodyweight = parseFloat(document.getElementById('bodyweight').value) || 180;
    const multiplier = parseFloat(document.getElementById('activity-level').value) || 16;

    const maintenanceCals = bodyweight * multiplier;
    const surplusCals = Math.round(maintenanceCals * 1.15); // 15% surplus
    const protein = Math.round(bodyweight * 1.0); // 1g per lb
    const proteinCals = protein * 4;
    const fatCals = Math.round(surplusCals * 0.25);
    const fat = Math.round(fatCals / 9);
    const carbCals = surplusCals - proteinCals - fatCals;
    const carbs = Math.round(carbCals / 4);

    document.getElementById('cal-target').textContent = surplusCals.toLocaleString();
    document.getElementById('protein-target').textContent = protein;
    document.getElementById('carb-target').textContent = carbs;
    document.getElementById('fat-target').textContent = fat;

    // Update dashboard too
    document.getElementById('dash-calories').textContent = surplusCals.toLocaleString();
    document.getElementById('dash-protein').textContent = protein + 'g';
}

document.getElementById('calc-btn').addEventListener('click', calculateMacros);

// ===== WORKOUT TRACKER =====
function getHistory() {
    return JSON.parse(localStorage.getItem('shoulderWorkouts') || '[]');
}

function saveHistory(history) {
    localStorage.setItem('shoulderWorkouts', JSON.stringify(history));
}

function renderHistory() {
    const history = getHistory();
    const container = document.getElementById('history-list');
    const clearBtn = document.getElementById('clear-history-btn');

    if (history.length === 0) {
        container.innerHTML = '<p class="empty-state">No workouts logged yet. Start tracking above!</p>';
        clearBtn.style.display = 'none';
        return;
    }

    clearBtn.style.display = 'block';
    container.innerHTML = history.map((entry, index) => `
        <div class="history-entry">
            <div>
                <span class="history-exercise">${entry.exercise}</span>
                <span class="history-details">${entry.sets}x${entry.reps} @ ${entry.weight} lbs</span>
            </div>
            <div>
                <span class="history-date">${entry.date}</span>
                <button class="delete-entry" data-index="${index}" title="Delete">&times;</button>
            </div>
        </div>
    `).join('');

    // Attach delete handlers
    container.querySelectorAll('.delete-entry').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.index);
            const h = getHistory();
            h.splice(idx, 1);
            saveHistory(h);
            renderHistory();
        });
    });
}

document.getElementById('log-btn').addEventListener('click', () => {
    const entry = {
        date: document.getElementById('track-date').value || new Date().toLocaleDateString(),
        exercise: document.getElementById('track-exercise').value,
        sets: document.getElementById('track-sets').value,
        reps: document.getElementById('track-reps').value,
        weight: document.getElementById('track-weight').value
    };

    const history = getHistory();
    history.unshift(entry); // newest first
    saveHistory(history);
    renderHistory();
});

document.getElementById('clear-history-btn').addEventListener('click', () => {
    if (confirm('Clear all workout history?')) {
        localStorage.removeItem('shoulderWorkouts');
        renderHistory();
    }
});

// Set today's date as default in tracker
document.getElementById('track-date').valueAsDate = new Date();

// ===== INITIALIZE =====
renderExercises();
renderSchedule();
calculateMacros();
renderHistory();
