
#  **README.md **

````markdown
# Sudoku — React Project 2  
Single-player Sudoku game built with **JavaScript**, **React**, and **Context API**, including Easy (6×6) and Normal (9×9) modes, mobile-responsive UI, and multiple extra-credit features.

---

##  **Overview**
This project is a full implementation of Sudoku with two difficulty modes. It includes randomly generated puzzles (via backtracking), live validation, cell-state highlighting, a timer, reset/new-game functionality, navigation pages, and a responsive layout that works on both desktop and mobile.

---

##  **Live Demo**
Render Link: submitted 
GitHub Repository: submitted

---

##  **Project Structure**
- `/` — Home  
- `/games` — Select Game Mode  
- `/games/easy` — Easy Sudoku (6×6)  
- `/games/normal` — Normal Sudoku (9×9)  
- `/rules` — Rules & Credits  
- `/login` — Mock Login  
- `/register` — Mock Register  
- `/scores` — Mock High Scores  

---

##  **Core Features**
###  Easy Mode (6×6)
- Half of all cells filled out  
- Read-only starting cells  
- User-editable empty cells  
- Live invalid highlighting  
- Timer + Reset + New Game  

###  Normal Mode (9×9)
- Exactly **28–30 cells filled** (per requirements)  
- Same validation rules as easy mode  

###  General Functionality
- Red highlighting for invalid values  
- Only accepts valid numbers (1–6 or 1–9)  
- Deleting values allowed  
- Board locks once solved  
- Congratulations banner when complete  

---

##  **Navigation & Pages**
All pages follow the layout required in Project 1, including:  
- Navbar  
- Routing via `react-router-dom`  
- Mock login, register, high scores pages  
- Rules page with credits section  
- Fully responsive design  

---

##  **State Management**
All game logic (board, timer, actions, updates) is stored in **React Context**, including:  
- Current puzzle state  
- Original puzzle state  
- Timer  
- Hint state  
- Local storage sync  
- Validation logic  

---

##  **Extra Credit Features Completed**

###   Local Storage Persistence  
Game state automatically saves after every action and restores on refresh.  
Located in: `src/context/GameContext.js`.

###  Backtracking Puzzle Generation  
Sudoku boards are generated using a true backtracking algorithm ensuring one valid solution.  
Located in: `src/utils/generator.js`.

###  Hint System  
Highlights a cell with exactly one valid possible value.  
Located in: `src/components/GameControls.js`.





#  **WRITEUP**

### **1. Challenges Faced**
Building this Sudoku game involved several interesting challenges. The biggest challenge was implementing correct Sudoku generation using backtracking while ensuring the board had a single valid solution. Managing invalid states, read-only cells, and user editing required careful state design so the UI responded instantly and correctly. Another challenge was building the Hint System so it only highlighted cells with a *unique* valid value, which required scanning the current board for legal moves. Finally, ensuring full responsiveness across both mobile and desktop required restructuring the layout and adjusting the navbar CSS to prevent overflow on smaller screens.

---

### **2. Additional Features I Would Add With More Time**
Given more time, I would implement full user authentication, persistent high scores, and a global leaderboard backed by a small backend service. I would also improve the UI animations (such as smooth cell highlight transitions), add difficulty levels beyond Easy and Normal, and create a keyboard-friendly input mode. Another improvement would be storing move history so users could “Undo” and “Redo” their actions and maybe even add daily challenges similar to modern Sudoku apps. A dark-mode toggle and haptic feedback (for mobile) would also enhance the overall user experience.

---

### **3. Assumptions Made During Development**
I assumed that the project requirements did not require validation for impossible puzzle states entered entirely by the user — only ensuring each **individual move** followed Sudoku constraints. I also assumed the Hint System did not need to highlight multiple cells, only *one uniquely solvable cell* as requested. For grid generation, I assumed that removing 50% of cells for easy mode and 28–30 cells for normal mode satisfied the difficulty guidelines. Finally, because login/register/high scores pages are mocked, I assumed their UI alone was sufficient without backend logic.

---

### **4. Time Taken to Complete the Assignment**
This project took approximately **3–4 days** of consistent work, including building the React structure, implementing Sudoku logic, testing layouts across mobile and desktop, debugging state issues, and completing the extra credit algorithms such as backtracking, hint detection, and persistent state storage.

---

### **5. Bonus Points Completed**
I completed **all three technical bonus features**:

#### ** Local Storage**
Game state is persisted and restored across refreshes.  
Code in: `GameContext.js`

#### ** Backtracking Algorithm**
Full backtracking Sudoku generator.  
Code in: `generator.js`

#### ** Hint System**
Highlights exactly one uniquely solvable cell.  
Code in: `GameControls.js`



---

#  **How to Run the Project Locally**

Follow these steps:

### **1. Clone the repository**


### **2. Install dependencies**

```bash
npm install
```

### **3. Start the development server**

```bash
npm start
```

### **4. Build for production (optional)**

```bash
npm run build
```


