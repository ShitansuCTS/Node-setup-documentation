
## 1️⃣ Install Node.js (via VS Code)

### Step 1: Download Node.js

* Go to 👉 [https://nodejs.org](https://nodejs.org)
* Download **LTS version**
* Install with default settings

### Step 2: Verify Installation

Open **VS Code Terminal** and run:

```bash
node -v
npm -v
```

If versions appear, Node.js is installed ✅

---

## 2️⃣ Create Project Folder

```bash
mkdir simple-node-server
cd simple-node-server
```

Open this folder in **VS Code**.

---

## 3️⃣ Initialize npm

Run:

```bash
npm init -y
```

This creates a default **package.json** file.

Example:

```json
{
  "name": "simple-node-server",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  }
}
```

---

## 4️⃣ Install nodemon (Auto Restart Server)

```bash
npm install nodemon --save-dev
```

Update **package.json**:

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

---

## 5️⃣ Create Server File

Create a file named **server.js**

```js
const http = require("http");

// server creation
const app = http.createServer((req, res) => {
  res.write("Server is running.....");
  res.end();
});

// server listening
app.listen(3000, () => {
  console.log("Server running on port 3000");
});

```

---

## 6️⃣ Start the Server

### Normal mode:

```bash
npm start
```

### Development mode (auto reload):

```bash
npm run dev
```

---

## 7️⃣ Test Routes in Browser

Open browser and try:

* [http://localhost:3000/](http://localhost:3000/)

---


```
simple-node-server/
│
├── node_modules/
├── package.json
├── package-lock.json
├── server.js
└── README.md
```













# JavaScript Learning Roadmap

This roadmap lists the **core JavaScript concepts** in a gradual order from beginner to advanced. It’s perfect for students to follow step by step.

---

## 🟢 Beginner Level
1. What is JavaScript
2. Variables
3. Data Types
4. Operators
5. Conditions
6. Loops
7. Functions
8. Arrays
9. Objects

---

## 🟡 Intermediate Level
10. Scope
11. `this` keyword
12. Arrow Functions
13. Array Methods
14. Destructuring
15. Spread Operator
16. Asynchronous JavaScript
17. Promises
18. `async / await`
19. Error Handling

---

## 🔵 Advanced Level
20. Execution Context
21. Call Stack
22. Event Loop
23. Closures
24. Prototypes
25. Classes
26. Modules
27. Memory Management
28. Performance Optimization
29. Design Patterns

---

## 🎯 Practice & Usage
30. DOM Manipulation
31. API Calls
32. Mini Projects

---

## ✅ Suggested Learning Flow
> Basics → Functions → Data Structures → Async → Advanced Concepts → Practice






