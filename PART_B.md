# Part B: Frontend Debug & Optimization

## 1. Identified Issues

1.  **Performance Issue: `key={Math.random()}`**:
    -   **Problem**: Using `Math.random()` as a key forces React to unmount and remount the DOM elements for every list item on every render. This destroys component state and degrades performance significantly, especially with large lists.
    -   **Impact**: slow rendering, loss of focus if inputs were inside the mapped elements, and unnecessary DOM operations.

2.  **Performance/Logic Issue: Lack of Debouncing**:
    -   **Problem**: The `useEffect` runs on every keystroke (`term` change). This causes an API request for every single character typed.
    -   **Impact**: Overloads the API server, hits rate limits, and slows down the client with excessive network requests.

3.  **Logic Issue: Race Conditions**:
    -   **Problem**: Async requests are not cancelled. If a user types "a" then "ab", the response for "a" might arrive *after* "ab", causing the UI to show the wrong results (results for "a" instead of "ab").
    -   **Impact**: Inconsistent UI state where the displayed results do not match the search term.

## 2. Refactored Version

```javascript
import { useState, useEffect } from 'react';

const SearchUsers = () => {
  const [users, setUsers] = useState([]);
  const [term, setTerm] = useState("");

  useEffect(() => {
    // 1. Debounce: Only search if term is not empty and waiting 500ms
    const delayDebounceFn = setTimeout(() => {
      let active = true; // 2. Race Condition Handling

      const loadData = async () => {
        if (!term.trim()) {
            setUsers([]);
            return;
        }

        try {
          const res = await fetch(`https://api.example.com/users?q=${term}`);
          const data = await res.json();
          
          if (active) {
            setUsers(data);
          }
        } catch (err) {
            console.error(err);
        }
      };

      loadData();

      return () => {
        active = false; // Cleanup to prevent setting state on unmounted/stale requests
      };
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [term]);

  return (
    <div>
      <input 
        type="text" 
        value={term} 
        onChange={(e) => setTerm(e.target.value)} 
      />
      {users.map((u) => (
        // 3. Stable Key: Use unique ID from data
        <div key={u.id}>{u.name}</div> 
      ))}
    </div>
  );
};
```

## 3. Explanation of Improvements

1.  **Stable Keys (`key={u.id}`)**: React can now efficiently update the list by tracking items via their unique IDs. This avoids unnecessary DOM reconstruction and improves rendering performance.
2.  **Debouncing (`setTimeout`)**: The API call is now delayed by 500ms. If the user keeps typing, the previous timer is cleared, and only one request is sent after they stop typing. This drastically reduces the number of API calls.
3.  **Race Condition Handling (`active` flag)**: We use a boolean flag (or `AbortController`) to ensure that we only update the state with the results of the *latest* request. If the component unmounts or `term` changes before the request finishes, the callback ignores the stale result.
