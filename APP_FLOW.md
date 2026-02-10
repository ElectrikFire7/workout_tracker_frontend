# Workout Tracker - App Flow

## User Journey

### 1. Authentication

```
┌─────────────────────┐
│  Login/Register     │
│  Page               │
│                     │
│  [Login Tab]        │
│  [Register Tab]     │
│                     │
│  Username: ____     │
│  Password: ____     │
│                     │
│  [Login Button]     │
└─────────────────────┘
         │
         │ (on success)
         ▼
```

### 2. User Home Page

```
┌─────────────────────────────┐
│ Welcome, [Username]  [Logout]│
├─────────────────────────────┤
│ Your Workouts               │
│ X sessions recorded         │
├─────────────────────────────┤
│ ┌─────────────────────────┐ │
│ │ Mon, Jan 15, 2026       │ │
│ │ Duration: 1h 30m        │ │
│ │ 5 exercises             │ │
│ │ Bench Press, Squats...  │ │
│ └─────────────────────────┘ │
│                             │
│ ┌─────────────────────────┐ │
│ │ Sun, Jan 14, 2026       │ │
│ │ Duration: 45m           │ │
│ │ 3 exercises             │ │
│ └─────────────────────────┘ │
│                             │
│              [+] ←─────────────── Floating button
└─────────────────────────────┘      to create session
         │
         │ (tap session)
         ▼
```

### 3. Session Details Page

```
┌─────────────────────────────┐
│ ← Workout Session   [Logout]│
├─────────────────────────────┤
│ ┌─────────────────────────┐ │
│ │ Monday, January 15, 2026│ │
│ │ Duration: 90 minutes    │ │
│ │ 5 exercises      [✏][🗑]│ │
│ └─────────────────────────┘ │
│                             │
│ Exercises                   │
├─────────────────────────────┤
│ ┌─────────────────────────┐ │
│ │ Bench Press             │ │
│ │ Chest                   │ │
│ │ 4 sets | 320 kg volume  │ │
│ └─────────────────────────┘ │
│                             │
│ ┌─────────────────────────┐ │
│ │ Squats                  │ │
│ │ Legs                    │ │
│ │ 3 sets | 450 kg volume  │ │
│ └─────────────────────────┘ │
│                             │
│              [+] ←─────────────── Add exercise
└─────────────────────────────┘
         │
         │ (tap exercise)
         ▼
```

### 4. Exercise Details Page

```
┌─────────────────────────────┐
│ ← Exercise Details  [Logout]│
├─────────────────────────────┤
│ ┌─────────────────────────┐ │
│ │ Bench Press             │ │
│ │ Chest            [✏][🗑]│ │
│ │                         │ │
│ │ Total Sets: 4           │ │
│ │ Total Volume: 320 kg    │ │
│ └─────────────────────────┘ │
│                             │
│ Sets                        │
├─────────────────────────────┤
│ ┌─────────────────────────┐ │
│ │ 1  Reps: 10  Weight: 80 │ │
│ │    Volume: 800 kg [✏][🗑]│ │
│ └─────────────────────────┘ │
│                             │
│ ┌─────────────────────────┐ │
│ │ 2  Reps: 8   Weight: 80 │ │
│ │    Volume: 640 kg [✏][🗑]│ │
│ └─────────────────────────┘ │
│                             │
│ ┌─────────────────────────┐ │
│ │ 3  Reps: 8   Weight: 80 │ │
│ │    Volume: 640 kg [✏][🗑]│ │
│ └─────────────────────────┘ │
│                             │
│              [+] ←─────────────── Add set
└─────────────────────────────┘
```

## Modal Interactions

### Create Session Modal

```
┌─────────────────────────────┐
│ New Workout Session      [×]│
├─────────────────────────────┤
│ Date                        │
│ [2026-01-15]                │
│                             │
│ Duration (minutes)          │
│ [60]                        │
│                             │
│ [Cancel]  [Create]          │
└─────────────────────────────┘
```

### Create Exercise Modal

```
┌─────────────────────────────┐
│ New Exercise             [×]│
├─────────────────────────────┤
│ Exercise Name               │
│ [Bench Press]               │
│                             │
│ Target Group                │
│ [Chest ▼]                   │
│                             │
│ [Cancel]  [Create]          │
└─────────────────────────────┘
```

### Add Set Modal

```
┌─────────────────────────────┐
│ Add Set                  [×]│
├─────────────────────────────┤
│ Reps                        │
│ [10]                        │
│                             │
│ Weight (kg)                 │
│ [80]                        │
│                             │
│ Volume: 800 kg              │
│                             │
│ [Cancel]  [Add Set]         │
└─────────────────────────────┘
```

## Edit Mode

### Inline Editing (Sets)

```
Before Edit:
┌─────────────────────────┐
│ 1  Reps: 10  Weight: 80 │
│    Volume: 800 kg [✏][🗑]│
└─────────────────────────┘

After Clicking Edit:
┌─────────────────────────┐
│ 1  Reps: [10▼]          │
│    Weight: [80▼]  [✓][×]│
└─────────────────────────┘
```

### Form Editing (Session/Exercise)

```
View Mode:
┌─────────────────────────┐
│ Monday, January 15, 2026│
│ Duration: 90 minutes    │
│ 5 exercises      [✏][🗑]│
└─────────────────────────┘

Edit Mode:
┌─────────────────────────┐
│ Date: [2026-01-15]      │
│ Duration: [90]          │
│ [Save]  [Cancel]        │
└─────────────────────────┘
```

## Navigation Flow

```
Login/Register
    │
    ├─→ User Home
    │      │
    │      ├─→ Session Details
    │      │      │
    │      │      └─→ Exercise Details
    │      │             │
    │      │             └─→ (back to Session)
    │      │
    │      └─→ (back to Home)
    │
    └─→ Logout → Login/Register
```

## State Management

### Redux Store Structure

```
store
├── auth
│   ├── token: string | null
│   ├── user: User | null
│   └── isAuthenticated: boolean
│
├── session
│   ├── sessions: Session[]
│   ├── currentSession: Session | null
│   ├── loading: boolean
│   └── error: string | null
│
└── exercise
    ├── currentExercise: Exercise | null
    ├── loading: boolean
    └── error: string | null
```

### Data Flow

```
Component → Action → API Call → Response → Redux Store → Component Update
```

## Mobile Optimizations

1. **Touch-friendly targets**: All buttons and cards are at least 44x44px
2. **Bottom modals**: Modals slide up from bottom for easy thumb access
3. **Floating action buttons**: Primary actions in bottom-right corner
4. **Large text inputs**: 16px font size to prevent zoom on iOS
5. **Swipe-friendly**: Cards have active states for touch feedback
6. **No hover states**: All interactions work with tap
7. **Sticky header**: Navigation always accessible
8. **Optimized forms**: Appropriate keyboard types for each input
