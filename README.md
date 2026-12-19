# JSON Sentinel

A powerful JSON comparison tool that highlights structural differences, added, removed, and modified values between two JSON objects with clear, easy-to-understand visualizations.

- Format and validate both sides
- Side-by-side diff (keys are sorted so order doesn't matter)
- List of changes with filters by type
- Copy the differences as plain text
- Ignore keys like `updatedAt` everywhere, or a single path like `customer.phone`

Your inputs and ignored keys are saved in the browser, so they're still there after a refresh.

## Run it

```bash
npm install
npm run dev
```

Stack: React, TypeScript, Vite, Monaco Editor.
