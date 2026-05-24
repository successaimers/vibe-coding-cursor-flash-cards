# 📘 Flashcards Web App – Software Specification

## 1. 📌 Overview

### 1.1 Purpose

This document defines the requirements and design for a **German Learning Flashcards Web Application** built using **TypeScript, React, and Vite**. The app helps users learn German vocabulary through interactive flashcards, quizzes, and progress tracking.

---

### 1.2 Scope

The application will:

- Display German words as flashcards
- Allow flipping cards to reveal English translations
- Track correct/incorrect answers
- Provide a retry mode for incorrect cards
- Offer quiz/test modes
- Show learning statistics

This is a **local-only application** with no authentication and uses **LocalStorage** for persistence.

---

### 1.3 Tech Stack

- **Frontend:** React (with Vite)
- **Language:** TypeScript
- **State Management:** React Context / useReducer
- **Storage:** Browser LocalStorage
- **Styling:** CSS / Tailwind (optional)
- **Animations:** CSS transitions (card flip)

---

## 2. 🧩 Functional Requirements

### 2.1 Flashcard System

- Each card contains:
  - German word (front)
  - English translation (back)
- User can:
  - Flip card (click/tap)
  - Mark as:
    - ✅ Correct
    - ❌ Incorrect

---

### 2.2 Progress Tracking

- Store:
  - Total cards attempted
  - Correct answers
  - Incorrect answers
- Persist data in LocalStorage

---

### 2.3 Retry Mode

- Filter and show:
  - Only incorrectly answered cards
- Allow user to retry until correct

---

### 2.4 Quiz/Test Mode

#### A. Multiple Choice

- Show German word
- Provide **4 options**
- Only one correct answer
- Randomized options

#### B. Fill-in-the-Blank

- User types English translation
- Validation:
  - Case-insensitive
  - Trim whitespace
  - Flexible matching

---

### 2.5 Statistics Page

Display:

- Total cards studied
- Correct vs Incorrect count
- Accuracy percentage

---

## 3. 🧱 Non-Functional Requirements

- Fast load time (Vite optimized)
- Responsive UI (mobile-friendly)
- Smooth card flip animation
- Offline functionality (LocalStorage)

---

## 4. 🗂️ Data Model

### 4.1 Flashcard Structure

```

```

```
type Flashcard = {
  id: string;
  german: string;
  english: string;
};
```

---

### 4.2 User Progress

```

```

```
type CardProgress = {
  [cardId: string]: {
    correct: number;
    incorrect: number;
  };
};
```

---

### 4.3 App State

```

```

```
type AppState = {
  currentCardIndex: number;
  mode: "learn" | "retry" | "quiz";
  progress: CardProgress;
};
```

---

## 5. 🧠 State Management

Use **React Context + useReducer**

### Actions:

```

```

```
type Action =
  | { type: "MARK_CORRECT"; cardId: string }
  | { type: "MARK_INCORRECT"; cardId: string }
  | { type: "RESET_PROGRESS" }
  | { type: "SET_MODE"; mode: string };
```

---

## 6. 💾 LocalStorage Design

### Key:

```

```

```
"flashcard-progress"
```

### Stored Data:

```

```

```
{
  "card1": { "correct": 2, "incorrect": 1 },
  "card2": { "correct": 0, "incorrect": 3 }
}
```

---

## 7. 🖥️ UI Components

### 7.1 Pages

-   
Home / Learn Page  

-   
Retry Page  

-   
Quiz Page  

-   
Statistics Page  


---

### 7.2 Components

#### Flashcard

-   
Shows German word  

-   
Flip animation  

-   
Shows English translation  


#### Controls

-   
"Correct" button  

-   
"Incorrect" button  


#### Quiz Component

-   
MCQ options  

-   
Input field (fill mode)  


#### Stats Dashboard

-   
Summary cards  

-   
Accuracy bar  


---

## 8. 🔄 User Flow

### Learn Mode

1.   
User sees German word  

2.   
Click → flip card  

3.   
Click:  

  -   
  Correct OR Incorrect  

4.   
Move to next card  


---

### Retry Mode

1.   
System filters incorrect cards  

2.   
User retries until correct  


---

### Quiz Mode

1.   
User selects quiz type  

2.   
Answers questions  

3.   
Gets score  


---

## 9. 🎨 Animation (Card Flip)

Use CSS:

```

```

```
.card {
  perspective: 1000px;
}

.inner {
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

.flipped {
  transform: rotateY(180deg);
}
```

---

## 10. 🔁 Future Enhancements

-   
Spaced repetition algorithm  

-   
Audio pronunciation  

-   
Dark mode  

-   
Import/export flashcards  

-   
Difficulty levels  


---

## 11. 🚀 Project Structure

```

```

```
src/
 ├── components/
 │    ├── Flashcard.tsx
 │    ├── Quiz.tsx
 │    ├── Stats.tsx
 │
 ├── pages/
 │    ├── Learn.tsx
 │    ├── Retry.tsx
 │    ├── Quiz.tsx
 │    ├── Stats.tsx
 │
 ├── context/
 │    ├── AppContext.tsx
 │
 ├── data/
 │    ├── flashcards.ts
 │
 ├── utils/
 │    ├── storage.ts
 │
 └── App.tsx
```

---

## 12. ✅ Acceptance Criteria

-   
User can flip cards smoothly  

-   
Correct/incorrect tracking works  

-   
Retry mode filters incorrect cards  

-   
Quiz mode works with 4 options  

-   
Stats update correctly  

-   
Data persists after refresh

