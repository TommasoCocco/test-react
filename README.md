# Weather Forecast -- React Web Entry Test

## Getting Started

This is a **starter/guideline project** for the coding test. Clone the repository and start building:

```bash
git clone https://gitlab.com/mRaffaello/edalab-coding-test.git
cd edalab-coding-test
npm install
npm run dev
```

### What's Already Provided

This starter project includes a fully configured React + Vite setup:

-   **React + Vite** project structure (already configured)
-   **TypeScript** configuration
-   Type definitions for Open-Meteo API responses (`types/openmeteo-responses.ts`)
-   Domain models (`types/domain.ts`)
-   Example API utility functions (`libs/openmeteo.ts`) demonstrating how to fetch weather data
-   Basic App component with example usage

### Your Task

Develop a **React web application** that allows the user to set a
location and view weather forecasts.\
The assignment includes required core features and optional extensions.

**Important:** Evaluation is based on code quality, structure, and
decision-making --- not on completing everything.\
**There is no time limit.**

❗ **You must NOT use any artificial intelligence support**, including
autocomplete from AI-assisted tools.\
Your work will be reviewed together with the examiner at the end.

---

## Required Technologies

-   **React** using **Vite**
-   **React Router** for navigation (two _Pages_)
-   **fetch or axios** for HTTP calls\
    ❗ _Do NOT use the official Open-Meteo npm package._
-   **Zustand** for global state management
-   **Lucide Icons** for weather icons

**Note:** The React + Vite project structure is already set up and ready to use. You can start implementing the exercises right away. The starter provides TypeScript types and example API functions that you can reference or use directly.

---

## API Documentation

Official API reference:\
👉 **https://open-meteo.com/en/docs**

---

## Exercise 1 -- App Structure & Navigation

Configure navigation using **React Router** (https://reactrouter.com/) in the existing Vite-based React project.\
Your app must include the following **Pages**:

-   **Weather Page**
-   **Settings Page**

The UI for switching between pages is free (links, buttons, a custom
bar, etc.).

---

## Exercise 2 -- Weather Page

Use the **Open-Meteo API** to retrieve weather data.\
For the first iteration, you may hardcode:

-   location name\
-   latitude\
-   longitude\
    (example coordinates: Edalab --- **45.394240, 11.021696**)

The page must display:

-   location name\
-   current temperature\
-   hourly temperature for the next 24 hours\
-   simple weather icons (sunny, cloudy, rain) using **lucide.dev** (https://lucide.dev/ and https://lucide.dev/guide/packages/lucide-react)

Layout is fully open to your interpretation.

---

## Exercise 3 -- Settings Page

Using **Zustand**, create three input fields:

-   location name\
-   latitude\
-   longitude

The user must explicitly save changes using a **"Save"** button.\
After saving, the Weather Page must update accordingly.

---

## Optional Extensions

If you have time, you may add:

-   additional weather data (humidity, wind, etc.)
-   button to manually refresh weather data
-   mode selector:
    -   hourly view for today\
    -   weekly overview (daily averages)
-   temperature unit setting (°C / °F)
-   disable the "Save" button if no changes were made

---

## Reference Code

The starter project includes example functions in `libs/openmeteo.ts` that demonstrate how to fetch weather data from the Open-Meteo API. You can reference these or adapt them for your React application:

-   `fetchLast7DaysWeather()` - Fetches daily weather data for the past 7 days
-   `fetchDailyWeather()` - Fetches hourly weather data for a specific date

The TypeScript types for the API responses are already defined in `types/openmeteo-responses.ts`, and domain models are in `types/domain.ts`. Feel free to use, modify, or extend these as needed.

---

## Final Note

At the end of the assignment, you will discuss:

-   your technical decisions\
-   any difficulties encountered\
-   what you would improve with more time
