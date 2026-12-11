# CV Builder

A CV builder where you fill in your details on the left and see a
formatted, A4-sized CV update on the right. Built as part of The Odin
Project's React course.

**[Live demo](https://cv-application-flame-nu.vercel.app/)**

![CV Builder screenshot](docs/screenshot.jpeg)

## Features

- Personal Details, Education, Experience, Leadership & Activities,
  and Skills & Interests sections
- Add, edit, hide, and delete entries in each list section
- Live preview in a Harvard-style, single-column layout
- Responsive layout that stacks on small screens

# Design notes

- **Personal Details updates live as you type, by design.** It has no
  Submit button; its fields are always open and write straight to the
  preview.
- Education, Experience, and Leadership entries use a draft copy while
  you edit. Save applies your changes; Cancel discards them.

# Built with

React, Vite, JavaScript (JSX), and plain CSS

## Run locally

```
bash
git clone https://github.com/jpbustillo/cv-application.git
cd cv-application
npm install
npm run dev
```