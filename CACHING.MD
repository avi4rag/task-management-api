# Caching Strategy Documentation

## Cached Endpoint

GET /api/tasks

---

# Why This Endpoint Was Chosen

This endpoint is frequently accessed and mainly performs read operations.

Caching helps:
- Reduce database queries
- Improve response speed
- Lower server load

---

# Cache Implementation

An in-memory cache object stores:
- Task data
- Timestamp of cache creation

Example:

```js
let taskCache = {
   data: null,
   timestamp: null
};
```

---

# Cache Duration

The cache remains valid for:
- 60 seconds

If the cache is younger than 60 seconds:
- Cached data is returned

Otherwise:
- Fresh database data is fetched

---

# Cache Invalidation

Cache automatically clears whenever:
- A task is created
- A task is updated
- A task is deleted

Example:

```js
taskCache = {
   data: null,
   timestamp: null
};
```

This prevents stale data from being returned.

---

# Limitations of In-Memory Caching

1. Cache resets if server restarts
2. Cache is not shared across multiple servers
3. Not scalable for large production systems
4. Memory usage increases with larger datasets

---

# Future Improvements

For larger applications:
- Redis can be used
- Distributed caching can be implemented