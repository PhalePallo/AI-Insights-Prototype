// ---------------------------
// CHAT FUNCTIONALITY
// ---------------------------
function sendMessage() {
    const input = document.getElementById('chatInput');
    if (!input) return; // Skip if not on chat page
    const text = input.value.trim();
    if (text !== "") {
        const messages = document.getElementById('messages');
        const userMsg = document.createElement('div');
        userMsg.className = 'message user';
        userMsg.textContent = text;
        messages.appendChild(userMsg);
        input.value = "";
        messages.scrollTop = messages.scrollHeight;

        // Simulated bot reply
        setTimeout(() => {
            const botMsg = document.createElement('div');
            botMsg.className = 'message bot';
            botMsg.textContent = "Thanks for your message. We'll assist you shortly.";
            messages.appendChild(botMsg);
            messages.scrollTop = messages.scrollHeight;
        }, 1000);
    }
}

// Allow pressing Enter to send messages
document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('chatInput');
    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});

// ---------------------------
// SETTINGS FUNCTIONALITY
// ---------------------------
function toggleSetting(id) {
    const toggle = document.getElementById(id);
    if (!toggle) return;
    const spans = toggle.querySelectorAll("span");
    if (spans.length !== 2) return;
    spans.forEach(s => s.classList.remove("active"));
    if (spans[0].classList.contains("active")) {
        spans[1].classList.add("active");
    } else {
        spans[0].classList.add("active");
    }
}

function toggleLanguage() {
    const btn = document.querySelector(".lang-btn");
    if (!btn) return;
    btn.textContent = btn.textContent === "EN" ? "ES" : "EN";
}

function editProfile() {
    alert("Profile editing modal would open here.");
}

function saveChanges() {
    const msg = document.getElementById("saveMessage");
    if (!msg) return;
    msg.textContent = "Settings saved successfully!";
    msg.className = "notification success";
    msg.style.display = "block";
    setTimeout(() => {
        msg.style.display = "none";
    }, 3000);
}

// ---------------------------
// DASHBOARD BUTTONS (Optional)
// ---------------------------
function applyAction(type) {
    const messageId = type === 'AI Recommendation' ? 'aiMessage' : 'marketingMessage';
    const messageBox = document.getElementById(messageId);
    if (!messageBox) return;
    messageBox.textContent = type + " applied successfully!";
    messageBox.className = "notification success";
    messageBox.style.display = "block";
    setTimeout(() => { messageBox.style.display = "none"; }, 3000);
}

function ignoreAction(type) {
    const messageId = type === 'AI Recommendation' ? 'aiMessage' : 'marketingMessage';
    const messageBox = document.getElementById(messageId);
    if (!messageBox) return;
    messageBox.textContent = type + " ignored.";
    messageBox.className = "notification ignored";
    messageBox.style.display = "block";
    setTimeout(() => { messageBox.style.display = "none"; }, 3000);
}

// ---------------------------
// CHART.JS INIT (Dashboard)
// ---------------------------
document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('salesChart');
    if (ctx) {
        new Chart(ctx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
                datasets: [{
                    label: 'Sales (R)',
                    data: [1200, 800, 1500, 2000, 2500, 2200, 2100],
                    backgroundColor: '#00aaff'
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true } }
            }
        });
    }
});
