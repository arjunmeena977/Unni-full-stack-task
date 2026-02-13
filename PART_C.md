# Part C: Backend Debug & Security

## 1. Identified Issues

1.  **Security Vulnerability: SQL Injection**:
    -   **Problem**: Direct concatenation of user input (`req.query.category`) into the SQL query string (`"SELECT * FROM reports WHERE category = '" + category + "'"`) allows an attacker to manipulate the query (e.g., `' OR '1'='1`).
    -   **Impact**: Data leakage (viewing all reports), data modification, or deletion.

2.  **Security/Best Practice: Error Handling**:
    -   **Problem**: Catch block returns a generic `500` error but swallows the actual error message (`res.status(500).json({ error: "Check DB" })`). While generic messages are good for security, completely hiding the nature of the error makes debugging impossible. More importantly, using `async/await` without proper `next(err)` handling in Express (prior to v5) requires explicit error handling, though the `try/catch` block here technically works.
    -   **Weakness**: No validation on `category` before using it.

3.  **Best Practice: `verifyToken` usage**:
    -   **Problem**: Without seeing `verifyToken`, assuming it incorrectly handles errors or doesn't pass control could break the app. But assuming standard middleware, it's fine. The main issue is the `req.query` handling. Also, `res.send("No reports found")` sends plain text while `res.json` sends JSON. API should be consistent (always JSON).

## 2. Refactored Version

```javascript
app.get('/api/admin/reports', verifyToken, async (req, res) => {
  const { category } = req.query;

  // 1. Input Validation
  if (!category || typeof category !== 'string') {
    return res.status(400).json({ error: 'Invalid category parameter' });
  }

  try {
    // 2. Parameterized Query (Prevents SQL Injection) - SQLite/Sequelize compatible
    const query = "SELECT * FROM reports WHERE category = :category";
    const result = await db.query(query, { 
      replacements: { category },
      type: db.QueryTypes.SELECT 
    });

    if (result.length === 0) {
      // 3. Consistent JSON Response
      return res.status(404).json({ message: "No reports found" });
    }

    res.json(result);
  } catch (e) {
    console.error(e); // Log error internally for debugging
    res.status(500).json({ error: "Internal Server Error" });
  }
});
```

## 3. Explanation of Improvements

1.  **Parameterized Queries (Named Replacements)**: By using placeholders (`:category`) and the `replacements` option, Sequelize handles the escaping of the input. This prevents the database from executing malicious SQL injected into the string.
2.  **Input Validation**: We check if `category` exists and is a string before even hitting the database. This saves resources and prevents unexpected behavior.
3.  **Consistent Response Format**: Changed `res.send("No reports found")` to `res.status(404).json({...})`. This ensures the client always receives JSON, making the API predictable and easier to consume.
