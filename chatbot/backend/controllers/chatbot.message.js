import Bot from "../models/bot.model.js";
import User from "../models/user.model.js";

export const Message=async(req,res)=>{
   try {
    const {text}=req.body;
 
    if(!text?.trim()){
        return res.status(400).json({error:"Text cannot be empty"});
    }

    const user=await User.create({
        sender:"user",
        text
    })

    // Data
    const botResponses = {
  "hello": "Hi, How I can help you!!",
  "can we become friend": "Yes",
  "how are you": "I'm just a bot, but I'm doing great! How about you?",
  "what is your name?": "I’m ChatBot, your virtual assistant.",
  "who made you": "I was created by developers to help answer your questions.",
  "tell me a joke": "Why don’t skeletons fight each other? They don’t have the guts!",
  "what is the time": "I can’t see a clock, but your device should know.",
  "bye": "Goodbye! Have a great day.",
  "thank you": "You’re welcome!",
  "i love you": "That’s sweet! I’m here to help you anytime.",
  "where are you from": "I live in the cloud — no rent, no bills!",
  "what can you do": "I can chat with you, answer questions, and keep you company.",

  "what is python": "Python is a high-level, interpreted programming language known for simplicity and versatility.\n• Easy to read/write due to clean syntax (similar to English)\n• Dynamically typed and supports multiple paradigms (OOP, functional, procedural)\n• Extensive libraries for AI, data science, web, automation\n• Example: Used in Google, YouTube, Instagram, and machine learning applications",

  "what is java?": "Java is a platform-independent, object-oriented programming language.\n• Famous for 'Write Once, Run Anywhere' due to JVM (Java Virtual Machine)\n• Used in enterprise systems, Android development, cloud apps\n• Provides features like garbage collection, strong memory management\n• Example: Banking systems, Android apps, large-scale enterprise applications",

  "what is recursion": "Recursion is when a function calls itself to solve smaller parts of a problem.\n• Useful for problems that can be divided into subproblems (divide-and-conquer)\n• Requires a **base condition** to stop infinite looping\n• Commonly used in: factorial calculation, Fibonacci sequence, tree/graph traversal\n• Example in coding interview: 'Write a recursive function to reverse a linked list'",

  "who is prime minister of india?": "Narendra Modi is the Prime Minister of India since May 2014.\n• Belongs to Bharatiya Janata Party (BJP)\n• Represents Varanasi constituency\n• Key initiatives: Digital India, Startup India, Swachh Bharat, Make in India\n• Interview Tip: Link to governance or technology (e.g., Digital India impact on IT industry)",

  "what is g20": "The G20 (Group of Twenty) is an intergovernmental forum of 19 countries + the European Union.\n• Founded in 1999 to address global financial stability\n• Members include India, USA, China, Japan, EU, etc.\n• Discusses economic growth, climate change, sustainable development\n• Recent: India hosted G20 summit in 2023",

  "tell me about yourself": "This is usually the first interview question.\nStructure:\n• Start with a brief intro (name, background, education/work)\n• Highlight your skills (technical + soft skills)\n• Share achievements (projects, internships, leadership roles)\n• Conclude with why you’re excited about this role\nExample: 'I am a Computer Science graduate skilled in Python and SQL. I completed an internship at XYZ where I optimized a database query, improving performance by 30%. I’m passionate about problem-solving and eager to contribute to your team’s success.'",

  "why should we hire you": "HR wants to see your value-add.\n• Emphasize skills that match job requirements\n• Show enthusiasm and cultural fit\n• Example: 'I bring strong coding skills in Python and SQL, along with problem-solving ability proven through hackathons. I am also a quick learner and adapt well to team environments. I believe I can contribute to both technical delivery and innovative ideas.'",

  "what is leadership": "Leadership is the ability to inspire and guide others toward achieving goals.\n• Key traits: vision, communication, accountability, decision-making\n• Example in interview: 'I led a college project team of 4, where I divided tasks, coordinated communication, and ensured deadlines. We successfully delivered a working prototype before schedule.'",

  "who is virat kohli": "Virat Kohli is one of India’s greatest batsmen and former captain.\n• Known for consistency, fitness, and aggressive play\n• Holds record for fastest century in ODIs for India\n• Nicknamed 'Chase Master' for his performance in run-chases\n• Interview Tip: If asked about sports management, relate his discipline & fitness to leadership skills",

  "what is ipl": "The Indian Premier League (IPL) is a professional T20 cricket league started in 2008.\n• Played annually in India, franchise-based teams\n• Combines cricket + entertainment (biggest sports league in India)\n• Significant for sports business, sponsorships, brand endorsements\n• Example: Chennai Super Kings (CSK) & Mumbai Indians (MI) are top teams",

  // --------- MANY MORE QUESTIONS ADDED BELOW ----------
  "what is html": "HTML (HyperText Markup Language) is the standard markup language for building web pages.\n• It defines the page structure using tags like <html>, <head>, <body>, <div>, <p>, <a>\n• Not a programming language — it describes content structure\n• Works with CSS (styling) and JavaScript (behavior)",

  "what is css": "CSS (Cascading Style Sheets) controls the presentation of HTML.\n• Used for layout, colors, typography, responsiveness\n• Modern layout tools: Flexbox and CSS Grid\n• Example: `display:flex; justify-content:center;` centers items horizontally",

  "what is javascript": "JavaScript is a client-side scripting language for web pages and also used on the server (Node.js).\n• Enables interactivity (DOM manipulation), async operations (fetch, promises)\n• ES6+ features include arrow functions, modules, async/await\n• Example: `document.getElementById('btn').addEventListener('click', ()=>{})`",

  "what is nodejs": "Node.js is a JavaScript runtime built on Chrome's V8 engine for running JS on the server.\n• Great for I/O-heavy apps (APIs, chat, streaming)\n• Uses npm for packages\n• Example frameworks: Express, Koa, Fastify",

  "what is express": "Express is a minimal Node.js web framework for building APIs and web apps.\n• Easy routing (`app.get('/path', handler)`) and middleware support\n• Often used with Mongoose for MongoDB", 

  "what is react": "React is a JavaScript library for building UI components.\n• Uses components, JSX, props and state\n• Virtual DOM improves performance\n• Popular ecosystem: React Router, Redux (or Context), Next.js for SSR",

  "what is vite": "Vite is a fast frontend build tool and dev server — commonly used with React and Vue.\n• Very fast cold-start dev server using native ES modules\n• Builds optimized bundles for production",

  "what is mongodb": "MongoDB is a NoSQL document database storing JSON-like documents (BSON).\n• Flexible schemas, good for rapid development\n• Query language supports indexing, aggregation pipeline\n• Often used with Mongoose in Node.js projects",

  "what is sql": "SQL (Structured Query Language) is used to manage relational databases.\n• Key operations: SELECT, INSERT, UPDATE, DELETE\n• Normalize data into tables; use JOINs to combine related tables",

  "difference between sql and nosql": "SQL is relational (tables, fixed schemas) and NoSQL is non-relational (documents, key-value, flexible schemas).\n• SQL: strong consistency, complex joins\n• NoSQL: scalability & flexibility, good for hierarchical data",

  "what is rest api": "REST is an architectural style for APIs using HTTP methods (GET, POST, PUT, DELETE).\n• Resources are identified by URLs\n• Use proper status codes (200, 201, 400, 401, 404, 500)\n• Stateless between requests",

  "what is graphql": "GraphQL is a query language for APIs where clients request exactly the fields they need.\n• Single endpoint, flexible queries, type system\n• Commonly used with Apollo or Relay",

  "what is jwt": "JWT (JSON Web Token) is a compact token format for securely transmitting information.\n• Used for stateless authentication\n• Contains header.payload.signature; do not store sensitive data in payload",

  "how to create-react-app": "Use Vite or CRA. Vite example:\n```\nnpm create vite@latest my-app --template react\ncd my-app\nnpm install\nnpm run dev\n```",

  "how to create express server": "Minimal Express server:\n```js\nimport express from 'express';\nconst app = express();\napp.use(express.json());\napp.get('/', (req,res)=>res.send('Hello'));\napp.listen(3000);\n```",

  "how to connect mongodb with mongoose": "Install mongoose and connect:\n```js\nimport mongoose from 'mongoose';\nmongoose.connect(process.env.MONGO_URI)\n  .then(()=>console.log('Connected'))\n  .catch(err=>console.error(err));\n```",

  "common git commands": "git init, git add ., git commit -m 'msg', git branch, git checkout, git push, git pull, git clone",

  "how to resolve merge conflict": "Open conflicting files, look for `<<<<<<<`, edit to desired code, remove markers, then `git add` and `git commit`.",

  "how to create branch": "git checkout -b feature/awesome or git switch -c feature/awesome",

  "how to push branch": "git push -u origin your-branch-name",

  "how to revert commit": "Use `git revert <commit>` to create a new commit that undoes changes, or `git reset --hard <commit>` (dangerous—rewrites history)",

  "what is array": "An array is an ordered collection of elements accessible by index starting from 0. Example: `[1,2,3]`",

  "what is object in javascript": "An object is a collection of key-value pairs. Example: `const user = {name: 'Zaid', age: 20}`",

  "what is closure": "Closure is when a function remembers its outer lexical scope even when executed outside that scope. Useful for data privacy and factories.",

  "what is hoisting": "Hoisting moves declarations to top of scope. `var` declarations are hoisted; `let`/`const` are hoisted but not initialized (temporal dead zone).",

  "what is promise": "A Promise is an object representing an eventual completion (or failure) of an async operation. Methods: `then`, `catch`, `finally` and can be awaited with `async/await`.",

  "what is async await": "`async` marks a function that returns a Promise. `await` pauses until a Promise resolves. Makes async code look synchronous.",

  "how to debug node": "Use `console.log`, or run `node --inspect` and open Chrome DevTools, or use VSCode debugger with breakpoints.",

  "how to debug react": "Use browser React DevTools, console logs, or place breakpoints in browser devtools or VSCode with source maps.",

  "common http status codes": "200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Internal Server Error",

  "how to fix cors error": "Enable CORS on backend: `app.use(require('cors')())` or configure origin whitelisting. Alternatively set proxy during dev.",

  "what is cors": "CORS (Cross-Origin Resource Sharing) is a browser security feature that restricts cross-origin HTTP requests unless allowed by server.",

  "how to reset password in mongodb atlas": "Go to Database Access → edit user → reset password; update your app's MONGO_URI accordingly.",

  "how to create mongodb atlas cluster": "Atlas → New Project → Build a Cluster → Choose Shared (Free) → Select Region → Create Deployment → Add DB user and whitelist IP",

  "how to whitelist ip atlas": "Atlas → Network Access → Add IP Address → Add Current IP or 0.0.0.0/0 for dev",

  "how to seed mongodb with sample data": "Create a script that uses Mongoose models to insert documents, run it with `node seed.js` or use `mongoimport` for JSON/CSV",

  "what is aggregation pipeline": "MongoDB aggregation pipeline processes data through stages (match, group, project, sort) for complex queries and transforms.",

  "what is indexing database": "Indexing speeds queries by creating data structures. Use indexes on frequently queried fields but avoid over-indexing (writes cost).",

  "how to optimize sql query": "Use indexes, avoid `SELECT *`, prefer joins over subqueries where appropriate, check query plans, and minimize network round-trips.",

  "what is big o notation": "Big-O describes algorithm time/space complexity asymptotically. Examples: O(1) constant, O(n) linear, O(n log n) typical sorts, O(n^2) nested loops.",

  "what is binary search": "Binary search finds an element in sorted array in O(log n) by halving the search range each step.",

  "what is merge sort": "Merge sort is a divide-and-conquer sorting algorithm with O(n log n) time and stable sort behavior. It divides array, sorts halves, and merges.",

  "what is quick sort": "Quick sort picks a pivot, partitions array, and recursively sorts partitions. Average O(n log n), worst O(n^2) without good pivot strategy.",

  "how to prepare for coding interview": "Practice data structures & algorithms daily, solve problems on sites like LeetCode, practice mock interviews, and review fundamentals (arrays, trees, graphs, hashing).",

  "how to write resume for software job": "Keep it concise (1 page if early career), list tech stack, highlight measurable achievements (e.g., 'reduced load time by 30%'), include links to GitHub/portfolio.",

  "what is responsive design": "Responsive design adapts layout to different screen sizes using CSS media queries, fluid grids, and flexible images (mobile-first approach recommended).",

  "how to center div vertically": "Use Flexbox: `display:flex; justify-content:center; align-items:center;` on the parent to center both axes.",

  "how to make api request from react": "Use fetch or axios. Example:\n```js\nconst res = await fetch('/api/data');\nconst json = await res.json();\n```",

  "how to upload file to cloudinary": "Use Cloudinary SDK or signed upload. Client sends file to backend, backend signs and uploads to Cloudinary, returns URL to client.",

  "how to secure jwt": "Store JWT in httpOnly cookies (not localStorage) to mitigate XSS, use refresh tokens, and set short expiry for access tokens.",

  "how to hash password": "Use bcrypt: `const hash = await bcrypt.hash(password, saltRounds)` and compare with `bcrypt.compare()`.",

  "what is oauth": "OAuth is an authorization framework allowing apps to access resources on behalf of the user (e.g., 'Login with Google') without sharing credentials.",

  "difference between authentication and authorization": "Authentication verifies who you are (login). Authorization determines what you can do (roles & permissions).",

  "what is docker": "Docker packages applications into containers for consistent environments. Use Dockerfiles to describe images and `docker run` to start containers.",

  "how to write unit test": "Use testing frameworks like Jest or Mocha. Keep tests small, mock external dependencies, and assert one behavior per test.",

  "what is tdd": "Test-Driven Development: write failing tests first, implement code to pass tests, then refactor. Cycle: Red -> Green -> Refactor.",

  "how to improve coding speed": "Practice patterns, learn keyboard shortcuts, templates/snippets, and focus on fundamentals. Break tasks into smaller steps.",

  "how to get better at algorithms": "Study core topics, rewrite solutions from memory, analyze complexity, and implement variations of problems.",

  "healthy study routine": "Pomodoro method: 25min focused work + 5min break; take longer breaks after 4 sessions. Sleep, exercise, and consistent schedule help retention.",

  "basic meal for muscle gain": "Include protein (chicken, eggs, lentils), carbs (rice, oats), healthy fats (nuts, olive oil), and vegetables. Track calories & protein (1.6–2.2 g/kg body weight).",

  "how to do push ups correctly": "Keep a straight line from head to heels, hands under shoulders, lower chest to ~1–2 inches from floor, push up using chest & triceps.",

  "how to warm up before gym": "5–10 minutes cardio + dynamic stretches for the working muscles (leg swings, arm circles, hip openers).",

  "simple motivation quote": "Small progress every day adds up. Keep going — consistency beats intensity.",

  "give me a riddle": "I speak without a mouth and hear without ears. I have nobody, but I come alive with wind. What am I?\nAnswer: An echo.",

  "tell me a short story": "Once a small bug kept trying to move a rock; after many tries it found a crack and with persistence moved it. The rock represented obstacles; persistence moved them.",

  "how to convert celsius to fahrenheit": "F = C * 9/5 + 32. Example: 0°C = 32°F, 100°C = 212°F.",

  "how to convert kg to lbs": "Multiply by 2.20462. Example: 66 kg ≈ 145.5 lbs.",

  "what is ipv4": "IPv4 is the 32-bit Internet Protocol version 4 addressing system (e.g., 192.168.0.1).",

  "what is dns": "DNS translates domain names to IP addresses (like a phonebook for the internet).",

  "who is the goat": "Zaid Ahmad",

  "what is ssl tls": "SSL/TLS are cryptographic protocols that secure HTTP traffic (HTTPS) using certificates and encryption.",

  "what is https": "HTTPS is HTTP over TLS/SSL, providing encrypted, authenticated communication between browser and server.",

  "how to compress images for web": "Use tools like ImageOptim, TinyPNG, or serve WebP; resize to display size and use lazy loading.",

  "how to check node version": "Run `node -v` in terminal. Recommended LTS version >= 16 for modern projects.",

  "how to check npm version": "Run `npm -v` in terminal.",

  "how to install global package npm": "Use `npm install -g <package>` (careful — prefer using npx for one-off tools).",

  "what is npx": "npx runs npm package binaries without installing them globally (e.g., `npx create-react-app my-app`).",

  "how to deploy node app to heroku": "Use Heroku CLI: `heroku create`, `git push heroku main`, set config vars in dashboard. (Heroku free tier changed — check plan.)",

  "how to deploy react app": "Build with `npm run build` and host on Netlify, Vercel, or serve with static hosting. Vercel works great with Git integrations.",

  "how to generate ssh key": "Use `ssh-keygen -t ed25519 -C 'your_email@example.com'`, then add the public key to GitHub/GitLab.",

  "how to check running processes port": "Use `lsof -i :PORT` (macOS/Linux) or `netstat -ano | findstr :PORT` (Windows) to find the PID blocking a port.",

  "explain rest vs graphql": "REST uses multiple endpoints per resource; GraphQL uses a single endpoint allowing clients to request precisely the data they need.",

  "explain cps and tps in db": "CPS/TPS usually mean operations per second (commits/transactions). Higher TPS indicates better throughput; latency matters too.",

  "how to speed up website": "Optimize images, minify assets, use CDN, cache responses, lazy load, and reduce render-blocking JS/CSS.",

  "how to learn web dev fast": "Build projects daily, read docs, learn HTML/CSS/JS first, then pick a framework (React) and a backend (Node/Express) and connect them.",

  "what is pair programming": "Two developers work together at one workstation: driver writes code, navigator reviews and guides. Great for knowledge sharing.",

  "explain oauth2 flow": "User logs into provider (Google), provider returns auth code to app, app exchanges code for access token to call APIs on the user's behalf.",

  "how to create rest api with express and mongodb": "Create Express routes, use Mongoose models to interact with MongoDB, enable JSON body parsing, and implement CRUD endpoints.",

  "how to stop node server": "In terminal press `Ctrl+C` to stop the running Node process.",

  "what is linting": "Linting checks code for style and errors; ESLint is popular for JS/TS projects to keep code consistent.",

  "how to center text in css": "Use `text-align:center;` on the container or flexbox for block centering.",

  "what is semantic html": "Using HTML tags that convey meaning (e.g., `<header>`, `<main>`, `<article>`) for accessibility and SEO.",

  "how to secure express app": "Validate input, use helmet for HTTP headers, sanitize data, rate limit, enable CORS properly, and store secrets securely.",

  "how to reset git credentials": "On Windows, clear credentials from Credential Manager. Or run `git config --global --unset credential.helper` and re-authenticate on next push.",

  "how to view git history": "Use `git log --oneline --graph --decorate` for a compact, visual history.",

  "good luck": "Thanks — you’ve got this! If you want help building a project, I can give a step-by-step plan.",

  // end of extended responses
};


const normalizedText = text.toLowerCase().trim();

const botResponse = botResponses[normalizedText] || "Sorry, I don't understand that!!!";

const bot = await Bot.create({
    text: botResponse
})

return res.status(200).json({
    userMessage:user.text,
    botMessage:bot.text,
})
   } catch (error) {
    console.log("Error in Message Controller:", error);
    return res.status(500).json({error:"Internal Server Error"});
   }
}