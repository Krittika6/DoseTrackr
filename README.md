DoseTrackr

A full-stack medication tracking app that helps users manage medicines, dose timings, and adherence using a clean, user-friendly interface.

🚀 Tech Stack

Frontend: React, TailwindCSS, React Router, Axios, react-hot-toast
Backend: Node.js, Express.js, MongoDB, Mongoose, JWT
Tools: nodemon, bcryptjs, node-cron

⸻

✨ Features

🔐 Authentication
	•	JWT-based login & registration
	•	Protected routes
	•	Persistent login using localStorage

💊 Medicine Management
	•	Add medicines with:
	•	Name
	•	Dosage
	•	Frequency (e.g., 2×/day)
	•	Multiple dose times
	•	Start date & end date OR lifelong
	•	View all medicines in a personalized dashboard
	•	Delete medicines + “Recently Deleted” + Undo

✔️ Dose Tracking
	•	Checkboxes for each dose time
	•	Instant UI toggle + backend sync
	•	Stores taken status per time
	•	Automatic reset at 4 AM IST using node-cron

🎨 UI/UX
	•	Fully responsive TailwindCSS interface
	•	Clear visual hierarchy
	•	Toast notifications for all actions
	•	Clean dashboard with user details
