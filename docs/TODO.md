# 🧩 Flashcards App – Implementation TODO (Easy → Hard)

---

## ✅ 1. Project Setup (Foundation) — **DONE**

### Tasks

- [x] Initialize Vite + React + TypeScript project
- [x] Setup folder structure
- [x] Add basic styling (CSS or Tailwind)

### Acceptance Criteria

- [x] App runs locally with `npm run dev`
- [x] Clean folder structure exists
- [x] No TypeScript errors

---

## ✅ 2. Static Flashcards Data — **DONE**

### Tasks

- [x] Create `flashcards.ts`
- [x] Add sample German → English words

### Acceptance Criteria

- [x] Data loads correctly in app
- [x] At least 10–20 cards available
- [x] Each card has `id`, `german`, `english`

---

## ✅ 3. Basic Flashcard UI (No Logic) — **DONE**

### Tasks

- [x] Create `Flashcard` component
- [x] Display German word (front side)

### Acceptance Criteria

- [x] Card renders on screen
- [x] German word is visible
- [x] UI looks clean and centered

---

## ✅ 4. Card Flip Functionality — **DONE**

### Tasks

- [x] Add flip state (`isFlipped`)
- [x] Show English translation on flip
- [x] Add CSS animation

### Acceptance Criteria

- [x] Clicking card flips it
- [x] Back shows English word
- [x] Flip animation is smooth

---

## ✅ 5. Navigation Between Cards — **DONE**

### Tasks

- [x] Track current card index
- [x] Add "Next" functionality

### Acceptance Criteria

- [x] User can move to next card
- [x] Cards loop or stop at end
- [x] No crashes when navigating

---

## ✅ 6. Correct / Incorrect Buttons — **DONE**

### Tasks

- [x] Add two buttons:
  - ✅ Correct
  - ❌ Incorrect
- [x] Capture user choice

### Acceptance Criteria

- [x] Buttons appear after flip
- [x] Clicking button moves to next card
- [x] Action is logged (console or state)

---

## ✅ 7. State Management (useReducer) — **DONE**

### Tasks

- [x] Create global state (Context + Reducer)
- [x] Store:
  - current index
  - progress tracking

### Acceptance Criteria

- [x] State updates correctly
- [x] No prop drilling
- [x] Actions work (MARK_CORRECT / INCORRECT)

---

## ✅ 8. LocalStorage Integration — **DONE**

### Tasks

- [x] Save progress to LocalStorage
- [x] Load progress on app start

### Acceptance Criteria

- [x] Progress persists after refresh
- [x] Data structure matches spec
- [x] No data loss

---

## ✅ 9. Retry Mode (Incorrect Cards) — **DONE**

### Tasks

- [x] Filter cards with incorrect answers
- [x] Create Retry page/mode

### Acceptance Criteria

- [x] Only incorrect cards shown
- [x] Cards update as user improves
- [x] Empty state handled (no incorrect cards)

---

## ✅ 10. Statistics Page — **DONE**

### Tasks

- [x] Calculate:
  - Total attempted
  - Correct
  - Incorrect
  - Accuracy %

### Acceptance Criteria

- [x] Stats display correctly
- [x] Values update in real-time
- [x] Accuracy calculation is correct

---

## ✅ 11. Quiz Mode – Multiple Choice — **DONE**

### Tasks

- [x] Show German word
- [x] Generate 4 options (1 correct + 3 random)
- [x] Handle answer selection

### Acceptance Criteria

- [x] Exactly 4 options shown
- [x] Only one correct answer
- [x] Feedback on selection (correct/incorrect)

---

## ✅ 12. Quiz Mode – Fill in the Blank — **DONE**

### Tasks

- [x] Input field for answer
- [x] Validate answer

### Acceptance Criteria

- [x] Case-insensitive matching works
- [x] Trims whitespace
- [x] Accepts correct variations (basic flexibility)

---

## ✅ 13. Mode Switching (Learn / Retry / Quiz) — **DONE**

### Tasks

- [x] Add navigation or tabs
- [x] Switch between modes

### Acceptance Criteria

- [x] User can switch modes easily
- [x] State resets appropriately
- [x] No conflicts between modes

---

## ✅ 14. UI Polish & Animations — **DONE**

### Tasks

- [x] Improve styling
- [x] Add transitions
- [x] Better button states

### Acceptance Criteria

- [x] Smooth UX
- [x] Responsive design (mobile works)
- [x] Visual feedback on actions

---

## ✅ 15. Edge Cases & Stability — **DONE**

### Tasks

- [x] Handle:
  - No cards
  - All cards correct
  - Empty retry list

### Acceptance Criteria

- [x] App never crashes
- [x] Clear messages shown to user
- [x] Navigation remains stable
