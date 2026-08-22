# Random Joke Generator 😂

A simple web app that fetches and displays a random joke from a public API, built with vanilla HTML, CSS, and JavaScript.

## How It Works

- Click **Get Joke**
- The app fetches a random joke (setup + punchline) from the [Official Joke API](https://official-joke-api.appspot.com/random_joke)
- The setup line displays first, followed by the punchline

## Features

- Fetches live joke data using the Fetch API and `.then()` promise chaining
- Shows a "Loading..." state while the request is in progress
- Handles fetch errors gracefully with an error message
- Clean, centered card UI

## Tech Stack

- HTML
- CSS
- JavaScript (Fetch API, no libraries or frameworks)

## API Used

[Official Joke API](https://official-joke-api.appspot.com/) — a free public API for random jokes

## Getting Started

```bash
git clone https://github.com/siddhinaikare16/Random-joke-Generator.git
cd Random-joke-Generator
open index.html
```
