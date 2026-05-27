* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f4f7fb;
    color: #222;
    line-height: 1.7;
    overflow-x: hidden; /* Prevent horizontal scroll during animation */
}

header {
    background: linear-gradient(135deg, #0f172a, #1e3a8a);
    color: white;
    padding: 60px 20px; /* Reduced padding slightly to accommodate image */
    text-align: center;
}

/* Photo Styling (Integrated) */
.profile-container {
    margin-bottom: 25px;
}

.profile-photo {
    width: 150px;
    height: 150px;
    border-radius: 50%; /* Perfect Circle */
    border: 5px solid rgba(255, 255, 255, 0.2);
    object-fit: cover; /* Keeps aspect ratio */
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2);
    transition: transform 0.3s ease;
}

.profile-photo:hover {
    transform: scale(1.03); /* Subtle hover effect */
}

.hero h1 {
    font-size: 42px;
    margin-bottom: 10px;
}

.subtitle {
    font-size: 16px;
    max-width: 600px;
    margin: auto;
    opacity: 0.9;
}

.btn {
    display: inline-block;
    margin-top: 25px;
    padding: 12px 25px;
    background: white;
    color: #1e3a8a;
    text-decoration: none;
    border-radius: 8px;
    font-weight: bold;
    transition: all 0.3s ease;
}

.btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 10px rgba(0,0,0,0.15);
}

nav {
    background: #111827;
    padding: 15px;
    text-align: center;
    position: sticky;
    top: 0;
    z-index: 1000;
}

nav a {
    color: white;
    text-decoration: none;
    margin: 0 12px;
    font-weight: bold;
    font-size: 14px;
    transition: color 0.2s ease;
    padding-bottom: 5px;
}

nav a:hover,
nav a.active { /* Class added by JS for professional look */
    color: #60a5fa;
    border-bottom: 2px solid #60a5fa;
}

/* Content Wrapper Styling for Animations */
.content-wrapper {
    width: 90%;
    max-width: 1100px;
    margin: 30px auto;
}

section {
    background: white;
    margin-bottom: 40px; /* Space between sections */
    padding: 40px;
    border-radius: 15px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.06);
}

/* FADE-IN ANIMATION INITIAL STATE (Controlled by JS) */
.fade-in {
    opacity: 0;
    transform: translateY(30px); /* Start slightly below */
    transition: opacity 0.8s ease, transform 0.8s ease;
}

.fade-in.visible {
    opacity: 1;
    transform: translateY(0); /* Move to final position */
}

h2 {
    color: #1e3a8a;
    margin-bottom: 20px;
    font-size: 30px;
}

h3 {
    margin-top: 15px;
    margin-bottom: 10px;
}

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 20px;
    margin-top: 20px;
}

.card {
    background: #f8fafc;
    padding: 25px;
    border-radius: 12px;
    border-left: 5px solid #2563eb;
    transition: transform 0.3s ease;
}

.card:hover {
    transform: translateY(-5px);
    background: #f1f5f9;
}

.project {
    background: #f9fafb;
    padding: 25px;
    border-radius: 12px;
    margin-top: 20px;
    border-left: 5px solid #1e3a8a;
}

.project a {
    display: inline-block;
    margin-top: 10px;
    color: #2563eb;
    text-decoration: none;
    font-weight: bold;
}

.nova-logo {
    display: block;
    width: 250px;
    margin-top: 15px;
    margin-bottom: 20px;
    border-radius: 8px;
}

ul {
    margin-top: 10px;
    margin-left: 20px;
}

/* Form Styles */
form {
    display: flex;
    flex-direction: column;
}

input,
textarea {
    margin-bottom: 15px;
    padding: 15px;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-family: inherit;
    font-size: 14px;
}

input:focus,
textarea:focus {
    outline: none;
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

button {
    background: #1e3a8a;
    color: white;
    padding: 14px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 16px;
    font-weight: bold;
    transition: background-color 0.2s ease;
}

button:hover {
    background: #2563eb;
}

footer {
    text-align: center;
    padding: 30px;
    background: #111827;
    color: white;
    margin-top: 30px;
}

/* Responsive Media Queries */
@media (max-width: 768px) {
    .profile-photo {
        width: 120px;
        height: 120px;
    }
    
    .hero h1 {
        font-size: 32px;
    }

    nav {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
    }

    nav a {
        margin: 5px 8px;
        font-size: 12px;
    }

    section {
        padding: 25px;
    }
}