# Animal Classifier App
A web application for classifying animal images using CNN built with Keras and TensorFlow. Features a modern React frontend with drag-and-drop functionality and FastAPI backend for real-time predictions. Supports 10 animals: Butterfly, Cat, Chicken, Cow, Dog, Elephant, Horse, Sheep, Spider, and Squirrel.

## Tech Stack: 
Python, FastAPI, TensorFlow/Keras, React 19, Vite, Tailwind CSS

## Quick Start: 
Run backend with `uvicorn server:app --reload` from `server/` directory (port 8000). Run frontend with `npm install && npm run dev` from `client/frontend/` directory (port 5173). Upload images via drag-and-drop or click to browse, and receive instant predictions with confidence scores.