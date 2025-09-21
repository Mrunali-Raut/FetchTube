# FetchTube

Hi there! This is **FetchTube**, a simple project I built to fetch YouTube videos using search keywords.  
It’s built with **Node.js**, **Express**, and **Axios**.

## What it does
- Lets you search for YouTube videos easily
- Returns video title, link, and thumbnail
- A small project to practice working with APIs

## How I organized it
FetchTube/
├─ package.json # keeps all project info and dependencies
├─ src/ # all the code lives here
│ ├─ server.js # main server file where Express runs
│ ├─ routes/ # folder for API routes
│ ├─ controllers/ # folder for functions that fetch and process YouTube data
│ └─ utils/ # helper functions (optional, for extra tasks)
└─ README.md # this file explaining the project

## How to run it
1. Clone or download the project
2. Run `npm install` to install dependencies
3. Start the server using:

```bash
npm start