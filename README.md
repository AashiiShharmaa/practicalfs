# React API Fetch Project

This is a React application that demonstrates fetching user data from an external API and displaying it in a responsive list.

## Project Structure

```
src/
├── components/
│   ├── Users.jsx          # Main component for displaying users
│   └── Users.css          # Styling for Users component
├── services/
│   └── userService.js     # API service for fetching user data
├── App.jsx                # Main App component
├── App.css                # App styles
└── main.jsx               # React DOM entry point
```

## Features

✅ **useEffect Hook** - Fetches data when component mounts  
✅ **useState for State Management** - Manages users, loading, and error states  
✅ **Loading State** - Shows loading indicator while fetching data  
✅ **Error Handling** - Displays error messages and retry button  
✅ **Separated Service Layer** - API logic in `userService.js`  
✅ **Responsive Design** - Works on desktop and mobile devices  
✅ **Dynamic Rendering** - Uses map() to render user list  

## Installation

1. Navigate to the project directory:
```bash
cd labmstfs
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will typically run on `http://localhost:5173`

## Building for Production

```bash
npm run build
```

## API Used

- **Endpoint**: `https://jsonplaceholder.typicode.com/users`
- **Type**: GET
- **Response**: Array of user objects with name, email, and other details

## Components Explanation

### Users.jsx
- Uses `useEffect` to fetch data on component mount
- Manages three states: `users`, `loading`, and `error`
- Displays loading state, error state, or user list based on current state
- Renders responsive grid of user cards

### userService.js
- Contains `fetchUsers()` function for fetching all users
- Contains `fetchUserById()` function for fetching a specific user
- Handles errors and provides clear error messages
- Uses modern async/await syntax

## Key Concepts

1. **useEffect Hook**: Runs after component render to fetch data
2. **Empty Dependency Array**: `[]` ensures the effect runs only once on mount
3. **Try-Catch-Finally**: Proper error handling for async operations
4. **State Management**: Manages loading, error, and data states separately
5. **Conditional Rendering**: Different UI based on loading/error/success states

## Improvements Made

✅ Loading state indicator  
✅ Error handling with retry button  
✅ Separated API logic into service file  
✅ Comprehensive comments and documentation  
✅ Responsive grid layout  
✅ Styled user cards with hover effects  
✅ Proper error logging  

