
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

---
