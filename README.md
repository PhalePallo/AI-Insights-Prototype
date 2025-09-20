AI Insights Prototype

Overview

The AI Insights Prototype is a web-based interactive demo designed to showcase a modern AI-powered dashboard, user support chat, and customizable settings. The project simulates an AI insights platform where users can view sales data, interact with AI recommendations, access help, and manage application settings.

This prototype is ideal for UI/UX demonstrations, portfolio projects, or testing frontend JavaScript interactivity.

Features
1. Dashboard

View key business metrics in cards (Total Sales, Customers, Retention, Top Product).

Interactive Chart.js bar chart showing daily sales.

AI recommendations and marketing suggestions with Apply / Ignore actions.

Real-time notification feedback for actions.

2. Chat Support

Fully functional chat interface.

User messages are sent by typing in the input or pressing Enter.

Simulated AI responses appear after a short delay.

Sidebar navigation allows switching between pages.

3. Settings

Toggle notifications on/off.

Switch language between English (EN) and Spanish (ES).

Edit profile (modal simulation).

Save settings with confirmation notifications.

4. Help & FAQ

Frequently asked questions panel.

Button to contact support (links to chat page).

5. Navigation Sidebar

Persistent sidebar on all pages for easy navigation between Dashboard, Chat, Settings, and Help.

Tech Stack

HTML5 & CSS3 – Structure and styling.

JavaScript – Dynamic behavior and interactivity.

Chart.js – For interactive charts in the dashboard.

Responsive design for different screen sizes.

Figma Prototype

The design and user experience of this prototype were inspired by the AI Customer Insights Prototype on Figma

File Structure
AI-Insights-Prototype/
│
├─ index.html         # Homepage / navigation
├─ dashboard.html     # Main AI Insights Dashboard
├─ chat.html          # Support Chat page
├─ settings.html      # User settings page
├─ help.html          # Help & FAQ page
├─ style.css          # Shared styles for all pages
└─ script.js          # Shared JavaScript for interactivity

How to Run

Clone or download the repository.

Ensure all HTML, CSS, and JS files are in the same directory.

Open index.html in a web browser.

Explore all pages via the navigation buttons or sidebar.

Usage

Navigate between Dashboard, Chat, Settings, and Help.

On the dashboard, click Apply or Ignore on AI recommendations to see notifications.

In chat, type a message and press Enter or click the send button.

Toggle settings like notifications and language, then save to see feedback.

Future Improvements

Real-time AI chat integration using a backend service.

User authentication to store personal settings.

Dynamic dashboard data from a database or API.

Enhanced UI/UX with animations and responsive enhancements.
License

This project is for educational and portfolio purposes. No commercial use allowed without permission.