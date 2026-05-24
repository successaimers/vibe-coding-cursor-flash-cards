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

## ✅ 3. Basic Flashcard UI (No Logic)

### Tasks

- Create `Flashcard` component
- Display German word (front side)

### Acceptance Criteria

- Card renders on screen
- German word is visible
- UI looks clean and centered

---

## ✅ 4. Card Flip Functionality

### Tasks

- Add flip state (`isFlipped`)
- Show English translation on flip
- Add CSS animation

### Acceptance Criteria

- Clicking card flips it
- Back shows English word
- Flip animation is smooth

---

## ✅ 5. Navigation Between Cards

### Tasks

- Track current card index
- Add "Next" functionality

### Acceptance Criteria

- User can move to next card
- Cards loop or stop at end
- No crashes when navigating

---

## ✅ 6. Correct / Incorrect Buttons

### Tasks

- Add two buttons:
  - ✅ Correct
  - ❌ Incorrect
- Capture user choice

### Acceptance Criteria

- Buttons appear after flip
- Clicking button moves to next card
- Action is logged (console or state)

---

## ✅ 7. State Management (useReducer)

### Tasks

- Create global state (Context + Reducer)
- Store:
  - current index
  - progress tracking

### Acceptance Criteria

- State updates correctly
- No prop drilling
- Actions work (MARK_CORRECT / INCORRECT)

---

## ✅ 8. LocalStorage Integration

### Tasks

- Save progress to LocalStorage
- Load progress on app start

### Acceptance Criteria

- Progress persists after refresh
- Data structure matches spec
- No data loss

---

## ✅ 9. Retry Mode (Incorrect Cards)

### Tasks

- Filter cards with incorrect answers
- Create Retry page/mode

### Acceptance Criteria

- Only incorrect cards shown
- Cards update as user improves
- Empty state handled (no गलत cards)

---

## ✅ 10. Statistics Page

### Tasks

- Calculate:
  - Total attempted
  - Correct
  - Incorrect
  - Accuracy %

### Acceptance Criteria

- Stats display correctly
- Values update in real-time
- Accuracy calculation is correct

---

## ✅ 11. Quiz Mode – Multiple Choice

### Tasks

- Show German word
- Generate 4 options (1 correct + 3 random)
- Handle answer selection

### Acceptance Criteria

- Exactly 4 options shown
- Only one correct answer
- Feedback on selection (correct/incorrect)

---

## ✅ 12. Quiz Mode – Fill in the Blank

### Tasks

- Input field for answer
- Validate answer

### Acceptance Criteria

- Case-insensitive matching works
- Trims whitespace
- Accepts correct variations (basic flexibility)

---

## ✅ 13. Mode Switching (Learn / Retry / Quiz)

### Tasks

- Add navigation or tabs
- Switch between modes

### Acceptance Criteria

- User can switch modes easily
- State resets appropriately
- No conflicts between modes

---

## ✅ 14. UI Polish & Animations

### Tasks

- Improve styling
- Add transitions
- Better button states

### Acceptance Criteria

- Smooth UX
- Responsive design (mobile works)
- Visual feedback on actions

---

## ✅ 15. Edge Cases & Stability

### Tasks

- Handle:
  - No cards
  - All cards correct
  - Empty retry list

### Acceptance Criteria

- App never crashes
- Clear messages shown to user
- Navigation remains stable

