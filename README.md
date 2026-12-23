# Eric's Places

This project is a personal map application that showcases significant locations in my life, categorized into different types such as home, work, and travel destinations. It's built with React and Mapbox GL, providing an interactive and visually appealing way to explore these places.

## Features

-   **Interactive Map**: Uses Mapbox GL to display a world map.
-   **Categorized Places**: Locations are categorized as:
    -   **Birth**: Where I was born.
    -   **Home**: Places I've lived.
    -   **Work**: Places I've worked.
    -   **Travel**: Places I've visited for leisure.
    -   **Upcoming**: Trips that are booked.
    -   **Future**: Places I'd like to visit someday.
-   **Pop-up Information**: Clicking on a location marker displays a pop-up with more details about the place.
-   **Dynamic Sizing**: The map automatically adjusts to fit all the markers when the page loads.
-   **Category Filters**: Each category can be toggled on and off from the control panel ("Future" starts hidden).
-   **Clustering**: Nearby markers are grouped into clusters that expand when clicked.

## Tech Stack

-   **Frontend**: React, TypeScript, Vite
-   **Map**: Mapbox GL, react-map-gl
-   **Backend**: Express.js (for serving the static build)
-   **Deployment**: Configured for Heroku

## Getting Started

### Prerequisites

-   Node.js 22.x (see `engines` in `package.json`)
-   npm

### Installation

1.  Clone the repository:
    ```sh
    git clone https://github.com/ericbrian/my-places.git
    cd my-places
    ```
2.  Install dependencies:
    ```sh
    npm install
    ```

### Running the Application

1.  **Development Mode**:
    To run the application in development mode with hot-reloading:
    ```sh
    npm run dev
    ```

2.  **Production Mode**:
    To build the application and run the production server:
    ```sh
    # Build the React application
    npm run build

    # Start the Express server
    npm start
    ```
    The application will be available at `http://localhost:3000`.

## Deployment

This application is configured for deployment on [Heroku](https://www.heroku.com/). The `Procfile` specifies the command to start the web server.

## Maintaining the Places List

Places live in `src/geojson.ts`. Each place has a `sortBy` key (`"Country, City"`, or `"United States, State, City"` for US places). Keep the file sorted with:

```sh
npm run sort-places          # sort in place
node scripts/sort-places.mjs --check   # verify without changing anything
```

## Testing

End-to-end tests use Playwright and start the dev server automatically:

```sh
npx playwright install   # first time only
npm run test:e2e
```
