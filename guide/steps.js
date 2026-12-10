// Generated from the project files. Each step: text + the exact code.
window.GUIDE_STEPS = [
  {
    "stage": "Start here",
    "kind": "read",
    "title": "What we are building",
    "diagram": true,
    "intro": "Read this first. It explains what TurtleID does, which tools it is made with, and a few words you will meet in every later step.",
    "what": "TurtleID is a small tablet app for a field research team studying eastern box turtles. A researcher photographs a turtle's shell, the app records the date, time and GPS position, and then the researcher compares the photo with every turtle already saved and decides: <b>this is a turtle we know</b>, <b>this is a new turtle</b>, or <b>not sure yet</b>. Everything is stored on the tablet, so it works in the woods with no internet.<ul><li><b>Expo</b>: a toolkit that runs our JavaScript code on an Android tablet through the free <b>Expo Go</b> app, with no Android Studio needed.</li><li><b>React Native</b>: lets us build real phone and tablet screens with JavaScript and React.</li><li><b>React Navigation</b>: moves between screens (Home, New observation, Review matches, Turtle profile, Settings).</li><li><b>expo-sqlite</b>: a SQLite database stored as one file (<code>turtleid.db</code>) on the tablet.</li><li><b>expo-image-picker</b>, <b>expo-location</b>, <b>expo-file-system</b>, <b>expo-sharing</b>: the camera, GPS, saving photos, and sending a CSV file.</li></ul>",
    "why": "You will rebuild the app one file at a time, in the order the files depend on each other: first the database, then small helper functions, then reusable building blocks, then the screens, and last <code>App.js</code>, which ties them together. Key ideas you need:<ul><li><b>Component</b>: a JavaScript function that returns what to draw, for example a button or a whole screen.</li><li><b>State</b>: data a screen remembers, such as the text in a search box. Changing state redraws the screen.</li><li><b>Observation</b>: one photo of one turtle at one place and time. A <b>turtle</b> collects many observations over the years.</li><li><b>Human in the loop</b>: the app only suggests possible matches. A person always makes the final decision. Later, a machine-learning model can rank the suggestions, but it still never decides alone.</li></ul>",
    "links": [
      {
        "title": "Introduction to Expo (Expo docs)",
        "url": "https://docs.expo.dev/"
      },
      {
        "title": "React Native basics (React Native docs)",
        "url": "https://reactnative.dev/docs/getting-started"
      },
      {
        "title": "Quick start to React (react.dev)",
        "url": "https://react.dev/learn"
      }
    ],
    "walkthrough": []
  },
  {
    "stage": "Start here",
    "kind": "command",
    "title": "Install the tools",
    "intro": "Install these tools once. The commands below check that each one works. Run them in a terminal: in VS Code choose <b>Terminal</b>, then <b>New Terminal</b>.",
    "commands": "# Node.js 22 or newer (download the LTS version from nodejs.org)\nnode -v\nnpm -v\n\n# Git is optional, but useful for saving versions of your work\ngit --version",
    "what": "<ul><li><b>Node.js</b> (version 22 or newer): runs the Expo tools on your computer. <code>node -v</code> should print something like <code>v22.12.0</code>.</li><li><b>npm</b>: comes with Node. It downloads the libraries the app uses. <code>npx</code> also comes with Node and runs a tool without installing it first.</li><li><b>Visual Studio Code</b>: the editor where you create every file. Useful extensions: Expo Tools, ESLint, Prettier.</li><li><b>Expo Go</b> on the Android tablet (from the Google Play Store). It runs the app while you build it. Your tablet and computer must be on the <b>same Wi-Fi</b>.</li></ul>",
    "why": "With Expo Go you do not need Android Studio or a USB cable: your computer serves the code over Wi-Fi and the tablet runs it. This app uses Expo SDK 58, so install the newest Expo Go from the store, because older Expo Go versions cannot open SDK 58 projects.",
    "walkthrough": [
      "<code>node -v</code>: <code>-v</code> means \"version\". If you see <code>'node' is not recognized</code>, Node is not installed or you need to close and reopen VS Code.",
      "<code>npm -v</code>: npm is the Node Package Manager. It reads <code>package.json</code> and fills the <code>node_modules</code> folder.",
      "<code>git --version</code>: optional. Git keeps a history of your files so you can undo mistakes."
    ],
    "links": [
      {
        "title": "Download Node.js (nodejs.org)",
        "url": "https://nodejs.org/en/download"
      },
      {
        "title": "Visual Studio Code docs (code.visualstudio.com)",
        "url": "https://code.visualstudio.com/docs"
      },
      {
        "title": "Expo Go (expo.dev)",
        "url": "https://expo.dev/go"
      },
      {
        "title": "Set up your environment (Expo docs)",
        "url": "https://docs.expo.dev/get-started/set-up-your-environment/"
      }
    ]
  },
  {
    "stage": "Set up the project",
    "kind": "command",
    "title": "Make the folders",
    "intro": "Create the project from the official Expo blank template, then make the four folders inside <code>src</code> that hold all our code.",
    "commands": "# 1. Create the project (this makes the TurtleID folder)\nnpx create-expo-app@latest TurtleID --template blank@sdk-58\ncd TurtleID\n\n# 2. Make the folders for our code\n# On Windows (PowerShell, the VS Code default):\nmkdir src/components, src/database, src/helpers, src/screens\n# OR on macOS / Linux:\nmkdir -p src/components src/database src/helpers src/screens\n\n# 3. Open the folder in VS Code\ncode .",
    "what": "The template gives you a working starter app: <code>index.js</code>, <code>App.js</code>, <code>app.json</code>, <code>package.json</code>, <code>.gitignore</code>, a <code>LICENSE</code> and the <code>assets</code> folder with the app icons and splash image. The <code>mkdir</code> line then adds our own folders. When you finish, the tree looks like this:<ul><li><code>TurtleID/</code>: <code>App.js</code>, <code>index.js</code>, <code>app.json</code>, <code>package.json</code>, <code>assets/</code></li><li><code>TurtleID/src/database/</code>: all the SQL</li><li><code>TurtleID/src/helpers/</code>: photo, GPS, matching, date and CSV functions</li><li><code>TurtleID/src/components/</code>: reusable pieces such as buttons and cards</li><li><code>TurtleID/src/screens/</code>: one file per screen</li></ul>",
    "why": "Starting from the template means the icon images in <code>assets/</code> already exist (they are pictures, so you cannot type them). Making every folder now means each later step has a place to put its file. Keeping screens, components, helpers and the database apart means you always know where to look: SQL only lives in <code>src/database</code>, for example.",
    "walkthrough": [
      "<code>npx create-expo-app@latest</code>: runs Expo's project creator without installing it permanently.",
      "<code>--template blank@sdk-58</code>: the plain JavaScript starter for Expo SDK 58, the version this app is written for.",
      "<code>cd TurtleID</code>: <code>cd</code> = \"change directory\" (go into the folder). Run every later command from inside this folder.",
      "<code>mkdir</code> = \"make directory\" (make a folder). <code>-p</code> on macOS/Linux also creates the parent <code>src</code> folder. PowerShell does that by itself and takes a comma-separated list.",
      "<code>code .</code>: opens the current folder (<code>.</code>) in VS Code. If it does not work, use <b>File</b>, then <b>Open Folder</b>.",
      "The template may also create <code>AGENTS.md</code> and a <code>.claude</code> folder. The app does not use them, so you can leave or delete them."
    ],
    "links": [
      {
        "title": "create-expo-app (Expo docs)",
        "url": "https://docs.expo.dev/more/create-expo/"
      },
      {
        "title": "Terminal basics in VS Code (VS Code docs)",
        "url": "https://code.visualstudio.com/docs/terminal/basics"
      }
    ]
  },
  {
    "stage": "Set up the project",
    "kind": "file",
    "title": "List the libraries (package.json)",
    "file": "package.json",
    "lang": "json",
    "intro": "Replace the template's <code>package.json</code> (in the <code>TurtleID</code> folder) with this one, then run <code>npm install</code>.",
    "commands": "# Download every library listed in package.json:\nnpm install\n# OR let Expo choose the versions that fit SDK 58:\nnpx expo install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context expo-sqlite expo-image-picker expo-location expo-file-system expo-sharing",
    "what": "This file names the app, says which file starts it (<code>\"main\": \"index.js\"</code>), lists every library the app needs with its version, and defines short commands such as <code>npm start</code>. <code>npm install</code> reads it and downloads the libraries into a new <code>node_modules</code> folder.",
    "why": "Writing exact versions here means everyone who builds the app gets the same libraries, so the code in this guide works the same for you as it did for us. Expo libraries must match the Expo SDK version, which is why they all start with <code>~58</code>.",
    "walkthrough": [
      "<code>\"main\": \"index.js\"</code>: the first file to run. You write it near the end of the guide.",
      "<code>\"expo\": \"~58.0.26\"</code>: the tilde <code>~</code> means \"this version or a newer bug-fix release of 58.0\".",
      "<code>\"expo-sqlite\"</code>: the on-device database. <code>expo-image-picker</code> opens the camera, <code>expo-location</code> reads GPS.",
      "<code>\"@react-navigation/native-stack\"</code>: the screen-to-screen navigation. It needs <code>react-native-screens</code> and <code>react-native-safe-area-context</code> to work.",
      "<code>\"start\": \"expo start\"</code>: so <code>npm start</code> does the same as <code>npx expo start</code>.",
      "<code>node_modules</code> is generated. Never edit it, and never copy it to other computers: run <code>npm install</code> there instead."
    ],
    "links": [
      {
        "title": "package.json explained (npm docs)",
        "url": "https://docs.npmjs.com/cli/v10/configuring-npm/package-json"
      },
      {
        "title": "Installing Expo libraries (Expo docs)",
        "url": "https://docs.expo.dev/workflow/using-libraries/"
      }
    ],
    "code": "{\n  \"name\": \"turtleid\",\n  \"version\": \"1.0.0\",\n  \"main\": \"index.js\",\n  \"dependencies\": {\n    \"@react-navigation/native\": \"^7.5.2\",\n    \"@react-navigation/native-stack\": \"^7.21.1\",\n    \"expo\": \"~58.0.26\",\n    \"expo-file-system\": \"~58.0.14\",\n    \"expo-image-picker\": \"~58.0.10\",\n    \"expo-location\": \"~58.0.22\",\n    \"expo-sharing\": \"~58.0.23\",\n    \"expo-sqlite\": \"~58.0.18\",\n    \"expo-status-bar\": \"~58.0.5\",\n    \"react\": \"19.3.0\",\n    \"react-native\": \"0.88.1\",\n    \"react-native-safe-area-context\": \"~5.11.1\",\n    \"react-native-screens\": \"~4.30.1\"\n  },\n  \"scripts\": {\n    \"start\": \"expo start\",\n    \"android\": \"expo start --android\",\n    \"ios\": \"expo start --ios\",\n    \"web\": \"expo start --web\"\n  },\n  \"private\": true\n}\n"
  },
  {
    "stage": "Set up the project",
    "kind": "file",
    "title": "App settings and permissions (app.json)",
    "file": "app.json",
    "lang": "json",
    "intro": "Replace the template's <code>app.json</code> with this one. This is the app's settings file: its name, icons and the permission messages Android shows.",
    "what": "Expo reads <code>app.json</code> to know the app's name (<code>TurtleID</code>), its icons, that it supports tablets, and which phone features it needs: the camera and the fine and coarse location. The <code>plugins</code> list adds the native setup each library needs, including the sentence Android shows when it asks for permission.",
    "why": "Permissions are a privacy rule on Android: an app must say what it needs and why. Keeping these settings in one file means you change the app name or a permission message once. This app needs no passwords, server addresses or <code>.env</code> file, because it never talks to the internet: <code>app.json</code> is its only settings file.",
    "walkthrough": [
      "<code>\"orientation\": \"default\"</code>: the app works in portrait and landscape, which suits a tablet.",
      "<code>\"supportsTablet\": true</code>: on iPad, use the full tablet screen.",
      "<code>\"package\": \"edu.franklincollege.turtleid\"</code>: the app's unique Android id, written like a reversed web address.",
      "<code>\"permissions\": [\"CAMERA\", \"ACCESS_FINE_LOCATION\", ...]</code>: the Android permissions the app asks for.",
      "<code>\"cameraPermission\": \"TurtleID uses the camera...\"</code>: the message the user sees. Clear messages make people more likely to say yes.",
      "In Expo Go the permission prompt names Expo Go, not TurtleID. These settings take full effect when you make a real installed build later."
    ],
    "links": [
      {
        "title": "Configuration with app.json (Expo docs)",
        "url": "https://docs.expo.dev/workflow/configuration/"
      },
      {
        "title": "Permissions (Expo docs)",
        "url": "https://docs.expo.dev/guides/permissions/"
      }
    ],
    "code": "{\n  \"expo\": {\n    \"name\": \"TurtleID\",\n    \"slug\": \"TurtleID\",\n    \"version\": \"1.0.0\",\n    \"orientation\": \"default\",\n    \"icon\": \"./assets/icon.png\",\n    \"userInterfaceStyle\": \"light\",\n    \"ios\": {\n      \"supportsTablet\": true\n    },\n    \"android\": {\n      \"adaptiveIcon\": {\n        \"backgroundColor\": \"#E6F4FE\",\n        \"foregroundImage\": \"./assets/android-icon-foreground.png\",\n        \"backgroundImage\": \"./assets/android-icon-background.png\",\n        \"monochromeImage\": \"./assets/android-icon-monochrome.png\"\n      },\n      \"package\": \"edu.franklincollege.turtleid\",\n      \"permissions\": [\n        \"CAMERA\",\n        \"ACCESS_FINE_LOCATION\",\n        \"ACCESS_COARSE_LOCATION\"\n      ]\n    },\n    \"web\": {\n      \"favicon\": \"./assets/favicon.png\"\n    },\n    \"plugins\": [\n      \"expo-sqlite\",\n      \"expo-sharing\",\n      [\n        \"expo-image-picker\",\n        {\n          \"cameraPermission\": \"TurtleID uses the camera to photograph turtle shells.\",\n          \"photosPermission\": \"TurtleID imports existing turtle shell photos.\"\n        }\n      ],\n      [\n        \"expo-location\",\n        {\n          \"locationWhenInUsePermission\": \"TurtleID records where each turtle was found.\"\n        }\n      ]\n    ]\n  }\n}"
  },
  {
    "stage": "Set up the project",
    "kind": "file",
    "title": "Files Git should ignore (.gitignore)",
    "file": ".gitignore",
    "lang": "bash",
    "intro": "Check <code>.gitignore</code> in the <code>TurtleID</code> folder. The template already made it, so you only need to compare it with this one.",
    "what": "It lists files and folders that Git should not save, such as <code>node_modules/</code> (huge and easy to download again), the <code>.expo/</code> cache, and secret signing keys like <code>*.jks</code>.",
    "why": "If you use Git or GitHub, this keeps your history small and stops private keys from being uploaded by mistake. The app runs fine without it, but it is a good habit for every project.",
    "walkthrough": [
      "<code>node_modules/</code>: the trailing <code>/</code> means \"this folder and everything in it\".",
      "<code>*.jks</code>: <code>*</code> is a wildcard, so this matches every file ending in <code>.jks</code> (Android signing keys).",
      "<code>.env*.local</code>: local settings files that could hold secrets.",
      "Lines starting with <code>#</code> are comments."
    ],
    "links": [
      {
        "title": "gitignore (Git docs)",
        "url": "https://git-scm.com/docs/gitignore"
      }
    ],
    "code": "# Learn more https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files\n\n# dependencies\nnode_modules/\n\n# Expo\n.expo/\ndist/\nweb-build/\nexpo-env.d.ts\n\n# Native\n.kotlin/\n*.orig.*\n*.jks\n*.p8\n*.p12\n*.key\n*.mobileprovision\n\n# Metro\n.metro-health-check*\n\n# debug\nnpm-debug.*\nyarn-debug.*\nyarn-error.*\n\n# macOS\n.DS_Store\n*.pem\n\n# local env files\n.env*.local\n\n# typescript\n*.tsbuildinfo\n\n# generated native folders\n/ios\n/android\n"
  },
  {
    "stage": "Database",
    "kind": "file",
    "title": "Tables and all the SQL (database.js)",
    "file": "src/database/database.js",
    "lang": "javascript",
    "intro": "Create <code>src/database/database.js</code>. Every piece of SQL in the app lives in this one file: the four tables and every function that reads or writes them.",
    "what": "<ul><li><code>setupDatabase</code> runs each time the app starts. It creates the tables the first time and adds the four matching methods.</li><li><b>turtles</b>: one row per turtle (name, field code, sex, notes).</li><li><b>observations</b>: one row per photo, with when, where, which shell side, and a <code>status</code>: pending, confirmed, new_turtle or unresolved.</li><li><b>ml_models</b>: the matching methods. Only \"Manual review (no AI)\" works today. ORB, MegaDescriptor and DINOv2 are placeholders for the research.</li><li><b>predictions</b>: a log of what a method suggested and what the researcher decided, for measuring accuracy later.</li><li>Small functions such as <code>getAllTurtles</code>, <code>createObservation</code> and <code>setObservationDecision</code> that the screens call.</li></ul>",
    "why": "Screens never write SQL. They call these functions instead. That keeps one source of truth: if a column changes, you fix one file, not five screens. SQLite stores everything in one file on the tablet, so data survives when the app closes and works with no signal in the field. The <code>predictions</code> table matters for the research: it records how often a method's suggestion was accepted, which is exactly what the study measures.",
    "walkthrough": [
      "<code>CREATE TABLE IF NOT EXISTS turtles (...)</code>: create the table only if it is not there yet, so starting the app twice does not wipe or duplicate anything.",
      "<code>INTEGER PRIMARY KEY AUTOINCREMENT</code>: SQLite gives every new row the next id number by itself.",
      "<code>turtle_id INTEGER REFERENCES turtles(id)</code>: a <b>foreign key</b>. It links each photo to a turtle. It stays empty (NULL) until the researcher decides. <code>PRAGMA foreign_keys = ON</code> makes SQLite enforce the link.",
      "<code>'%' + searchText + '%'</code> with <code>LIKE ?</code>: finds the search text anywhere in the name or code. <code>%</code> means \"any characters\".",
      "<code>WHERE id = ?</code> with <code>[turtleId]</code>: the <code>?</code> is a <b>placeholder</b>. SQLite puts the value in safely. Never glue user text into SQL yourself, because that allows SQL injection.",
      "<code>LEFT JOIN observations ON observations.turtle_id = turtles.id</code>: join each turtle to its photos, but keep turtles that have none yet (that is what LEFT means). <code>COUNT</code> and <code>MAX</code> then give the number of encounters and the last date seen.",
      "<code>async</code> / <code>await</code>: talking to the database takes a moment. <code>await</code> waits for the answer without freezing the screen.",
      "<code>CASE WHEN id = ? THEN 1 ELSE 0 END</code>: in one UPDATE, turns the chosen method on and every other method off."
    ],
    "links": [
      {
        "title": "expo-sqlite (Expo docs)",
        "url": "https://docs.expo.dev/versions/latest/sdk/sqlite/"
      },
      {
        "title": "CREATE TABLE (SQLite docs)",
        "url": "https://www.sqlite.org/lang_createtable.html"
      },
      {
        "title": "Foreign keys (SQLite docs)",
        "url": "https://www.sqlite.org/foreignkeys.html"
      },
      {
        "title": "SQL injection explained (OWASP)",
        "url": "https://owasp.org/www-community/attacks/SQL_Injection"
      }
    ],
    "code": "// =============================================================\n// database.js  –  everything that talks to the SQLite database.\n//\n// SQLite is a small database that lives in ONE file on the tablet.\n// It works with no internet, which is exactly what we need in the field.\n//\n// Screens never write SQL themselves. They call the simple functions\n// in this file, e.g.  getAllTurtles(db)  or  createTurtle(db, {...}).\n// That keeps all the SQL in one place, so it is easy to find and fix.\n//\n// TABLES (see the database diagram for a picture):\n//   turtles       – one row per individual turtle\n//   observations  – one row per photo/encounter in the field\n//   ml_models     – the matching methods the app can use\n//   predictions   – what a model suggested for an observation\n// =============================================================\n\n// -------------------------------------------------------------\n// 1. SETUP – runs once every time the app starts.\n//    \"CREATE TABLE IF NOT EXISTS\" means: only create it the first time.\n// -------------------------------------------------------------\nexport async function setupDatabase(db) {\n  await db.execAsync(`\n    PRAGMA journal_mode = WAL;\n    PRAGMA foreign_keys = ON;\n\n    CREATE TABLE IF NOT EXISTS turtles (\n      id          INTEGER PRIMARY KEY AUTOINCREMENT,\n      label       TEXT NOT NULL,          -- friendly name, e.g. \"Shelly\"\n      field_code  TEXT,                   -- research code, e.g. \"107\"\n      sex         TEXT,                   -- \"male\", \"female\" or \"unknown\"\n      notes       TEXT,\n      created_at  TEXT NOT NULL           -- date/time in ISO format\n    );\n\n    CREATE TABLE IF NOT EXISTS observations (\n      id               INTEGER PRIMARY KEY AUTOINCREMENT,\n      turtle_id        INTEGER REFERENCES turtles(id), -- empty until confirmed\n      photo_uri        TEXT NOT NULL,     -- where the photo file is saved\n      shell_view       TEXT,              -- \"carapace\", \"plastron\", \"left\", \"right\"\n      observed_at      TEXT NOT NULL,     -- when the photo was taken\n      latitude         REAL,\n      longitude        REAL,\n      location_source  TEXT,              -- \"gps\", \"manual\" or \"none\"\n      location_text    TEXT,              -- typed place name if no GPS\n      notes            TEXT,\n      status           TEXT NOT NULL DEFAULT 'pending',\n                       -- \"pending\"    = not reviewed yet\n                       -- \"confirmed\"  = matched to an existing turtle\n                       -- \"new_turtle\" = this photo created a new turtle\n                       -- \"unresolved\" = researcher was not sure\n      model_id         INTEGER REFERENCES ml_models(id),\n      created_at       TEXT NOT NULL\n    );\n\n    CREATE TABLE IF NOT EXISTS ml_models (\n      id         INTEGER PRIMARY KEY AUTOINCREMENT,\n      name       TEXT NOT NULL,\n      version    TEXT,\n      method     TEXT,                    -- \"manual\", \"orb\", \"megadescriptor\", \"dinov2\"\n      file_name  TEXT,                    -- model file bundled with the app (later)\n      is_active  INTEGER NOT NULL DEFAULT 0  -- 1 = the one currently selected\n    );\n\n    CREATE TABLE IF NOT EXISTS predictions (\n      id                   INTEGER PRIMARY KEY AUTOINCREMENT,\n      observation_id       INTEGER NOT NULL REFERENCES observations(id),\n      model_id             INTEGER NOT NULL REFERENCES ml_models(id),\n      candidate_turtle_id  INTEGER NOT NULL REFERENCES turtles(id),\n      rank                 INTEGER,       -- 1 = best guess\n      score                REAL,          -- similarity score (NOT a probability)\n      inference_ms         INTEGER,       -- how long the model took\n      human_decision       TEXT DEFAULT 'pending', -- \"accepted\", \"rejected\", \"pending\"\n      created_at           TEXT NOT NULL\n    );\n  `);\n\n  // Add the starting list of models the very first time only.\n  // Only \"Manual review\" works today. The others are placeholders\n  // for the machine-learning experiments in the research plan.\n  const row = await db.getFirstAsync('SELECT COUNT(*) AS total FROM ml_models');\n  if (row.total === 0) {\n    await db.runAsync(\n      `INSERT INTO ml_models (name, version, method, is_active) VALUES\n        ('Manual review (no AI)', '1.0', 'manual', 1),\n        ('ORB feature matching', 'not installed', 'orb', 0),\n        ('MegaDescriptor-T-224', 'not installed', 'megadescriptor', 0),\n        ('DINOv2 Small', 'not installed', 'dinov2', 0)`\n    );\n  }\n}\n\n// Small helper: the current date and time as text, e.g. \"2026-11-23T18:04:12.000Z\"\nfunction now() {\n  return new Date().toISOString();\n}\n\n// -------------------------------------------------------------\n// 2. TURTLES\n// -------------------------------------------------------------\n\n// Every turtle, plus its newest photo and how many times it was seen.\n// \"searchText\" is optional – it filters by label or field code.\nexport async function getAllTurtles(db, searchText = '') {\n  const search = '%' + searchText + '%';\n  return await db.getAllAsync(\n    `SELECT turtles.*,\n            COUNT(observations.id)        AS encounter_count,\n            MAX(observations.observed_at) AS last_seen,\n            (SELECT photo_uri FROM observations o\n               WHERE o.turtle_id = turtles.id\n               ORDER BY o.observed_at DESC LIMIT 1) AS latest_photo\n       FROM turtles\n       LEFT JOIN observations ON observations.turtle_id = turtles.id\n      WHERE turtles.label LIKE ? OR turtles.field_code LIKE ?\n      GROUP BY turtles.id\n      ORDER BY last_seen DESC`,\n    [search, search]\n  );\n}\n\nexport async function getTurtle(db, turtleId) {\n  return await db.getFirstAsync('SELECT * FROM turtles WHERE id = ?', [turtleId]);\n}\n\n// Creates a turtle and gives back its new id number.\nexport async function createTurtle(db, turtle) {\n  const result = await db.runAsync(\n    'INSERT INTO turtles (label, field_code, sex, notes, created_at) VALUES (?, ?, ?, ?, ?)',\n    [turtle.label, turtle.field_code || null, turtle.sex || 'unknown', turtle.notes || null, now()]\n  );\n  return result.lastInsertRowId;\n}\n\nexport async function updateTurtle(db, turtleId, turtle) {\n  await db.runAsync(\n    'UPDATE turtles SET label = ?, field_code = ?, sex = ?, notes = ? WHERE id = ?',\n    [turtle.label, turtle.field_code || null, turtle.sex || 'unknown', turtle.notes || null, turtleId]\n  );\n}\n\n// -------------------------------------------------------------\n// 3. OBSERVATIONS (photos taken in the field)\n// -------------------------------------------------------------\n\n// Saves a new observation. It starts as \"pending\" with no turtle.\nexport async function createObservation(db, obs) {\n  const result = await db.runAsync(\n    `INSERT INTO observations\n       (photo_uri, shell_view, observed_at, latitude, longitude,\n        location_source, location_text, notes, status, model_id, created_at)\n     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)`,\n    [\n      obs.photo_uri,\n      obs.shell_view || null,\n      obs.observed_at,\n      obs.latitude ?? null, // \"??\" means: use null if the value is missing\n      obs.longitude ?? null,\n      obs.location_source || 'none',\n      obs.location_text || null,\n      obs.notes || null,\n      obs.model_id ?? null,\n      now(),\n    ]\n  );\n  return result.lastInsertRowId;\n}\n\nexport async function getObservation(db, observationId) {\n  return await db.getFirstAsync('SELECT * FROM observations WHERE id = ?', [observationId]);\n}\n\n// All photos of one turtle, newest first (its \"encounter history\").\nexport async function getObservationsForTurtle(db, turtleId) {\n  return await db.getAllAsync(\n    'SELECT * FROM observations WHERE turtle_id = ? ORDER BY observed_at DESC',\n    [turtleId]\n  );\n}\n\n// Photos that still need a decision (\"pending\" or \"unresolved\").\nexport async function getObservationsNeedingReview(db) {\n  return await db.getAllAsync(\n    `SELECT * FROM observations\n      WHERE status IN ('pending', 'unresolved')\n      ORDER BY observed_at DESC`\n  );\n}\n\n// The researcher's final decision about a photo.\n// status is \"confirmed\", \"new_turtle\" or \"unresolved\".\nexport async function setObservationDecision(db, observationId, turtleId, status) {\n  await db.runAsync('UPDATE observations SET turtle_id = ?, status = ? WHERE id = ?', [\n    turtleId,\n    status,\n    observationId,\n  ]);\n}\n\n// -------------------------------------------------------------\n// 4. MODELS (matching methods)\n// -------------------------------------------------------------\n\nexport async function getAllModels(db) {\n  return await db.getAllAsync('SELECT * FROM ml_models ORDER BY id');\n}\n\nexport async function getActiveModel(db) {\n  return await db.getFirstAsync('SELECT * FROM ml_models WHERE is_active = 1');\n}\n\n// Makes one model active and switches all the others off.\nexport async function setActiveModel(db, modelId) {\n  await db.runAsync('UPDATE ml_models SET is_active = CASE WHEN id = ? THEN 1 ELSE 0 END', [modelId]);\n}\n\n// Logs what the matching method suggested and what the researcher\n// decided. This is the \"experiment log\" the research needs.\nexport async function savePrediction(db, prediction) {\n  await db.runAsync(\n    `INSERT INTO predictions\n       (observation_id, model_id, candidate_turtle_id, rank, score,\n        inference_ms, human_decision, created_at)\n     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,\n    [\n      prediction.observation_id,\n      prediction.model_id,\n      prediction.candidate_turtle_id,\n      prediction.rank,\n      prediction.score ?? null,\n      prediction.inference_ms ?? null,\n      prediction.human_decision,\n      now(),\n    ]\n  );\n}\n\n// -------------------------------------------------------------\n// 5. EXPORT – every observation joined with its turtle, for CSV.\n// -------------------------------------------------------------\nexport async function getExportRows(db) {\n  return await db.getAllAsync(\n    `SELECT observations.id AS observation_id,\n            turtles.id AS turtle_id, turtles.label, turtles.field_code,\n            observations.observed_at, observations.shell_view,\n            observations.latitude, observations.longitude,\n            observations.location_source, observations.location_text,\n            observations.status, observations.notes, observations.photo_uri\n       FROM observations\n       LEFT JOIN turtles ON turtles.id = observations.turtle_id\n      ORDER BY observations.observed_at`\n  );\n}\n"
  },
  {
    "stage": "Helpers (the app's logic)",
    "kind": "file",
    "title": "Dates and labels (format.js)",
    "file": "src/helpers/format.js",
    "lang": "javascript",
    "intro": "Create <code>src/helpers/format.js</code>. It turns raw data from the database into words people can read.",
    "what": "<code>formatDate</code> turns a stored date such as <code>2026-11-23T18:04:12.000Z</code> into <code>Nov 23, 2026, 1:04 PM</code> in the tablet's local time. <code>formatLocation</code> shows GPS numbers, a typed place name, or \"No location\". <code>STATUS_LABELS</code> gives friendly words for each observation status.",
    "why": "The database stores dates in one exact, sortable format (ISO, in UTC). People want local time. Doing the conversion in one helper means every screen shows dates the same way. The turtle card, the Home screen, the review screen and the profile all use these functions.",
    "walkthrough": [
      "<code>if (!isoText) { return 'Never'; }</code>: a turtle with no photos yet has no date, so we say \"Never\" instead of crashing.",
      "<code>date.toLocaleString(undefined, {...})</code>: <code>undefined</code> means \"use the tablet's language and time zone\".",
      "<code>observation.latitude != null</code>: <code>!= null</code> is true for any real number, including <code>0</code>, but false for both <code>null</code> and <code>undefined</code>.",
      "<code>toFixed(5)</code>: keep 5 decimals. In latitude that is about 1 metre, as precise as tablet GPS gets.",
      "<code>export const STATUS_LABELS = {...}</code>: an object used like a dictionary: <code>STATUS_LABELS['unresolved']</code> gives <code>'Not sure yet'</code>."
    ],
    "links": [
      {
        "title": "Date.toLocaleString (MDN)",
        "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleString"
      },
      {
        "title": "Modules, export and import (javascript.info)",
        "url": "https://javascript.info/modules-intro"
      }
    ],
    "code": "// =============================================================\n// format.js  –  small helpers that turn raw data into nice text.\n// =============================================================\n\n// \"2026-11-23T18:04:12.000Z\"  ->  \"Nov 23, 2026, 1:04 PM\" (in local time)\nexport function formatDate(isoText) {\n  if (!isoText) {\n    return 'Never';\n  }\n  const date = new Date(isoText);\n  return date.toLocaleString(undefined, {\n    year: 'numeric',\n    month: 'short',\n    day: 'numeric',\n    hour: 'numeric',\n    minute: '2-digit',\n  });\n}\n\n// Shows GPS numbers rounded to 5 decimals (about 1 metre).\nexport function formatLocation(observation) {\n  if (observation.latitude != null && observation.longitude != null) {\n    return observation.latitude.toFixed(5) + ', ' + observation.longitude.toFixed(5) + ' (GPS)';\n  }\n  if (observation.location_text) {\n    return observation.location_text + ' (typed)';\n  }\n  return 'No location';\n}\n\n// Human-friendly words for each observation status.\nexport const STATUS_LABELS = {\n  pending: 'Waiting for review',\n  confirmed: 'Matched to turtle',\n  new_turtle: 'New turtle',\n  unresolved: 'Not sure yet',\n};\n"
  },
  {
    "stage": "Helpers (the app's logic)",
    "kind": "file",
    "title": "Reading the GPS (location.js)",
    "file": "src/helpers/location.js",
    "lang": "javascript",
    "intro": "Create <code>src/helpers/location.js</code>. It asks for location permission and reads the tablet's GPS position.",
    "what": "<code>getGpsPosition</code> asks the user for permission, then asks the GPS for a high-accuracy position. It returns <code>{ latitude, longitude }</code>, or <code>null</code> with a short message if permission was refused or no fix was possible.",
    "why": "Where a turtle was found is core research data. GPS works without internet because it listens to satellites, but under thick trees it can fail. Returning <code>null</code> instead of crashing lets the New observation screen fall back to a typed place name.",
    "walkthrough": [
      "<code>import * as Location from 'expo-location'</code>: brings in every function from the library under the name <code>Location</code>.",
      "<code>requestForegroundPermissionsAsync()</code>: shows Android's \"Allow location?\" box. Foreground means only while the app is open.",
      "<code>if (!permission.granted)</code>: <code>!</code> means \"not\". If the user said no, explain and stop.",
      "<code>Location.Accuracy.High</code>: ask for the most precise position the tablet can give.",
      "<code>try { ... } catch { ... }</code>: if anything inside <code>try</code> fails, run the <code>catch</code> part instead of crashing."
    ],
    "links": [
      {
        "title": "expo-location (Expo docs)",
        "url": "https://docs.expo.dev/versions/latest/sdk/location/"
      },
      {
        "title": "Error handling with try...catch (javascript.info)",
        "url": "https://javascript.info/try-catch"
      }
    ],
    "code": "// =============================================================\n// location.js  –  reading the tablet's GPS position.\n// GPS works offline (it talks to satellites, not the internet),\n// but it can be slow or unavailable under thick tree cover.\n// =============================================================\n\nimport * as Location from 'expo-location';\n\n// Returns { latitude, longitude } or null if GPS is not available.\nexport async function getGpsPosition() {\n  const permission = await Location.requestForegroundPermissionsAsync();\n  if (!permission.granted) {\n    alert('Location permission was not given. You can type the place name instead.');\n    return null;\n  }\n\n  try {\n    const position = await Location.getCurrentPositionAsync({\n      accuracy: Location.Accuracy.High,\n    });\n    return {\n      latitude: position.coords.latitude,\n      longitude: position.coords.longitude,\n    };\n  } catch {\n    alert('Could not get a GPS fix. Try again in the open, or type the place name.');\n    return null;\n  }\n}\n"
  },
  {
    "stage": "Helpers (the app's logic)",
    "kind": "file",
    "title": "Taking and saving photos (photos.js)",
    "file": "src/helpers/photos.js",
    "lang": "javascript",
    "intro": "Create <code>src/helpers/photos.js</code>. It opens the camera or gallery, and copies each photo into the app's own folder.",
    "what": "<code>takePhoto</code> opens the camera, <code>pickPhotoFromGallery</code> opens the gallery, and both return the photo's address (a <b>URI</b>, like a file path) or <code>null</code>. <code>savePhotoPermanently</code> copies the photo into a <code>photos</code> folder inside the app and returns the new address, which is what goes into the database.",
    "why": "The camera saves pictures in a temporary cache that Android may clean up. If we only stored that address, old photos would vanish and the turtle's history would be broken. Copying each photo into the app's document folder keeps it as long as the app is installed.",
    "walkthrough": [
      "<code>await ImagePicker.requestCameraPermissionsAsync()</code>: Android must ask before any app can use the camera.",
      "<code>quality: 0.8</code>: a slightly smaller file than full quality, with no visible loss for shell patterns.",
      "<code>if (result.canceled) { return null; }</code>: the user pressed back without taking a picture.",
      "<code>result.assets[0].uri</code>: the picker can return several pictures in a list. <code>[0]</code> takes the first one.",
      "<code>new Directory(Paths.document, 'photos')</code>: a folder called <code>photos</code> inside the app's private document area.",
      "<code>'turtle_' + Date.now() + '.jpg'</code>: <code>Date.now()</code> is the number of milliseconds since 1970, so every file name is unique."
    ],
    "links": [
      {
        "title": "expo-image-picker (Expo docs)",
        "url": "https://docs.expo.dev/versions/latest/sdk/imagepicker/"
      },
      {
        "title": "expo-file-system (Expo docs)",
        "url": "https://docs.expo.dev/versions/latest/sdk/filesystem/"
      }
    ],
    "code": "// =============================================================\n// photos.js  –  taking a photo, picking one from the gallery,\n// and saving a permanent copy inside the app.\n// =============================================================\n\nimport * as ImagePicker from 'expo-image-picker';\nimport { File, Directory, Paths } from 'expo-file-system';\n\n// Opens the tablet's camera. Returns the photo's address (uri),\n// or null if the user cancelled or said \"no\" to camera permission.\nexport async function takePhoto() {\n  const permission = await ImagePicker.requestCameraPermissionsAsync();\n  if (!permission.granted) {\n    alert('TurtleID needs camera permission to take shell photos.');\n    return null;\n  }\n\n  const result = await ImagePicker.launchCameraAsync({\n    mediaTypes: ['images'],\n    quality: 0.8, // 0.8 = good quality, smaller file than 1.0\n  });\n\n  if (result.canceled) {\n    return null;\n  }\n  return result.assets[0].uri;\n}\n\n// Opens the photo gallery so an existing picture can be imported.\nexport async function pickPhotoFromGallery() {\n  const result = await ImagePicker.launchImageLibraryAsync({\n    mediaTypes: ['images'],\n    quality: 0.8,\n  });\n\n  if (result.canceled) {\n    return null;\n  }\n  return result.assets[0].uri;\n}\n\n// The camera saves pictures in a temporary place that Android may\n// clean up. We copy each photo into the app's own \"photos\" folder\n// so it stays safe, and return the new address to store in the database.\nexport async function savePhotoPermanently(temporaryUri) {\n  // 1. Make sure the folder  <app documents>/photos  exists.\n  const photosFolder = new Directory(Paths.document, 'photos');\n  if (!photosFolder.exists) {\n    photosFolder.create();\n  }\n\n  // 2. Give the copy a unique name based on the current time.\n  const fileName = 'turtle_' + Date.now() + '.jpg';\n  const destination = new File(photosFolder, fileName);\n\n  // 3. Copy the file.\n  const source = new File(temporaryUri);\n  await source.copy(destination);\n\n  return destination.uri;\n}\n"
  },
  {
    "stage": "Helpers (the app's logic)",
    "kind": "file",
    "title": "Finding possible matches (matching.js)",
    "file": "src/helpers/matching.js",
    "lang": "javascript",
    "intro": "Create <code>src/helpers/matching.js</code>. This is the most important rule in the app: it decides which turtles are offered as possible matches for a new photo, and it is the one place the research's machine learning will plug in.",
    "what": "<code>findCandidates(db, observation, model)</code> returns a list of possible matches and how long the search took. Today the only working method is <b>Manual review</b>: every known turtle is listed, most recently seen first, with no score, and the researcher compares shells by eye. If a method that is not built yet (ORB, MegaDescriptor, DINOv2) is chosen in Settings, it shows a warning and falls back to manual review.",
    "why": "Keeping matching in one function with a fixed shape of answer, <code>{ candidates: [{ turtle, score }], inferenceMs }</code>, means the screens never need to know which method ran. When the Python experiments in the research plan show which method identifies turtles best, only the inside of this function changes. The function only <b>suggests</b>: it never saves a decision. The researcher on the Review matches screen always decides, because a wrong automatic match would mix up two turtles' histories, which is much worse for the study than a slow manual check. A score is a similarity hint, not a probability.",
    "walkthrough": [
      "<code>const startTime = Date.now();</code> and <code>Date.now() - startTime</code>: measures how long matching took in milliseconds. The research compares methods on speed as well as accuracy, so this time is saved with each prediction.",
      "<code>if (model != null && model.method !== 'manual')</code>: <code>&&</code> means \"and\". There is a chosen model, and it is not manual review, so it is a placeholder that is not installed yet.",
      "<code>alert(model.name + ' is not installed yet. Showing all turtles instead.')</code>: tell the researcher honestly instead of pretending to run a model.",
      "<code>const turtles = await getAllTurtles(db);</code>: reuses the same database function the Home screen uses, so both lists agree.",
      "<code>for (const turtle of turtles) { candidates.push({ turtle: turtle, score: null }); }</code>: a plain loop that wraps each turtle with a score. <code>null</code> means \"no score\", and the review screen shows a dash for it.",
      "<code>return { candidates: candidates, inferenceMs: timeTaken };</code>: the fixed answer shape. A future model must return the same shape, best match first.",
      "<code>observation</code> is passed in but not used yet. A real model will read <code>observation.photo_uri</code> to compare shells."
    ],
    "links": [
      {
        "title": "async function (MDN)",
        "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function"
      },
      {
        "title": "Async/await (javascript.info)",
        "url": "https://javascript.info/async-await"
      },
      {
        "title": "for...of loops (MDN)",
        "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of"
      }
    ],
    "code": "// =============================================================\n// matching.js  –  finds turtles that MIGHT match a new photo.\n//\n// TODAY: there is no AI model in the app yet, so we use\n// \"Manual review\": we simply list every known turtle with its\n// latest photo, and the researcher compares them by eye.\n//\n// LATER (research plan): replace the inside of findCandidates()\n// with a real method (ORB, MegaDescriptor, DINOv2...). It must still\n// return the same kind of list, so the screens do not need to change:\n//   [{ turtle: {...}, score: 0.87 }, ...]   best match first\n// =============================================================\n\nimport { getAllTurtles } from '../database/database';\n\nexport async function findCandidates(db, observation, model) {\n  const startTime = Date.now();\n\n  // A model was chosen in Settings that is not built into the app yet.\n  // We warn the researcher and fall back to manual review.\n  if (model != null && model.method !== 'manual') {\n    alert(model.name + ' is not installed yet. Showing all turtles instead.');\n  }\n\n  // Manual review: every turtle, most recently seen first, with no score.\n  const turtles = await getAllTurtles(db);\n  const candidates = [];\n  for (const turtle of turtles) {\n    candidates.push({ turtle: turtle, score: null });\n  }\n\n  // How long matching took, in milliseconds (useful for the research).\n  const timeTaken = Date.now() - startTime;\n\n  return { candidates: candidates, inferenceMs: timeTaken };\n}\n"
  },
  {
    "stage": "Helpers (the app's logic)",
    "kind": "file",
    "title": "Exporting to a spreadsheet (exportCsv.js)",
    "file": "src/helpers/exportCsv.js",
    "lang": "javascript",
    "intro": "Create <code>src/helpers/exportCsv.js</code>. It writes every observation into a CSV file and opens Android's Share menu.",
    "what": "It loads every observation joined with its turtle (from <code>getExportRows</code>), writes one line per observation with commas between the values, saves the text as <code>turtleid_export_&lt;time&gt;.csv</code> in the app's cache, and opens the Share menu so you can send it by email, Google Drive or USB. If there are no observations it says <i>There are no observations to export yet.</i>",
    "why": "The data only lives on the tablet. Exporting is how it reaches Excel, R or Python for the research analysis, and it doubles as a backup. CSV is the simplest format every spreadsheet program can open.",
    "walkthrough": [
      "<code>String(value).replace(/\"/g, '\"\"')</code>: a <b>regular expression</b>. <code>/\"/g</code> finds every double quote (<code>g</code> = global, all of them) and doubles it, which is how CSV writes a quote inside a value.",
      "<code>'\"' + text + '\"'</code>: wrap each value in quotes so a comma inside the notes does not split it into two columns.",
      "<code>Object.keys(rows[0])</code>: the column names of the first row become the header line.",
      "<code>lines.join('\\n')</code>: glue all lines together with a new-line character between them.",
      "<code>new File(Paths.cache, fileName)</code>: the cache folder is fine here because the file is only needed until it is shared.",
      "<code>Sharing.shareAsync(file.uri, { mimeType: 'text/csv' })</code>: opens the Share menu and tells other apps it is a CSV file."
    ],
    "links": [
      {
        "title": "expo-sharing (Expo docs)",
        "url": "https://docs.expo.dev/versions/latest/sdk/sharing/"
      },
      {
        "title": "The CSV format, RFC 4180 (IETF)",
        "url": "https://www.rfc-editor.org/rfc/rfc4180"
      },
      {
        "title": "Regular expressions (javascript.info)",
        "url": "https://javascript.info/regular-expressions"
      }
    ],
    "code": "// =============================================================\n// exportCsv.js  –  turns the database into a CSV spreadsheet file\n// and opens the Android \"Share\" menu (email, Drive, USB, etc.).\n// =============================================================\n\nimport { File, Paths } from 'expo-file-system';\nimport * as Sharing from 'expo-sharing';\nimport { getExportRows } from '../database/database';\n\n// Puts quotes around a value so commas inside notes don't break the CSV.\nfunction csvCell(value) {\n  if (value === null || value === undefined) {\n    return '';\n  }\n  const text = String(value).replace(/\"/g, '\"\"'); // escape quotes\n  return '\"' + text + '\"';\n}\n\nexport async function exportObservationsToCsv(db) {\n  const rows = await getExportRows(db);\n\n  if (rows.length === 0) {\n    alert('There are no observations to export yet.');\n    return;\n  }\n\n  // First line = column names, taken from the first row.\n  const columnNames = Object.keys(rows[0]);\n  const lines = [columnNames.join(',')];\n\n  // One line per observation.\n  for (const row of rows) {\n    const cells = columnNames.map((name) => csvCell(row[name]));\n    lines.push(cells.join(','));\n  }\n\n  // Write the text into a file in the app's cache folder.\n  const fileName = 'turtleid_export_' + Date.now() + '.csv';\n  const file = new File(Paths.cache, fileName);\n  file.create();\n  await file.write(lines.join('\\n'));\n\n  // Open the share menu so the file can be sent somewhere.\n  await Sharing.shareAsync(file.uri, { mimeType: 'text/csv' });\n}\n"
  },
  {
    "stage": "Building blocks (components)",
    "kind": "file",
    "title": "Colours and sizes (theme.js)",
    "file": "src/theme.js",
    "lang": "javascript",
    "intro": "Create <code>src/theme.js</code>. Every colour and spacing size in the app comes from here.",
    "what": "It exports <code>colors</code> (forest green <code>#2E7D32</code> for headers and buttons, a pale background <code>#F5F7F2</code>, a shell orange for warnings), <code>spacing</code> sizes, and <code>MAX_CONTENT_WIDTH</code>, which stops content stretching across a wide tablet.",
    "why": "One source of truth for the look: change <code>primary</code> here and every button and header changes. The values match the Figma design, so the app and the design stay in step.",
    "walkthrough": [
      "<code>export const colors = {...}</code>: <code>const</code> means the name cannot be pointed at something else. <code>export</code> lets other files import it.",
      "<code>primary: '#2E7D32'</code>: a hex colour: two digits each for red, green and blue.",
      "<code>MAX_CONTENT_WIDTH = 900</code>: in pixels. Long lines of text are hard to read on a 12-inch tablet held sideways."
    ],
    "links": [
      {
        "title": "Color reference (React Native docs)",
        "url": "https://reactnative.dev/docs/colors"
      }
    ],
    "code": "// =============================================================\n// theme.js  –  colors and spacing used everywhere in the app.\n// Change a color here and it changes on every screen.\n// =============================================================\n\nexport const colors = {\n  primary: '#2E7D32', // forest green (header, main buttons)\n  primaryLight: '#E8F3E8', // pale green (cards, highlights)\n  accent: '#C77D2E', // shell brown/orange (warnings, \"unresolved\")\n  danger: '#B3261E', // red (delete)\n  text: '#1F2A22', // almost black\n  muted: '#6B7A6E', // grey text for small details\n  border: '#D5DDD6',\n  background: '#F5F7F2',\n  white: '#FFFFFF',\n};\n\n// Tablets are wide. We stop content from stretching too far by\n// limiting its width to this many pixels and centering it.\nexport const MAX_CONTENT_WIDTH = 900;\n\nexport const spacing = {\n  small: 8,\n  medium: 16,\n  large: 24,\n};\n"
  },
  {
    "stage": "Building blocks (components)",
    "kind": "file",
    "title": "The screen wrapper (ScreenContainer.js)",
    "file": "src/components/ScreenContainer.js",
    "lang": "javascript",
    "intro": "Create <code>src/components/ScreenContainer.js</code>. Every screen wraps its content in this.",
    "what": "It gives each screen the pale background, makes it scroll, and keeps the content in a centred column no wider than 900 pixels.",
    "why": "Five screens need the same background, scrolling and width rule. Writing it once means they all look alike, and you can change the layout of every screen in one place.",
    "walkthrough": [
      "<code>function ScreenContainer({ children })</code>: <code>children</code> is whatever you put between <code>&lt;ScreenContainer&gt;</code> and <code>&lt;/ScreenContainer&gt;</code>.",
      "<code>&lt;ScrollView&gt;</code>: a box you can scroll when its content is taller than the screen.",
      "<code>keyboardShouldPersistTaps=\"handled\"</code>: lets you tap a button while the keyboard is open, instead of the first tap only closing the keyboard.",
      "<code>alignSelf: 'center'</code> with <code>maxWidth</code>: centre the column and stop it growing past 900 pixels.",
      "<code>StyleSheet.create({...})</code>: React Native's way of writing styles. It looks like CSS, but names use camelCase (<code>backgroundColor</code>)."
    ],
    "links": [
      {
        "title": "ScrollView (React Native docs)",
        "url": "https://reactnative.dev/docs/scrollview"
      },
      {
        "title": "Style (React Native docs)",
        "url": "https://reactnative.dev/docs/style"
      },
      {
        "title": "Passing props to a component (react.dev)",
        "url": "https://react.dev/learn/passing-props-to-a-component"
      }
    ],
    "code": "// =============================================================\n// ScreenContainer.js  –  the background and scrolling area that\n// wraps every screen. On a wide tablet it keeps the content in a\n// readable column in the middle instead of stretching edge to edge.\n// =============================================================\n\nimport { ScrollView, View, StyleSheet } from 'react-native';\nimport { colors, MAX_CONTENT_WIDTH, spacing } from '../theme';\n\nexport default function ScreenContainer({ children }) {\n  return (\n    <ScrollView style={styles.background} keyboardShouldPersistTaps=\"handled\">\n      <View style={styles.column}>{children}</View>\n    </ScrollView>\n  );\n}\n\nconst styles = StyleSheet.create({\n  background: {\n    flex: 1,\n    backgroundColor: colors.background,\n  },\n  column: {\n    width: '100%',\n    maxWidth: MAX_CONTENT_WIDTH,\n    alignSelf: 'center',\n    padding: spacing.large,\n  },\n});\n"
  },
  {
    "stage": "Building blocks (components)",
    "kind": "file",
    "title": "One big button (AppButton.js)",
    "file": "src/components/AppButton.js",
    "lang": "javascript",
    "intro": "Create <code>src/components/AppButton.js</code>. Every button in the app uses it.",
    "what": "A large, easy-to-tap button with three looks: <code>primary</code> (green), <code>outline</code> (white with a green border) and <code>warning</code> (orange). It fades while pressed and when disabled.",
    "why": "Field researchers may wear gloves or work in bright sun, so buttons must be big and clear. One component means every button gets the same size and behaviour, and you never style a button twice.",
    "walkthrough": [
      "<code>{ title, onPress, variant = 'primary', disabled = false }</code>: the button's <b>props</b> (settings). <code>= 'primary'</code> is the default when none is given.",
      "<code>let backgroundColor = colors.primary;</code> then <code>if (variant === 'outline')</code>: choose colours with a plain if/else. <code>===</code> means \"is exactly equal to\".",
      "<code>&lt;Pressable onPress={onPress}&gt;</code>: anything inside a Pressable reacts to taps.",
      "<code>style={({ pressed }) =&gt; [...]}</code>: the style can be a function. React Native passes <code>pressed</code>, true while a finger is on the button.",
      "<code>pressed &amp;&amp; styles.pressed</code>: if <code>pressed</code> is false this gives <code>false</code>, which React Native ignores. A short way to add a style only sometimes."
    ],
    "links": [
      {
        "title": "Pressable (React Native docs)",
        "url": "https://reactnative.dev/docs/pressable"
      },
      {
        "title": "Your first component (react.dev)",
        "url": "https://react.dev/learn/your-first-component"
      }
    ],
    "code": "// =============================================================\n// AppButton.js  –  one big, easy-to-tap button used on every screen.\n//\n// How to use it:\n//   <AppButton title=\"Save\" onPress={handleSave} />\n//   <AppButton title=\"Cancel\" onPress={goBack} variant=\"outline\" />\n//\n// variant can be: \"primary\" (green), \"outline\" (white), \"warning\" (orange)\n// =============================================================\n\nimport { Pressable, Text, StyleSheet } from 'react-native';\nimport { colors } from '../theme';\n\nexport default function AppButton({ title, onPress, variant = 'primary', disabled = false }) {\n  // Pick the colors for this button type.\n  let backgroundColor = colors.primary;\n  let textColor = colors.white;\n\n  if (variant === 'outline') {\n    backgroundColor = colors.white;\n    textColor = colors.primary;\n  } else if (variant === 'warning') {\n    backgroundColor = colors.accent;\n  }\n\n  return (\n    <Pressable\n      onPress={onPress}\n      disabled={disabled}\n      style={({ pressed }) => [\n        styles.button,\n        { backgroundColor: backgroundColor },\n        variant === 'outline' && styles.outline,\n        pressed && styles.pressed, // a little darker while your finger is on it\n        disabled && styles.disabled,\n      ]}\n    >\n      <Text style={[styles.text, { color: textColor }]}>{title}</Text>\n    </Pressable>\n  );\n}\n\nconst styles = StyleSheet.create({\n  button: {\n    paddingVertical: 14,\n    paddingHorizontal: 20,\n    borderRadius: 12,\n    alignItems: 'center',\n    marginVertical: 6,\n  },\n  outline: {\n    borderWidth: 2,\n    borderColor: colors.primary,\n  },\n  pressed: {\n    opacity: 0.7,\n  },\n  disabled: {\n    opacity: 0.4,\n  },\n  text: {\n    fontSize: 17,\n    fontWeight: 'bold',\n  },\n});\n"
  },
  {
    "stage": "Building blocks (components)",
    "kind": "file",
    "title": "Label and text box (FormField.js)",
    "file": "src/components/FormField.js",
    "lang": "javascript",
    "intro": "Create <code>src/components/FormField.js</code>. It is a label with a text box underneath, used on every form.",
    "what": "It draws a bold label and a white text box. With <code>multiline</code> the box is taller and lets you type several lines, which the notes field uses.",
    "why": "The New observation, Review matches and Turtle profile screens all have text boxes. One component keeps their size, font and border the same.",
    "walkthrough": [
      "<code>&lt;TextInput value={value} onChangeText={onChangeText} /&gt;</code>: a <b>controlled input</b>. The screen holds the text in state and the box shows it. Each key press calls <code>onChangeText</code> with the new text.",
      "<code>[styles.input, multiline &amp;&amp; styles.multiline]</code>: a list of styles. Later ones win, so the multiline style adds height on top of the normal one.",
      "<code>textAlignVertical: 'top'</code>: on Android, start typing at the top of a tall box instead of the middle."
    ],
    "links": [
      {
        "title": "TextInput (React Native docs)",
        "url": "https://reactnative.dev/docs/textinput"
      },
      {
        "title": "Reacting to input with state (react.dev)",
        "url": "https://react.dev/learn/reacting-to-input-with-state"
      }
    ],
    "code": "// =============================================================\n// FormField.js  –  a label with a text box underneath.\n//\n//   <FormField label=\"Name\" value={name} onChangeText={setName} />\n// =============================================================\n\nimport { View, Text, TextInput, StyleSheet } from 'react-native';\nimport { colors } from '../theme';\n\nexport default function FormField({ label, value, onChangeText, placeholder, multiline = false }) {\n  return (\n    <View style={styles.wrapper}>\n      <Text style={styles.label}>{label}</Text>\n      <TextInput\n        style={[styles.input, multiline && styles.multiline]}\n        value={value}\n        onChangeText={onChangeText}\n        placeholder={placeholder}\n        placeholderTextColor={colors.muted}\n        multiline={multiline}\n      />\n    </View>\n  );\n}\n\nconst styles = StyleSheet.create({\n  wrapper: {\n    marginBottom: 14,\n  },\n  label: {\n    fontSize: 15,\n    fontWeight: 'bold',\n    color: colors.text,\n    marginBottom: 4,\n  },\n  input: {\n    backgroundColor: colors.white,\n    borderWidth: 1,\n    borderColor: colors.border,\n    borderRadius: 8,\n    padding: 12,\n    fontSize: 17,\n    color: colors.text,\n  },\n  multiline: {\n    minHeight: 90,\n    textAlignVertical: 'top', // Android: start typing at the top of the box\n  },\n});\n"
  },
  {
    "stage": "Building blocks (components)",
    "kind": "file",
    "title": "Pick one option (ChoiceChips.js)",
    "file": "src/components/ChoiceChips.js",
    "lang": "javascript",
    "intro": "Create <code>src/components/ChoiceChips.js</code>. It shows a row of rounded \"chips\" where you tap exactly one.",
    "what": "Given a list of options, it draws one chip per option and fills in the selected one. It is used for the shell side (carapace, plastron, left, right, other) and the turtle's sex.",
    "why": "Tapping a chip is faster and less error-prone than typing in the field, and it keeps the stored values consistent (always <code>carapace</code>, never \"Carapace\" or \"top\").",
    "walkthrough": [
      "<code>options.map((option) =&gt; { ... })</code>: <code>map</code> turns each option into a chip. This is the normal way React draws a list.",
      "<code>key={option}</code>: React needs a unique <code>key</code> on each item in a list to keep track of it between redraws.",
      "<code>const isSelected = option === selected;</code>: true for the one chip that matches the current choice.",
      "<code>onPress={() =&gt; onSelect(option)}</code>: an arrow function, so <code>onSelect</code> runs only when tapped, with this chip's option."
    ],
    "links": [
      {
        "title": "Rendering lists (react.dev)",
        "url": "https://react.dev/learn/rendering-lists"
      },
      {
        "title": "Arrow functions (javascript.info)",
        "url": "https://javascript.info/arrow-functions-basics"
      }
    ],
    "code": "// =============================================================\n// ChoiceChips.js  –  a row of tappable \"pills\" to pick ONE option.\n//\n//   <ChoiceChips\n//      options={['carapace', 'plastron']}\n//      selected={view}\n//      onSelect={setView}\n//   />\n// =============================================================\n\nimport { View, Text, Pressable, StyleSheet } from 'react-native';\nimport { colors } from '../theme';\n\nexport default function ChoiceChips({ options, selected, onSelect }) {\n  return (\n    <View style={styles.row}>\n      {options.map((option) => {\n        const isSelected = option === selected;\n        return (\n          <Pressable\n            key={option}\n            onPress={() => onSelect(option)}\n            style={[styles.chip, isSelected && styles.chipSelected]}\n          >\n            <Text style={[styles.text, isSelected && styles.textSelected]}>{option}</Text>\n          </Pressable>\n        );\n      })}\n    </View>\n  );\n}\n\nconst styles = StyleSheet.create({\n  row: {\n    flexDirection: 'row',\n    flexWrap: 'wrap',\n    marginBottom: 14,\n  },\n  chip: {\n    paddingVertical: 8,\n    paddingHorizontal: 16,\n    borderRadius: 20,\n    borderWidth: 1,\n    borderColor: colors.primary,\n    marginRight: 8,\n    marginBottom: 8,\n    backgroundColor: colors.white,\n  },\n  chipSelected: {\n    backgroundColor: colors.primary,\n  },\n  text: {\n    fontSize: 15,\n    color: colors.primary,\n  },\n  textSelected: {\n    color: colors.white,\n    fontWeight: 'bold',\n  },\n});\n"
  },
  {
    "stage": "Building blocks (components)",
    "kind": "file",
    "title": "A card for one turtle (TurtleCard.js)",
    "file": "src/components/TurtleCard.js",
    "lang": "javascript",
    "intro": "Create <code>src/components/TurtleCard.js</code>. It shows one turtle as a card: newest photo, name, field code, encounter count and last seen date.",
    "what": "It shows the turtle's newest photo (or a pale \"No photo\" box), its label, its code, how many times it was seen and when. Tapping the card runs <code>onPress</code>. Any <code>children</code> are drawn inside the card.",
    "why": "The Home screen lists turtles, and the Review matches screen lists the same turtles as candidates. One card for both keeps them identical, so the researcher recognises a turtle at a glance. <code>children</code> lets the review screen add its rank and \"This is it\" button without a second card component.",
    "walkthrough": [
      "<code>turtle.latest_photo ? (&lt;Image .../&gt;) : (&lt;View&gt;...&lt;/View&gt;)</code>: a <b>ternary</b>: condition <code>?</code> if true <code>:</code> if false. Photo if there is one, otherwise the placeholder.",
      "<code>source={{ uri: turtle.latest_photo }}</code>: the outer braces mean \"JavaScript here\", the inner braces make an object.",
      "<code>{turtle.field_code ? &lt;Text&gt;...&lt;/Text&gt; : null}</code>: show the code line only if there is a code. <code>null</code> draws nothing.",
      "<code>turtle.encounter_count</code> and <code>turtle.latest_photo</code>: these are not table columns. They are computed by the SQL in <code>getAllTurtles</code>.",
      "<code>{children}</code>: draws whatever the parent screen placed inside <code>&lt;TurtleCard&gt;</code>."
    ],
    "links": [
      {
        "title": "Image (React Native docs)",
        "url": "https://reactnative.dev/docs/image"
      },
      {
        "title": "Conditional rendering (react.dev)",
        "url": "https://react.dev/learn/conditional-rendering"
      },
      {
        "title": "Flexbox layout (React Native docs)",
        "url": "https://reactnative.dev/docs/flexbox"
      }
    ],
    "code": "// =============================================================\n// TurtleCard.js  –  a small card showing one turtle:\n// its latest photo, name, field code and when it was last seen.\n// Used on the Home screen and the Review matches screen.\n// =============================================================\n\nimport { View, Text, Image, Pressable, StyleSheet } from 'react-native';\nimport { colors } from '../theme';\nimport { formatDate } from '../helpers/format';\n\nexport default function TurtleCard({ turtle, onPress, children }) {\n  return (\n    <Pressable onPress={onPress} style={styles.card}>\n      {/* Show the photo if there is one, otherwise a pale box saying \"No photo\" */}\n      {turtle.latest_photo ? (\n        <Image source={{ uri: turtle.latest_photo }} style={styles.photo} />\n      ) : (\n        <View style={[styles.photo, styles.noPhoto]}>\n          <Text style={styles.noPhotoText}>No photo</Text>\n        </View>\n      )}\n\n      <View style={styles.info}>\n        <Text style={styles.label}>{turtle.label}</Text>\n        {turtle.field_code ? <Text style={styles.detail}>Code: {turtle.field_code}</Text> : null}\n        <Text style={styles.detail}>Seen {turtle.encounter_count} time(s)</Text>\n        <Text style={styles.detail}>Last seen: {formatDate(turtle.last_seen)}</Text>\n\n        {/* \"children\" lets another screen put extra things (like a button) inside the card */}\n        {children}\n      </View>\n    </Pressable>\n  );\n}\n\nconst styles = StyleSheet.create({\n  card: {\n    flexDirection: 'row',\n    backgroundColor: colors.white,\n    borderRadius: 16,\n    borderWidth: 1,\n    borderColor: colors.border,\n    padding: 12,\n    marginBottom: 12,\n  },\n  photo: {\n    width: 110,\n    height: 110,\n    borderRadius: 8,\n    backgroundColor: colors.primaryLight,\n  },\n  noPhoto: {\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  noPhotoText: {\n    fontSize: 14,\n    color: colors.muted,\n  },\n  info: {\n    flex: 1,\n    marginLeft: 16,\n    justifyContent: 'center',\n  },\n  label: {\n    fontSize: 20,\n    fontWeight: 'bold',\n    color: colors.text,\n  },\n  detail: {\n    fontSize: 15,\n    color: colors.muted,\n    marginTop: 2,\n  },\n});\n"
  },
  {
    "stage": "Screens",
    "kind": "file",
    "title": "The Home screen (HomeScreen.js)",
    "file": "src/screens/HomeScreen.js",
    "lang": "javascript",
    "intro": "Create <code>src/screens/HomeScreen.js</code>. It is the first screen: a New observation button, photos that still need a decision, and a searchable list of every turtle.",
    "what": "<ul><li>A big <b>New observation</b> button.</li><li><b>Needs review (N)</b>: photos whose status is pending or unresolved, with an orange border. Tap one to decide.</li><li><b>Turtles (N)</b>: a search box and one <code>TurtleCard</code> per turtle. Tap a card to open its profile.</li><li>A <b>Settings and export</b> button.</li></ul>",
    "why": "Unfinished decisions are shown first so none are forgotten: an unresolved photo is research data that is not yet linked to a turtle. The list reloads every time you come back to this screen, so a turtle you just registered appears straight away.",
    "walkthrough": [
      "<code>const db = useSQLiteContext();</code>: gets the database that <code>App.js</code> opened. Every screen does this.",
      "<code>const [turtles, setTurtles] = useState([]);</code>: <b>state</b>. <code>turtles</code> is the current list, <code>setTurtles</code> replaces it and redraws the screen. <code>[]</code> is the starting value.",
      "<code>useFocusEffect(useCallback(() =&gt; { loadData(); }, [searchText]))</code>: run <code>loadData</code> each time the screen comes into view, and again when the search text changes.",
      "<code>navigation.navigate('MatchReview', { observationId: obs.id })</code>: open another screen and send it a <b>parameter</b>: which observation to review.",
      "<code>{needsReview.length &gt; 0 &amp;&amp; ( ... )}</code>: only show the Needs review section when there is something in it.",
      "<code>STATUS_LABELS[obs.status]</code>: turns <code>unresolved</code> into \"Not sure yet\" using the helper from <code>format.js</code>."
    ],
    "links": [
      {
        "title": "useState (react.dev)",
        "url": "https://react.dev/reference/react/useState"
      },
      {
        "title": "useFocusEffect (React Navigation docs)",
        "url": "https://reactnavigation.org/docs/use-focus-effect"
      },
      {
        "title": "Passing parameters to routes (React Navigation docs)",
        "url": "https://reactnavigation.org/docs/params"
      }
    ],
    "code": "// =============================================================\n// HomeScreen.js  –  the first screen you see.\n//\n// Shows:\n//   • a big \"New observation\" button\n//   • photos still waiting for a decision\n//   • a searchable list of every known turtle\n// =============================================================\n\nimport { useState, useCallback } from 'react';\nimport { View, Text, TextInput, Image, Pressable, StyleSheet } from 'react-native';\nimport { useFocusEffect } from '@react-navigation/native';\nimport { useSQLiteContext } from 'expo-sqlite';\n\nimport ScreenContainer from '../components/ScreenContainer';\nimport AppButton from '../components/AppButton';\nimport TurtleCard from '../components/TurtleCard';\nimport { getAllTurtles, getObservationsNeedingReview } from '../database/database';\nimport { formatDate, STATUS_LABELS } from '../helpers/format';\nimport { colors } from '../theme';\n\nexport default function HomeScreen({ navigation }) {\n  // useSQLiteContext gives us the database that App.js opened.\n  const db = useSQLiteContext();\n\n  // \"State\" = data the screen remembers. Changing it redraws the screen.\n  const [turtles, setTurtles] = useState([]);\n  const [needsReview, setNeedsReview] = useState([]);\n  const [searchText, setSearchText] = useState('');\n\n  // Load data from the database.\n  async function loadData() {\n    const turtleList = await getAllTurtles(db, searchText);\n    setTurtles(turtleList);\n\n    const reviewList = await getObservationsNeedingReview(db);\n    setNeedsReview(reviewList);\n  }\n\n  // useFocusEffect runs loadData every time this screen comes into view\n  // (for example when you press Back from another screen), so the list\n  // is always fresh. useCallback is required by useFocusEffect; the\n  // [searchText] part means \"also run again when the search changes\".\n  useFocusEffect(\n    useCallback(() => {\n      loadData();\n    }, [searchText])\n  );\n\n  return (\n    <ScreenContainer>\n      <AppButton title=\"New observation\" onPress={() => navigation.navigate('NewObservation')} />\n\n      {/* ---------- Photos waiting for a decision ---------- */}\n      {needsReview.length > 0 && (\n        <View style={styles.section}>\n          <Text style={styles.heading}>Needs review ({needsReview.length})</Text>\n          <View style={styles.reviewRow}>\n            {needsReview.map((obs) => (\n              <Pressable\n                key={obs.id}\n                style={styles.reviewItem}\n                onPress={() => navigation.navigate('MatchReview', { observationId: obs.id })}\n              >\n                <Image source={{ uri: obs.photo_uri }} style={styles.reviewPhoto} />\n                <Text style={styles.reviewText}>{STATUS_LABELS[obs.status]}</Text>\n                <Text style={styles.reviewDate}>{formatDate(obs.observed_at)}</Text>\n              </Pressable>\n            ))}\n          </View>\n        </View>\n      )}\n\n      {/* ---------- All turtles ---------- */}\n      <View style={styles.section}>\n        <Text style={styles.heading}>Turtles ({turtles.length})</Text>\n\n        <TextInput\n          style={styles.search}\n          placeholder=\"Search by name or code…\"\n          placeholderTextColor={colors.muted}\n          value={searchText}\n          onChangeText={setSearchText}\n        />\n\n        {turtles.length === 0 && (\n          <Text style={styles.empty}>\n            No turtles yet. Tap \"New observation\" to photograph your first turtle.\n          </Text>\n        )}\n\n        {turtles.map((turtle) => (\n          <TurtleCard\n            key={turtle.id}\n            turtle={turtle}\n            onPress={() => navigation.navigate('TurtleProfile', { turtleId: turtle.id })}\n          />\n        ))}\n      </View>\n\n      <AppButton title=\"Settings and export\" variant=\"outline\" onPress={() => navigation.navigate('Settings')} />\n    </ScreenContainer>\n  );\n}\n\nconst styles = StyleSheet.create({\n  section: {\n    marginTop: 20,\n  },\n  heading: {\n    fontSize: 22,\n    fontWeight: 'bold',\n    color: colors.text,\n    marginBottom: 10,\n  },\n  search: {\n    backgroundColor: colors.white,\n    borderWidth: 1,\n    borderColor: colors.border,\n    borderRadius: 8,\n    padding: 12,\n    fontSize: 17,\n    marginBottom: 12,\n  },\n  empty: {\n    fontSize: 16,\n    color: colors.muted,\n    textAlign: 'center',\n    marginVertical: 30,\n  },\n  reviewRow: {\n    flexDirection: 'row',\n    flexWrap: 'wrap',\n  },\n  reviewItem: {\n    width: 150,\n    marginRight: 12,\n    marginBottom: 12,\n  },\n  reviewPhoto: {\n    width: 150,\n    height: 150,\n    borderRadius: 8,\n    borderWidth: 3,\n    borderColor: colors.accent,\n  },\n  reviewText: {\n    fontSize: 14,\n    fontWeight: 'bold',\n    color: colors.accent,\n    marginTop: 4,\n  },\n  reviewDate: {\n    fontSize: 13,\n    color: colors.muted,\n  },\n});\n"
  },
  {
    "stage": "Screens",
    "kind": "file",
    "title": "Record a turtle (NewObservationScreen.js)",
    "file": "src/screens/NewObservationScreen.js",
    "lang": "javascript",
    "intro": "Create <code>src/screens/NewObservationScreen.js</code>. This is the form a researcher fills in when they find a turtle.",
    "what": "<ol><li><b>Shell photo</b>: Take photo or From gallery.</li><li><b>Which side of the shell?</b>: carapace, plastron, left, right or other.</li><li><b>When and where</b>: the date and time fill in by themselves, GPS is read as the screen opens, and a place name box is there for when GPS fails.</li><li><b>Notes</b>.</li><li><b>Save and find matches</b>: copies the photo, saves a pending observation, and opens Review matches.</li></ol>",
    "why": "In the field, every tap counts, so the screen fills in what it can automatically (time, GPS, active method) and only asks for what a person must decide. The observation is saved as <b>pending</b> before any matching happens, so the photo is never lost even if the researcher closes the app on the next screen.",
    "walkthrough": [
      "<code>const [observedAt] = useState(new Date().toISOString());</code>: the time is taken once, when the screen opens, which is when the turtle was found.",
      "<code>useEffect(() =&gt; { handleGetGps(); }, []);</code>: <code>useEffect</code> runs code after the screen appears. The empty <code>[]</code> means \"only once\".",
      "<code>if (!photoUri) { alert(...); return; }</code>: a photo is required. <code>return</code> stops the function early.",
      "<code>let locationSource = 'none'; if (gps) {...} else if (placeName.trim() !== '') {...}</code>: records where the location came from, so the analysis can trust GPS points more than typed names.",
      "<code>let gpsText = 'not available';</code> with if/else: the text shown after \"GPS:\" is worked out before the layout, which keeps the layout simple to read.",
      "<code>navigation.replace('MatchReview', { observationId: newId })</code>: <code>replace</code> swaps this form for the review screen, so pressing Back later goes Home, not back to a form that was already saved.",
      "<code>disabled={saving}</code>: stops a double tap from saving the same turtle twice."
    ],
    "links": [
      {
        "title": "useEffect (react.dev)",
        "url": "https://react.dev/reference/react/useEffect"
      },
      {
        "title": "Native stack navigator (React Navigation docs)",
        "url": "https://reactnavigation.org/docs/native-stack-navigator"
      }
    ],
    "code": "// =============================================================\n// NewObservationScreen.js  –  record a turtle you found in the field.\n//\n// Steps on this screen:\n//   1. Take a photo (or import one from the gallery)\n//   2. Choose which part of the shell is in the photo\n//   3. Get the GPS position, or type the place name\n//   4. Add notes (optional)\n//   5. Save  ->  goes to the \"Review matches\" screen\n// The date and time are filled in automatically.\n// =============================================================\n\nimport { useState, useEffect } from 'react';\nimport { View, Text, Image, StyleSheet } from 'react-native';\nimport { useSQLiteContext } from 'expo-sqlite';\n\nimport ScreenContainer from '../components/ScreenContainer';\nimport AppButton from '../components/AppButton';\nimport FormField from '../components/FormField';\nimport ChoiceChips from '../components/ChoiceChips';\nimport { takePhoto, pickPhotoFromGallery, savePhotoPermanently } from '../helpers/photos';\nimport { getGpsPosition } from '../helpers/location';\nimport { formatDate } from '../helpers/format';\nimport { createObservation, getActiveModel } from '../database/database';\nimport { colors } from '../theme';\n\nconst SHELL_VIEWS = ['carapace', 'plastron', 'left', 'right', 'other'];\n\nexport default function NewObservationScreen({ navigation }) {\n  const db = useSQLiteContext();\n\n  // Everything the user fills in is kept in \"state\".\n  const [photoUri, setPhotoUri] = useState(null);\n  const [shellView, setShellView] = useState('carapace');\n  const [observedAt] = useState(new Date().toISOString()); // set once, when the screen opens\n  const [gps, setGps] = useState(null); // { latitude, longitude } or null\n  const [gettingGps, setGettingGps] = useState(false);\n  const [placeName, setPlaceName] = useState('');\n  const [notes, setNotes] = useState('');\n  const [saving, setSaving] = useState(false);\n\n  // When the screen first opens, try to get the GPS position automatically.\n  // The empty [] means \"run this only once\".\n  useEffect(() => {\n    handleGetGps();\n  }, []);\n\n  async function handleTakePhoto() {\n    const uri = await takePhoto();\n    if (uri) {\n      setPhotoUri(uri);\n    }\n  }\n\n  async function handlePickPhoto() {\n    const uri = await pickPhotoFromGallery();\n    if (uri) {\n      setPhotoUri(uri);\n    }\n  }\n\n  async function handleGetGps() {\n    setGettingGps(true);\n    const position = await getGpsPosition();\n    setGps(position);\n    setGettingGps(false);\n  }\n\n  async function handleSave() {\n    if (!photoUri) {\n      alert('Please take or choose a photo first.');\n      return;\n    }\n    setSaving(true);\n\n    // 1. Keep a safe copy of the photo inside the app.\n    const savedUri = await savePhotoPermanently(photoUri);\n\n    // 2. Remember which matching model was active.\n    const model = await getActiveModel(db);\n\n    // 3. Work out where the location came from.\n    let locationSource = 'none';\n    if (gps) {\n      locationSource = 'gps';\n    } else if (placeName.trim() !== '') {\n      locationSource = 'manual';\n    }\n\n    // 4. Save the observation in the database.\n    const newId = await createObservation(db, {\n      photo_uri: savedUri,\n      shell_view: shellView,\n      observed_at: observedAt,\n      latitude: gps ? gps.latitude : null,\n      longitude: gps ? gps.longitude : null,\n      location_source: locationSource,\n      location_text: placeName.trim(),\n      notes: notes.trim(),\n      model_id: model ? model.id : null,\n    });\n\n    setSaving(false);\n\n    // 5. Go to the review screen. \"replace\" means pressing Back\n    //    later goes to Home instead of this form.\n    navigation.replace('MatchReview', { observationId: newId });\n  }\n\n  // The words shown next to \"GPS:\". Worked out here with plain\n  // if/else so the screen layout below stays easy to read.\n  let gpsText = 'not available';\n  if (gettingGps) {\n    gpsText = 'getting position…';\n  } else if (gps) {\n    gpsText = gps.latitude.toFixed(5) + ', ' + gps.longitude.toFixed(5);\n  }\n\n  return (\n    <ScreenContainer>\n      {/* ---------- 1. Photo ---------- */}\n      <Text style={styles.heading}>1. Shell photo</Text>\n      {photoUri ? (\n        <Image source={{ uri: photoUri }} style={styles.photo} />\n      ) : (\n        <View style={[styles.photo, styles.photoPlaceholder]}>\n          <Text style={styles.placeholderText}>No photo yet</Text>\n        </View>\n      )}\n      <View style={styles.row}>\n        <View style={styles.half}>\n          <AppButton title=\"Take photo\" onPress={handleTakePhoto} />\n        </View>\n        <View style={styles.half}>\n          <AppButton title=\"From gallery\" variant=\"outline\" onPress={handlePickPhoto} />\n        </View>\n      </View>\n\n      {/* ---------- 2. Shell view ---------- */}\n      <Text style={styles.heading}>2. Which side of the shell?</Text>\n      <ChoiceChips options={SHELL_VIEWS} selected={shellView} onSelect={setShellView} />\n\n      {/* ---------- 3. When and where ---------- */}\n      <Text style={styles.heading}>3. When and where</Text>\n      <Text style={styles.info}>Date and time: {formatDate(observedAt)}</Text>\n      <Text style={styles.info}>GPS: {gpsText}</Text>\n      <AppButton title=\"Get GPS again\" variant=\"outline\" onPress={handleGetGps} disabled={gettingGps} />\n      <FormField\n        label=\"Place name (use this if there is no GPS)\"\n        value={placeName}\n        onChangeText={setPlaceName}\n        placeholder=\"e.g. North trail, by the creek\"\n      />\n\n      {/* ---------- 4. Notes ---------- */}\n      <Text style={styles.heading}>4. Notes</Text>\n      <FormField\n        label=\"Anything worth remembering (optional)\"\n        value={notes}\n        onChangeText={setNotes}\n        placeholder=\"Weather, behaviour, injuries…\"\n        multiline\n      />\n\n      {/* ---------- 5. Save ---------- */}\n      <AppButton title={saving ? 'Saving…' : 'Save and find matches'} onPress={handleSave} disabled={saving} />\n    </ScreenContainer>\n  );\n}\n\nconst styles = StyleSheet.create({\n  heading: {\n    fontSize: 20,\n    fontWeight: 'bold',\n    color: colors.text,\n    marginTop: 16,\n    marginBottom: 8,\n  },\n  photo: {\n    width: '100%',\n    height: 360,\n    borderRadius: 12,\n    backgroundColor: colors.primaryLight,\n    resizeMode: 'contain',\n  },\n  photoPlaceholder: {\n    alignItems: 'center',\n    justifyContent: 'center',\n  },\n  placeholderText: {\n    fontSize: 18,\n    color: colors.muted,\n  },\n  row: {\n    flexDirection: 'row',\n    marginHorizontal: -6, // cancels the padding on the outside edges\n  },\n  half: {\n    flex: 1,\n    paddingHorizontal: 6,\n  },\n  info: {\n    fontSize: 16,\n    color: colors.text,\n    marginBottom: 6,\n  },\n});\n"
  },
  {
    "stage": "Screens",
    "kind": "file",
    "title": "The researcher decides (MatchReviewScreen.js)",
    "file": "src/screens/MatchReviewScreen.js",
    "lang": "javascript",
    "intro": "Create <code>src/screens/MatchReviewScreen.js</code>. Together with <code>matching.js</code>, this is the heart of the app: it is where a person, not the computer, decides who the turtle is.",
    "what": "It shows the new photo, its date, shell side and location, which method ran and how long it took. Below, each candidate from <code>findCandidates</code> appears as a <code>TurtleCard</code> with its rank, score and a <b>This is it</b> button. There are three possible decisions:<ul><li><b>This is it</b>: links the photo to that turtle (status <code>confirmed</code>), logs the prediction as accepted, and opens the turtle's profile.</li><li><b>Register new turtle</b>: opens a small form (name and optional field code), creates the turtle, links the photo (status <code>new_turtle</code>) and opens the profile.</li><li><b>Not sure, decide later</b>: marks the photo <code>unresolved</code> and goes Home, where it waits under Needs review.</li></ul>",
    "why": "Wrongly matching two turtles would merge their histories and spoil years of data, so the rule is: the app suggests, the researcher decides, and \"not sure\" is always allowed. Each accepted suggestion is saved in the <code>predictions</code> table with its rank, score, method and time, which gives the research an honest record of how well each method performs.",
    "walkthrough": [
      "<code>const observationId = route.params.observationId;</code>: reads the parameter the New observation screen (or Home) sent.",
      "<code>useEffect(() =&gt; { async function load() {...} load(); }, [observationId]);</code>: <code>useEffect</code> cannot be <code>async</code> itself, so we define an async function inside and call it.",
      "<code>const result = await findCandidates(db, obs, activeModel);</code>: asks the matching rule for candidates. This screen does not care which method produced them.",
      "<code>await setObservationDecision(db, observationId, turtle.id, 'confirmed');</code>: the moment a decision is stored. Nothing is linked until the researcher taps.",
      "<code>await savePrediction(db, { ..., rank: rank, human_decision: 'accepted' })</code>: logs what was suggested and that the human agreed.",
      "<code>if (newLabel.trim() === '') { alert(...); return; }</code>: a new turtle must have a name. <code>trim()</code> removes spaces so \"   \" does not count.",
      "<code>navigation.popToTop()</code>: closes every screen above Home in the stack and goes back to it.",
      "<code>candidate.score === null ? '—' : candidate.score.toFixed(2)</code>: manual review has no score, so a dash is shown."
    ],
    "links": [
      {
        "title": "Navigation actions (React Navigation docs)",
        "url": "https://reactnavigation.org/docs/navigation-actions"
      },
      {
        "title": "Updating objects in state (react.dev)",
        "url": "https://react.dev/learn/updating-objects-in-state"
      },
      {
        "title": "Human-in-the-loop machine learning (Wikipedia)",
        "url": "https://en.wikipedia.org/wiki/Human-in-the-loop"
      }
    ],
    "code": "// =============================================================\n// MatchReviewScreen.js  –  \"Is this a turtle we already know?\"\n//\n// Shows the new photo at the top and a ranked list of possible\n// matches underneath. The researcher (a human!) always decides:\n//   • \"This is it\"           -> photo belongs to that turtle\n//   • \"Register new turtle\"  -> creates a new turtle profile\n//   • \"Not sure\"             -> keeps it as \"unresolved\" for later\n// =============================================================\n\nimport { useState, useEffect } from 'react';\nimport { View, Text, Image, StyleSheet } from 'react-native';\nimport { useSQLiteContext } from 'expo-sqlite';\n\nimport ScreenContainer from '../components/ScreenContainer';\nimport AppButton from '../components/AppButton';\nimport FormField from '../components/FormField';\nimport TurtleCard from '../components/TurtleCard';\nimport { findCandidates } from '../helpers/matching';\nimport { formatDate, formatLocation } from '../helpers/format';\nimport {\n  getObservation,\n  getActiveModel,\n  createTurtle,\n  setObservationDecision,\n  savePrediction,\n} from '../database/database';\nimport { colors } from '../theme';\n\nexport default function MatchReviewScreen({ navigation, route }) {\n  const db = useSQLiteContext();\n\n  // The previous screen sent us the observation's id number.\n  const observationId = route.params.observationId;\n\n  const [observation, setObservation] = useState(null);\n  const [model, setModel] = useState(null);\n  const [candidates, setCandidates] = useState([]);\n  const [inferenceMs, setInferenceMs] = useState(null);\n  const [loading, setLoading] = useState(true);\n\n  // Form for registering a new turtle\n  const [showNewForm, setShowNewForm] = useState(false);\n  const [newLabel, setNewLabel] = useState('');\n  const [newCode, setNewCode] = useState('');\n\n  // Load the observation and its possible matches once, when the screen opens.\n  useEffect(() => {\n    async function load() {\n      const obs = await getObservation(db, observationId);\n      const activeModel = await getActiveModel(db);\n      const result = await findCandidates(db, obs, activeModel);\n\n      setObservation(obs);\n      setModel(activeModel);\n      setCandidates(result.candidates);\n      setInferenceMs(result.inferenceMs);\n      setLoading(false);\n    }\n    load();\n  }, [observationId]);\n\n  // --- Decision 1: it IS this turtle ---\n  async function handleConfirm(turtle, rank, score) {\n    await setObservationDecision(db, observationId, turtle.id, 'confirmed');\n    if (model) {\n      await savePrediction(db, {\n        observation_id: observationId,\n        model_id: model.id,\n        candidate_turtle_id: turtle.id,\n        rank: rank,\n        score: score,\n        inference_ms: inferenceMs,\n        human_decision: 'accepted',\n      });\n    }\n    navigation.replace('TurtleProfile', { turtleId: turtle.id });\n  }\n\n  // --- Decision 2: it's a turtle we have never seen ---\n  async function handleCreateNewTurtle() {\n    if (newLabel.trim() === '') {\n      alert('Please give the new turtle a name or label.');\n      return;\n    }\n    const newTurtleId = await createTurtle(db, { label: newLabel.trim(), field_code: newCode.trim() });\n    await setObservationDecision(db, observationId, newTurtleId, 'new_turtle');\n    navigation.replace('TurtleProfile', { turtleId: newTurtleId });\n  }\n\n  // --- Decision 3: not sure, decide later ---\n  async function handleUnresolved() {\n    await setObservationDecision(db, observationId, null, 'unresolved');\n    navigation.popToTop(); // back to the Home screen\n  }\n\n  // While the data is loading, show a short message.\n  if (loading) {\n    return (\n      <ScreenContainer>\n        <Text style={styles.info}>Looking for matches…</Text>\n      </ScreenContainer>\n    );\n  }\n\n  return (\n    <ScreenContainer>\n      {/* ---------- The new photo ---------- */}\n      <Image source={{ uri: observation.photo_uri }} style={styles.photo} />\n      <Text style={styles.info}>\n        {formatDate(observation.observed_at)} · {observation.shell_view} · {formatLocation(observation)}\n      </Text>\n      <Text style={styles.small}>\n        Method: {model ? model.name : 'none'} · took {inferenceMs} ms\n      </Text>\n\n      {/* ---------- Decision buttons ---------- */}\n      <View style={styles.row}>\n        <View style={styles.half}>\n          <AppButton title=\"Register new turtle\" onPress={() => setShowNewForm(!showNewForm)} />\n        </View>\n        <View style={styles.half}>\n          <AppButton title=\"Not sure, decide later\" variant=\"warning\" onPress={handleUnresolved} />\n        </View>\n      </View>\n\n      {/* The new-turtle form only shows after tapping \"Register new turtle\" */}\n      {showNewForm && (\n        <View style={styles.newForm}>\n          <FormField label=\"Name / label\" value={newLabel} onChangeText={setNewLabel} placeholder=\"e.g. Shelly\" />\n          <FormField label=\"Field code (optional)\" value={newCode} onChangeText={setNewCode} placeholder=\"e.g. 107\" />\n          <AppButton title=\"Save new turtle\" onPress={handleCreateNewTurtle} />\n        </View>\n      )}\n\n      {/* ---------- Possible matches ---------- */}\n      <Text style={styles.heading}>Possible matches ({candidates.length})</Text>\n      <Text style={styles.small}>\n        Compare the shell patterns by eye. A score is only a hint, not proof.\n      </Text>\n\n      {candidates.length === 0 && (\n        <Text style={styles.info}>No turtles saved yet, so this must be a new turtle.</Text>\n      )}\n\n      {candidates.map((candidate, index) => {\n        const rank = index + 1;\n        return (\n          <TurtleCard key={candidate.turtle.id} turtle={candidate.turtle}>\n            <Text style={styles.rank}>\n              #{rank} · Score: {candidate.score === null ? '—' : candidate.score.toFixed(2)}\n            </Text>\n            <AppButton\n              title=\"This is it\"\n              onPress={() => handleConfirm(candidate.turtle, rank, candidate.score)}\n            />\n          </TurtleCard>\n        );\n      })}\n    </ScreenContainer>\n  );\n}\n\nconst styles = StyleSheet.create({\n  photo: {\n    width: '100%',\n    height: 360,\n    borderRadius: 16,\n    backgroundColor: colors.primaryLight,\n    resizeMode: 'contain',\n  },\n  heading: {\n    fontSize: 20,\n    fontWeight: 'bold',\n    color: colors.text,\n    marginTop: 20,\n  },\n  info: {\n    fontSize: 16,\n    color: colors.text,\n    marginTop: 8,\n  },\n  small: {\n    fontSize: 14,\n    color: colors.muted,\n    marginTop: 4,\n    marginBottom: 10,\n  },\n  row: {\n    flexDirection: 'row',\n    marginHorizontal: -6,\n  },\n  half: {\n    flex: 1,\n    paddingHorizontal: 6,\n  },\n  newForm: {\n    backgroundColor: colors.primaryLight,\n    borderRadius: 16,\n    padding: 16,\n    marginTop: 8,\n  },\n  rank: {\n    fontSize: 15,\n    fontWeight: 'bold',\n    color: colors.primary,\n    marginTop: 6,\n  },\n});\n"
  },
  {
    "stage": "Screens",
    "kind": "file",
    "title": "One turtle's history (TurtleProfileScreen.js)",
    "file": "src/screens/TurtleProfileScreen.js",
    "lang": "javascript",
    "intro": "Create <code>src/screens/TurtleProfileScreen.js</code>. It shows one turtle's details, which you can edit, and every encounter with it.",
    "what": "The top card shows the label, field code, sex, when the turtle was first added and notes, with an <b>Edit details</b> button that turns them into a form. Below, <b>Encounters (N)</b> lists every photo of this turtle, newest first, with date, shell side, location and status.",
    "why": "The encounter history is what the whole project is for: seeing where and when the same turtle was found over time. Editing lives here because details such as sex are often learned after the first sighting.",
    "walkthrough": [
      "<code>const [editing, setEditing] = useState(false);</code>: one true/false state switches the card between viewing and editing.",
      "<code>setLabel(t.label); setFieldCode(t.field_code || '');</code>: fills the edit boxes with the saved values. <code>|| ''</code> uses an empty string if the code is missing.",
      "<code>{editing ? ( ...form... ) : ( ...details... )}</code>: draw one or the other depending on <code>editing</code>.",
      "<code>await updateTurtle(...); setEditing(false); loadData();</code>: save, leave edit mode, then reload so the card shows what is really in the database.",
      "<code>if (!turtle) { return (...Loading...) }</code>: the first draw happens before the database answers, so show \"Loading\" until <code>turtle</code> is filled."
    ],
    "links": [
      {
        "title": "Conditional rendering (react.dev)",
        "url": "https://react.dev/learn/conditional-rendering"
      },
      {
        "title": "Sharing state between components (react.dev)",
        "url": "https://react.dev/learn/sharing-state-between-components"
      }
    ],
    "code": "// =============================================================\n// TurtleProfileScreen.js  –  everything about ONE turtle:\n// its details (which you can edit) and every time it was seen.\n// =============================================================\n\nimport { useState, useCallback } from 'react';\nimport { View, Text, Image, StyleSheet } from 'react-native';\nimport { useFocusEffect } from '@react-navigation/native';\nimport { useSQLiteContext } from 'expo-sqlite';\n\nimport ScreenContainer from '../components/ScreenContainer';\nimport AppButton from '../components/AppButton';\nimport FormField from '../components/FormField';\nimport ChoiceChips from '../components/ChoiceChips';\nimport { getTurtle, updateTurtle, getObservationsForTurtle } from '../database/database';\nimport { formatDate, formatLocation, STATUS_LABELS } from '../helpers/format';\nimport { colors } from '../theme';\n\nexport default function TurtleProfileScreen({ navigation, route }) {\n  const db = useSQLiteContext();\n  const turtleId = route.params.turtleId;\n\n  const [turtle, setTurtle] = useState(null);\n  const [encounters, setEncounters] = useState([]);\n\n  // Edit mode: when true, the details become text boxes.\n  const [editing, setEditing] = useState(false);\n  const [label, setLabel] = useState('');\n  const [fieldCode, setFieldCode] = useState('');\n  const [sex, setSex] = useState('unknown');\n  const [notes, setNotes] = useState('');\n\n  async function loadData() {\n    const t = await getTurtle(db, turtleId);\n    setTurtle(t);\n    setEncounters(await getObservationsForTurtle(db, turtleId));\n\n    // Fill the edit boxes with the current values.\n    setLabel(t.label);\n    setFieldCode(t.field_code || '');\n    setSex(t.sex || 'unknown');\n    setNotes(t.notes || '');\n  }\n\n  useFocusEffect(\n    useCallback(() => {\n      loadData();\n    }, [turtleId])\n  );\n\n  async function handleSave() {\n    if (label.trim() === '') {\n      alert('The name / label cannot be empty.');\n      return;\n    }\n    await updateTurtle(db, turtleId, {\n      label: label.trim(),\n      field_code: fieldCode.trim(),\n      sex: sex,\n      notes: notes.trim(),\n    });\n    setEditing(false);\n    loadData();\n  }\n\n  if (!turtle) {\n    return (\n      <ScreenContainer>\n        <Text>Loading…</Text>\n      </ScreenContainer>\n    );\n  }\n\n  return (\n    <ScreenContainer>\n      {/* ---------- Details ---------- */}\n      {editing ? (\n        <View style={styles.card}>\n          <FormField label=\"Name / label\" value={label} onChangeText={setLabel} />\n          <FormField label=\"Field code\" value={fieldCode} onChangeText={setFieldCode} />\n          <Text style={styles.fieldLabel}>Sex</Text>\n          <ChoiceChips options={['female', 'male', 'unknown']} selected={sex} onSelect={setSex} />\n          <FormField label=\"Notes\" value={notes} onChangeText={setNotes} multiline />\n          <AppButton title=\"Save changes\" onPress={handleSave} />\n          <AppButton title=\"Cancel\" variant=\"outline\" onPress={() => setEditing(false)} />\n        </View>\n      ) : (\n        <View style={styles.card}>\n          <Text style={styles.name}>{turtle.label}</Text>\n          <Text style={styles.detail}>Field code: {turtle.field_code || '—'}</Text>\n          <Text style={styles.detail}>Sex: {turtle.sex || 'unknown'}</Text>\n          <Text style={styles.detail}>First added: {formatDate(turtle.created_at)}</Text>\n          {turtle.notes ? <Text style={styles.detail}>Notes: {turtle.notes}</Text> : null}\n          <AppButton title=\"Edit details\" variant=\"outline\" onPress={() => setEditing(true)} />\n        </View>\n      )}\n\n      {/* ---------- Encounter history ---------- */}\n      <Text style={styles.heading}>Encounters ({encounters.length})</Text>\n      {encounters.map((obs) => (\n        <View key={obs.id} style={styles.encounter}>\n          <Image source={{ uri: obs.photo_uri }} style={styles.photo} />\n          <View style={styles.encounterInfo}>\n            <Text style={styles.encounterDate}>{formatDate(obs.observed_at)}</Text>\n            <Text style={styles.detail}>Shell view: {obs.shell_view || '—'}</Text>\n            <Text style={styles.detail}>Location: {formatLocation(obs)}</Text>\n            <Text style={styles.detail}>Status: {STATUS_LABELS[obs.status]}</Text>\n            {obs.notes ? <Text style={styles.detail}>Notes: {obs.notes}</Text> : null}\n          </View>\n        </View>\n      ))}\n\n      <AppButton title=\"Back to all turtles\" variant=\"outline\" onPress={() => navigation.popToTop()} />\n    </ScreenContainer>\n  );\n}\n\nconst styles = StyleSheet.create({\n  card: {\n    backgroundColor: colors.white,\n    borderRadius: 16,\n    borderWidth: 1,\n    borderColor: colors.border,\n    padding: 20,\n  },\n  name: {\n    fontSize: 28,\n    fontWeight: 'bold',\n    color: colors.text,\n    marginBottom: 8,\n  },\n  fieldLabel: {\n    fontSize: 15,\n    fontWeight: 'bold',\n    color: colors.text,\n    marginBottom: 6,\n  },\n  detail: {\n    fontSize: 16,\n    color: colors.muted,\n    marginBottom: 4,\n  },\n  heading: {\n    fontSize: 22,\n    fontWeight: 'bold',\n    color: colors.text,\n    marginTop: 24,\n    marginBottom: 10,\n  },\n  encounter: {\n    flexDirection: 'row',\n    backgroundColor: colors.white,\n    borderRadius: 16,\n    borderWidth: 1,\n    borderColor: colors.border,\n    padding: 12,\n    marginBottom: 12,\n  },\n  photo: {\n    width: 180,\n    height: 180,\n    borderRadius: 8,\n  },\n  encounterInfo: {\n    flex: 1,\n    marginLeft: 16,\n  },\n  encounterDate: {\n    fontSize: 18,\n    fontWeight: 'bold',\n    color: colors.text,\n    marginBottom: 6,\n  },\n});\n"
  },
  {
    "stage": "Screens",
    "kind": "file",
    "title": "Method and export (SettingsScreen.js)",
    "file": "src/screens/SettingsScreen.js",
    "lang": "javascript",
    "intro": "Create <code>src/screens/SettingsScreen.js</code>. Here the researcher picks the matching method and exports the data.",
    "what": "It lists the four rows from the <code>ml_models</code> table as radio buttons, with \"Manual review (no AI)\" selected at first. Tapping one makes it active. <b>Export observations (CSV)</b> calls the helper from <code>exportCsv.js</code>.",
    "why": "The active method is stored in the database, not just in the screen's memory, so the choice survives restarts and every observation records which method was active when it was taken. The research can then compare methods fairly.",
    "walkthrough": [
      "<code>setModels(await getAllModels(db));</code>: waits for the rows, then stores them in state in one line.",
      "<code>model.is_active === 1</code>: SQLite has no true/false type, so we store 1 and 0.",
      "<code>&lt;View style={styles.radioRing}&gt;{model.is_active === 1 &amp;&amp; &lt;View style={styles.radioDot} /&gt;}&lt;/View&gt;</code>: a radio button drawn from two circles: a ring, and a dot inside it only when selected.",
      "<code>loadModels(); // reload so the selected circle moves</code>: after changing the database, read it again so the screen matches."
    ],
    "links": [
      {
        "title": "View (React Native docs)",
        "url": "https://reactnative.dev/docs/view"
      },
      {
        "title": "expo-sharing (Expo docs)",
        "url": "https://docs.expo.dev/versions/latest/sdk/sharing/"
      }
    ],
    "code": "// =============================================================\n// SettingsScreen.js  –  choose the matching method and export data.\n// =============================================================\n\nimport { useState, useCallback } from 'react';\nimport { View, Text, Pressable, StyleSheet } from 'react-native';\nimport { useFocusEffect } from '@react-navigation/native';\nimport { useSQLiteContext } from 'expo-sqlite';\n\nimport ScreenContainer from '../components/ScreenContainer';\nimport AppButton from '../components/AppButton';\nimport { getAllModels, setActiveModel } from '../database/database';\nimport { exportObservationsToCsv } from '../helpers/exportCsv';\nimport { colors } from '../theme';\n\nexport default function SettingsScreen() {\n  const db = useSQLiteContext();\n  const [models, setModels] = useState([]);\n\n  async function loadModels() {\n    setModels(await getAllModels(db));\n  }\n\n  useFocusEffect(\n    useCallback(() => {\n      loadModels();\n    }, [])\n  );\n\n  async function handleSelectModel(modelId) {\n    await setActiveModel(db, modelId);\n    loadModels(); // reload so the selected circle moves\n  }\n\n  return (\n    <ScreenContainer>\n      {/* ---------- Matching method ---------- */}\n      <Text style={styles.heading}>Matching method</Text>\n      <Text style={styles.small}>\n        Only \"Manual review\" works right now. The other methods will be added after the\n        research experiments show which one works best.\n      </Text>\n\n      {models.map((model) => (\n        <Pressable\n          key={model.id}\n          onPress={() => handleSelectModel(model.id)}\n          style={[styles.modelRow, model.is_active === 1 && styles.modelRowActive]}\n        >\n          {/* A round radio button drawn with plain shapes: a ring, filled in the middle when selected */}\n          <View style={styles.radioRing}>\n            {model.is_active === 1 && <View style={styles.radioDot} />}\n          </View>\n          <View>\n            <Text style={styles.modelName}>{model.name}</Text>\n            <Text style={styles.small}>Version: {model.version}</Text>\n          </View>\n        </Pressable>\n      ))}\n\n      {/* ---------- Export ---------- */}\n      <Text style={styles.heading}>Export data</Text>\n      <Text style={styles.small}>\n        Saves every observation as a CSV file (opens in Excel) and lets you send it by\n        email, Google Drive or USB.\n      </Text>\n      <AppButton title=\"Export observations (CSV)\" onPress={() => exportObservationsToCsv(db)} />\n\n      {/* ---------- About ---------- */}\n      <Text style={styles.heading}>About</Text>\n      <Text style={styles.small}>\n        TurtleID v1.0 · Works fully offline · All data stays on this tablet.\n      </Text>\n    </ScreenContainer>\n  );\n}\n\nconst styles = StyleSheet.create({\n  heading: {\n    fontSize: 22,\n    fontWeight: 'bold',\n    color: colors.text,\n    marginTop: 16,\n    marginBottom: 6,\n  },\n  small: {\n    fontSize: 14,\n    color: colors.muted,\n    marginBottom: 8,\n  },\n  modelRow: {\n    flexDirection: 'row',\n    alignItems: 'center',\n    backgroundColor: colors.white,\n    borderRadius: 16,\n    borderWidth: 1,\n    borderColor: colors.border,\n    padding: 14,\n    marginBottom: 10,\n  },\n  modelRowActive: {\n    borderColor: colors.primary,\n    borderWidth: 2,\n    backgroundColor: colors.primaryLight,\n  },\n  radioRing: {\n    width: 24,\n    height: 24,\n    borderRadius: 12,\n    borderWidth: 2,\n    borderColor: colors.primary,\n    alignItems: 'center',\n    justifyContent: 'center',\n    marginRight: 14,\n  },\n  radioDot: {\n    width: 12,\n    height: 12,\n    borderRadius: 6,\n    backgroundColor: colors.primary,\n  },\n  modelName: {\n    fontSize: 17,\n    fontWeight: 'bold',\n    color: colors.text,\n  },\n});\n"
  },
  {
    "stage": "Wire it together",
    "kind": "file",
    "title": "Open the database and list the screens (App.js)",
    "file": "App.js",
    "lang": "javascript",
    "intro": "Replace the template's <code>App.js</code> (in the <code>TurtleID</code> folder) with this one. It connects everything you have written.",
    "what": "<code>SQLiteProvider</code> opens the file <code>turtleid.db</code> and runs <code>setupDatabase</code> once at start-up. <code>NavigationContainer</code> and <code>Stack.Navigator</code> list the five screens, start on Home, and give every header the green colour and a title.",
    "why": "The database is opened once, here, and shared with every screen through <code>useSQLiteContext</code>, so no screen opens its own copy. Listing every screen in one place gives you a map of the whole app. To add a screen later you create its file, import it here and add one <code>&lt;Stack.Screen&gt;</code> line.",
    "walkthrough": [
      "<code>&lt;SQLiteProvider databaseName=\"turtleid.db\" onInit={setupDatabase}&gt;</code>: open the database file and make sure the tables exist before any screen uses them.",
      "<code>const Stack = createNativeStackNavigator();</code>: a stack works like a pile of cards: opening a screen puts it on top, Back takes it off.",
      "<code>&lt;Stack.Screen name=\"MatchReview\" component={MatchReviewScreen} ... /&gt;</code>: <code>name</code> is what <code>navigation.navigate('MatchReview')</code> uses. A typo in either place means the screen is not found.",
      "<code>initialRouteName=\"Home\"</code>: the first screen to show.",
      "<code>screenOptions={{ headerStyle: { backgroundColor: colors.primary } }}</code>: one header style for all screens, from <code>theme.js</code>.",
      "<code>&lt;StatusBar style=\"light\" /&gt;</code>: white clock and battery icons, readable on the green header."
    ],
    "links": [
      {
        "title": "Getting started (React Navigation docs)",
        "url": "https://reactnavigation.org/docs/getting-started"
      },
      {
        "title": "SQLiteProvider (Expo docs)",
        "url": "https://docs.expo.dev/versions/latest/sdk/sqlite/"
      }
    ],
    "code": "// =============================================================\n// App.js  –  the \"front door\" of the TurtleID app.\n//\n// This file does only two jobs:\n//   1. Opens the on-device database (SQLiteProvider).\n//   2. Lists every screen in the app (the \"Stack\" navigator).\n//\n// If you want to add a new screen later:\n//   a) create the file in src/screens/\n//   b) import it below\n//   c) add one <Stack.Screen ... /> line\n// =============================================================\n\nimport { StatusBar } from 'expo-status-bar';\nimport { SQLiteProvider } from 'expo-sqlite';\nimport { NavigationContainer } from '@react-navigation/native';\nimport { createNativeStackNavigator } from '@react-navigation/native-stack';\n\nimport { setupDatabase } from './src/database/database';\nimport { colors } from './src/theme';\n\n// Our screens (one file per screen)\nimport HomeScreen from './src/screens/HomeScreen';\nimport NewObservationScreen from './src/screens/NewObservationScreen';\nimport MatchReviewScreen from './src/screens/MatchReviewScreen';\nimport TurtleProfileScreen from './src/screens/TurtleProfileScreen';\nimport SettingsScreen from './src/screens/SettingsScreen';\n\n// A \"stack\" works like a pile of cards: opening a screen puts it on\n// top, pressing Back takes it off again.\nconst Stack = createNativeStackNavigator();\n\nexport default function App() {\n  return (\n    // SQLiteProvider opens the file \"turtleid.db\" on the tablet.\n    // onInit runs once at start-up and creates our tables if needed.\n    <SQLiteProvider databaseName=\"turtleid.db\" onInit={setupDatabase}>\n      <NavigationContainer>\n        <Stack.Navigator\n          initialRouteName=\"Home\"\n          screenOptions={{\n            headerStyle: { backgroundColor: colors.primary },\n            headerTintColor: colors.white,\n            headerTitleStyle: { fontWeight: 'bold' },\n          }}\n        >\n          <Stack.Screen name=\"Home\" component={HomeScreen} options={{ title: 'TurtleID' }} />\n          <Stack.Screen name=\"NewObservation\" component={NewObservationScreen} options={{ title: 'New observation' }} />\n          <Stack.Screen name=\"MatchReview\" component={MatchReviewScreen} options={{ title: 'Review matches' }} />\n          <Stack.Screen name=\"TurtleProfile\" component={TurtleProfileScreen} options={{ title: 'Turtle profile' }} />\n          <Stack.Screen name=\"Settings\" component={SettingsScreen} options={{ title: 'Settings' }} />\n        </Stack.Navigator>\n      </NavigationContainer>\n      <StatusBar style=\"light\" />\n    </SQLiteProvider>\n  );\n}\n"
  },
  {
    "stage": "Wire it together",
    "kind": "file",
    "title": "The starting point (index.js)",
    "file": "index.js",
    "lang": "javascript",
    "intro": "Replace the template's <code>index.js</code> (in the <code>TurtleID</code> folder) with this one. Only the comments are different from the template.",
    "what": "It imports <code>App</code> from <code>App.js</code> and registers it as the app's main component, so React Native knows what to draw first.",
    "why": "<code>package.json</code> says <code>\"main\": \"index.js\"</code>, so this is the first file that runs. Keeping it tiny and separate from <code>App.js</code> means you never need to touch it: all real changes happen in <code>App.js</code> and <code>src/</code>.",
    "walkthrough": [
      "<code>import { registerRootComponent } from 'expo';</code>: a helper from Expo. The curly braces pick one named export.",
      "<code>import App from './App';</code>: <code>./</code> means \"in this same folder\". No <code>.js</code> ending is needed.",
      "<code>registerRootComponent(App);</code>: \"App is the root\", the top of every screen."
    ],
    "links": [
      {
        "title": "registerRootComponent (Expo docs)",
        "url": "https://docs.expo.dev/versions/latest/sdk/expo/"
      },
      {
        "title": "import (MDN)",
        "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import"
      }
    ],
    "code": "// =============================================================\n// index.js  –  the very first file the phone or tablet runs.\n//\n// Expo looks for this file because package.json says\n// \"main\": \"index.js\". Its only job is to hand our App component\n// (from App.js) to React Native so it can draw it on the screen.\n// You will almost never need to change this file.\n// =============================================================\n\nimport { registerRootComponent } from 'expo';\n\nimport App from './App';\n\n// registerRootComponent tells React Native: \"App is the main screen\".\n// It works the same in Expo Go and in a real installed build.\nregisterRootComponent(App);\n"
  },
  {
    "stage": "Run and test",
    "kind": "command",
    "title": "Run the whole app",
    "intro": "You need <b>one terminal</b> (in VS Code, in the <code>TurtleID</code> folder) and the tablet with Expo Go. Start the server, scan the QR code, then follow the test script below.",
    "commands": "# Check the project for version problems (optional)\nnpx expo-doctor\n\n# Start the development server and show a QR code\nnpx expo start\n# OR, if the tablet cannot connect over the college Wi-Fi:\nnpx expo start --tunnel\n\n# Stop the server with Ctrl + C",
    "what": "<code>npx expo start</code> builds your JavaScript and shows a QR code in the terminal. On the tablet, open <b>Expo Go</b>, tap <b>Scan QR code</b> and point it at the screen. The first load takes up to a minute. After that, saving any file in VS Code updates the tablet within a second or two. There is no website to open and no login: everything happens on the tablet, and the database creates itself on first start.",
    "why": "Follow this test script in order. Each line says what you should see, so you know every part works.<ol><li>The app opens on <b>TurtleID</b> with a green header and the text <i>No turtles yet. Tap \"New observation\" to photograph your first turtle.</i></li><li>Tap <b>Settings and export</b>. You should see four methods, with <b>Manual review (no AI)</b> selected and the others showing <i>Version: not installed</i>. Go back.</li><li>Tap <b>New observation</b>. Allow location. Under 3, the date and time are filled in and GPS shows two numbers (or <i>not available</i> indoors). Take a photo of anything, pick <b>plastron</b>, tap <b>Save and find matches</b>.</li><li>On <b>Review matches</b> you should see <i>Possible matches (0)</i> and <i>No turtles saved yet, so this must be a new turtle.</i> Tap <b>Register new turtle</b>, type <b>Shelly</b> and code <b>107</b>, tap <b>Save new turtle</b>.</li><li>The profile shows <b>Shelly</b>, <i>Field code: 107</i> and <i>Encounters (1)</i> with status <i>New turtle</i>. Tap <b>Back to all turtles</b>: Shelly is listed, <i>Seen 1 time(s)</i>.</li><li>Make a second observation. This time Shelly appears as candidate <i>#1</i>, with a dash where the score would be. Tap <b>This is it</b>: the profile now shows <i>Encounters (2)</i>, the new one marked <i>Matched to turtle</i>.</li><li>Make a third observation and tap <b>Not sure, decide later</b>. Home now shows <b>Needs review (1)</b> with an orange-bordered photo labelled <i>Not sure yet</i>. Tap it to decide.</li><li>Type <b>107</b> in the search box: only Shelly shows. Type <b>zzz</b>: the list is empty.</li><li>In Settings choose <b>ORB feature matching</b>, then make an observation. You should get <i>ORB feature matching is not installed yet. Showing all turtles instead.</i>, because that method is only a placeholder. Switch back to Manual review.</li><li>In Settings tap <b>Export observations (CSV)</b>. The Share menu opens with a file named <code>turtleid_export_...csv</code>. Before any observation exists, it says <i>There are no observations to export yet.</i></li></ol>",
    "walkthrough": [
      "<code>npx expo start</code>: starts <b>Metro</b>, the tool that bundles your files and serves them to Expo Go on port 8081.",
      "<code>--tunnel</code>: sends the connection through the internet instead of the local Wi-Fi. Slower, but works when the network blocks devices from seeing each other. The first time it asks to install <code>@expo/ngrok</code>: type <code>y</code>.",
      "<code>npx expo-doctor</code>: checks that every library version fits Expo SDK 58.",
      "Press <code>r</code> in the terminal to reload the app on the tablet, and <code>j</code> to open the debugger.",
      "Data lives in Expo Go's storage on the tablet. Clearing Expo Go's storage or uninstalling it deletes the database and photos, so export a CSV first."
    ],
    "links": [
      {
        "title": "Start developing (Expo docs)",
        "url": "https://docs.expo.dev/get-started/start-developing/"
      },
      {
        "title": "Expo CLI (Expo docs)",
        "url": "https://docs.expo.dev/more/expo-cli/"
      }
    ]
  },
  {
    "stage": "Run and test",
    "kind": "read",
    "title": "Troubleshooting",
    "intro": "Find the message you see in bold, then read the cause and the fix.",
    "what": "<ul><li><b>npx : File C:\\Program Files\\nodejs\\npx.ps1 cannot be loaded because running scripts is disabled on this system.</b> Cause: Windows PowerShell blocks scripts by default. Fix: run <code>Set-ExecutionPolicy -Scope CurrentUser RemoteSigned</code> once and answer <code>Y</code>, or switch the VS Code terminal to Command Prompt.</li><li><b>'node' is not recognized as an internal or external command</b> (or <b>The term 'npx' is not recognized</b>). Cause: Node.js is not installed, or VS Code was open while you installed it. Fix: install Node 22 LTS, then close and reopen VS Code.</li><li><b>ConfigError: Cannot determine the project's Expo SDK version because the module `expo` is not installed.</b> Cause: you skipped <code>npm install</code>, or ran the command outside the <code>TurtleID</code> folder. Fix: <code>cd TurtleID</code>, then <code>npm install</code>.</li><li><b>Unable to resolve module ../components/AppButton from ...</b> Cause: a file is missing, in the wrong folder, or named differently (names are case-sensitive: <code>AppButton.js</code>, not <code>appButton.js</code>). Fix: compare the file path with the step that creates it.</li><li><b>Port 8081 is being used by another process</b> Cause: an earlier <code>npx expo start</code> is still running. Fix: answer <code>Y</code> to use another port, or close the old terminal (<code>Ctrl + C</code>).</li><li><b>Could not connect to development server</b> or Expo Go keeps loading. Cause: the tablet and computer are on different networks, or the Wi-Fi blocks devices from talking to each other (common on college networks). Fix: use the same Wi-Fi, or run <code>npx expo start --tunnel</code>.</li><li><b>Project is incompatible with this version of Expo Go</b> Cause: Expo Go on the tablet is for a different SDK. Fix: update Expo Go from the Play Store. This project uses SDK 58.</li><li><b>TurtleID needs camera permission to take shell photos.</b> or <b>Location permission was not given.</b> Cause: you tapped Deny. Fix: Android <b>Settings</b>, <b>Apps</b>, <b>Expo Go</b>, <b>Permissions</b>, and allow Camera and Location.</li><li><b>Could not get a GPS fix. Try again in the open, or type the place name.</b> Cause: indoors or under thick trees GPS may not get a position. Fix: tap <b>Get GPS again</b> outside, or type a place name.</li><li><b>The first load is very slow, or changes do not appear.</b> Cause: the first bundle is large, and the cache can get stale. Fix: wait for the progress bar to finish, or stop the server and run <code>npx expo start -c</code> to clear the cache.</li></ul>",
    "why": "Most problems come from the setup (Node, the network or permissions), not from your code. If the app shows a red error screen, read its first line: it names the file and line number where the problem is.",
    "links": [
      {
        "title": "Troubleshooting overview (Expo docs)",
        "url": "https://docs.expo.dev/troubleshooting/overview/"
      },
      {
        "title": "About execution policies (Microsoft Learn)",
        "url": "https://learn.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies"
      }
    ],
    "walkthrough": []
  },
  {
    "stage": "Run and test",
    "kind": "read",
    "title": "Ideas for next steps",
    "intro": "The app works. Here are features to add, from easiest to hardest.",
    "what": "<ol><li>Show a large version of a photo when you tap it on the profile screen.</li><li>Let the researcher delete an observation that was taken by mistake.</li><li>Add a weather or habitat choice to each observation with <code>ChoiceChips</code>.</li><li>Record which researcher took each photo (a new column and a field in Settings).</li><li>Show every sighting of a turtle on a map using its GPS points.</li><li>Back up the whole database file, not just a CSV, and restore it on another tablet.</li><li>Implement ORB feature matching inside <code>findCandidates</code> so candidates come with a real score.</li><li>Run a MegaDescriptor or DINOv2 model on the tablet with ONNX Runtime and store image embeddings. This needs a development build (<code>npx expo run:android</code> or EAS Build) instead of Expo Go.</li></ol>",
    "why": "The research plan compares ORB, MegaDescriptor and DINOv2 on the study's shell photos. Whichever wins only changes <code>src/helpers/matching.js</code>: the screens, the database and the predictions log are already built for it.",
    "links": [
      {
        "title": "Create a development build (Expo docs)",
        "url": "https://docs.expo.dev/develop/development-builds/create-a-build/"
      },
      {
        "title": "ONNX Runtime docs (onnxruntime.ai)",
        "url": "https://onnxruntime.ai/docs/"
      }
    ],
    "walkthrough": []
  }
];
