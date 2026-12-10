
export const ranks = [
  { name: "E", xp: 0 },
  { name: "D", xp: 1000 },
  { name: "C", xp: 3000 },
  { name: "B", xp: 6500 },
  { name: "A", xp: 12000 },
  { name: "S", xp: 20000 },
  { name: "SS", xp: 35000 },
  { name: "SSS", xp: 55000 }
];

export const exercises = [
  {
    id: 1, name: "Wall Push-Ups", body: "Chest",
    difficulty: "Beginner", xp: 30, sets: 3, reps: "10-15",
    rest: 60, equipment: "Wall",
    description: "A beginner-friendly push-up variation.",
    instructions: [
      "Stand facing a wall at arm's length.",
      "Place your palms against the wall at shoulder height.",
      "Bend your elbows and bring your chest toward the wall.",
      "Push yourself back to the starting position."
    ],
    tips: "Keep your body straight and avoid flaring your elbows."
  },
  {
    id: 2, name: "Knee Push-Ups", body: "Chest",
    difficulty: "Beginner", xp: 40, sets: 3, reps: "8-12",
    rest: 75, equipment: "None",
    description: "Build pressing strength with reduced bodyweight.",
    instructions: [
      "Start on your hands and knees.",
      "Keep your hands slightly wider than shoulder width.",
      "Lower your chest while maintaining a straight line from your knees to your head.",
      "Push back up without letting your hips sag."
    ],
    tips: "Control the lowering portion instead of dropping quickly."
  },
  {
    id: 3, name: "Standard Push-Ups", body: "Chest",
    difficulty: "Intermediate", xp: 60, sets: 3, reps: "8-15",
    rest: 90, equipment: "None",
    description: "The foundation of upper-body calisthenics.",
    instructions: [
      "Start in a high plank position.",
      "Brace your core and squeeze your glutes.",
      "Lower your chest under control.",
      "Push through your palms until your arms extend."
    ],
    tips: "Keep your wrists under your shoulders and your body aligned."
  },
  {
    id: 4, name: "Diamond Push-Ups", body: "Triceps",
    difficulty: "Advanced", xp: 90, sets: 3, reps: "6-10",
    rest: 120, equipment: "None",
    description: "A challenging close-grip pushing exercise.",
    instructions: [
      "Start in a push-up position.",
      "Bring your hands closer together beneath your chest.",
      "Lower your body while keeping your elbows controlled.",
      "Push back up while maintaining your plank."
    ],
    tips: "Use a wider hand position if your wrists or shoulders feel uncomfortable."
  },
  {
    id: 5, name: "Pike Push-Ups", body: "Shoulders",
    difficulty: "Intermediate", xp: 70, sets: 3, reps: "6-10",
    rest: 120, equipment: "None",
    description: "Develop shoulder strength for future handstand work.",
    instructions: [
      "Start in a downward-dog position.",
      "Keep your hips raised.",
      "Bend your elbows and lower your head toward the floor.",
      "Press back up under control."
    ],
    tips: "Elevating your feet can increase difficulty. Only do so when your form is solid."
  },
  {
    id: 6, name: "Pull-Ups", body: "Back",
    difficulty: "Advanced", xp: 100, sets: 3, reps: "3-8",
    rest: 150, equipment: "Pull-up bar",
    description: "A fundamental vertical pulling movement.",
    instructions: [
      "Grip a secure pull-up bar.",
      "Engage your shoulders before pulling.",
      "Pull your chest upward toward the bar.",
      "Lower yourself slowly to a comfortable hang."
    ],
    tips: "Avoid swinging. Use assisted pull-ups if you cannot complete controlled repetitions."
  },
  {
    id: 7, name: "Australian Rows", body: "Back",
    difficulty: "Beginner", xp: 50, sets: 3, reps: "8-12",
    rest: 90, equipment: "Secure low bar",
    description: "A horizontal pulling exercise.",
    instructions: [
      "Position yourself beneath a secure low bar.",
      "Grip the bar with both hands.",
      "Keep your body straight.",
      "Pull your chest toward the bar and lower slowly."
    ],
    tips: "Choose a more upright body angle to make the movement easier."
  },
  {
    id: 8, name: "Chin-Ups", body: "Biceps",
    difficulty: "Advanced", xp: 90, sets: 3, reps: "3-8",
    rest: 150, equipment: "Pull-up bar",
    description: "An underhand pulling exercise.",
    instructions: [
      "Grip the bar with palms facing you.",
      "Start from a controlled hang.",
      "Pull yourself upward.",
      "Lower slowly without swinging."
    ],
    tips: "Avoid shrugging your shoulders toward your ears."
  },
  {
    id: 9, name: "Plank", body: "Core",
    difficulty: "Beginner", xp: 30, sets: 3, reps: "20-40 sec",
    rest: 45, equipment: "None",
    description: "Develop core stability.",
    instructions: [
      "Place your forearms on the floor.",
      "Extend your legs behind you.",
      "Keep your body in a straight line.",
      "Brace your abs and breathe steadily."
    ],
    tips: "Stop before your lower back begins to sag."
  },
  {
    id: 10, name: "Hanging Knee Raises", body: "Core",
    difficulty: "Intermediate", xp: 60, sets: 3, reps: "8-12",
    rest: 90, equipment: "Pull-up bar",
    description: "Train your abdominal muscles through controlled leg movement.",
    instructions: [
      "Hang from a secure pull-up bar.",
      "Engage your core.",
      "Raise your knees toward your chest.",
      "Lower slowly without swinging."
    ],
    tips: "Control the movement instead of using momentum."
  },
  {
    id: 11, name: "Bodyweight Squats", body: "Legs",
    difficulty: "Beginner", xp: 35, sets: 3, reps: "12-15",
    rest: 60, equipment: "None",
    description: "Build basic lower-body strength.",
    instructions: [
      "Stand with feet around shoulder width apart.",
      "Brace your core.",
      "Bend your hips and knees to squat.",
      "Stand up while keeping your feet planted."
    ],
    tips: "Use a comfortable range of motion and keep your knees tracking with your toes."
  },
  {
    id: 12, name: "Reverse Lunges", body: "Legs",
    difficulty: "Beginner", xp: 40, sets: 3, reps: "10 each leg",
    rest: 75, equipment: "None",
    description: "Train your legs with a unilateral movement.",
    instructions: [
      "Stand upright.",
      "Step one foot backward.",
      "Lower both knees under control.",
      "Push through your front foot to return."
    ],
    tips: "Keep your front knee aligned with your foot."
  },
  {
    id: 13, name: "Bulgarian Split Squats", body: "Legs",
    difficulty: "Advanced", xp: 90, sets: 3, reps: "8 each leg",
    rest: 120, equipment: "Stable bench",
    description: "A challenging single-leg strength exercise.",
    instructions: [
      "Stand in front of a stable raised surface.",
      "Place your rear foot on the surface.",
      "Lower into a controlled split squat.",
      "Push through your front foot to stand."
    ],
    tips: "Start with bodyweight only and use a stable support if needed."
  },
  {
    id: 14, name: "Burpees", body: "Full Body",
    difficulty: "Intermediate", xp: 65, sets: 3, reps: "8-10",
    rest: 120, equipment: "None",
    description: "A full-body conditioning exercise.",
    instructions: [
      "Stand upright.",
      "Squat and place your hands on the floor.",
      "Step or jump back into a plank.",
      "Return your feet forward and stand."
    ],
    tips: "Use the step-back variation to reduce impact."
  },
  {
    id: 15, name: "Handstand Hold", body: "Shoulders",
    difficulty: "Expert", xp: 150, sets: 3, reps: "10-20 sec",
    rest: 150, equipment: "Clear wall space",
    description: "Develop overhead strength and balance.",
    instructions: [
      "Begin with wall-supported progressions.",
      "Place your hands on the floor.",
      "Carefully establish a supported inverted position.",
      "Maintain controlled alignment and exit safely."
    ],
    tips: "Learn wall-supported holds first. Never attempt unsupported inversions without a safe setup."
  },
  {
    id: 16, name: "L-Sit Tuck Hold", body: "Core",
    difficulty: "Advanced", xp: 100, sets: 3, reps: "5-15 sec",
    rest: 120, equipment: "Stable parallel bars",
    description: "A progression toward the full L-sit.",
    instructions: [
      "Support yourself on stable parallel bars.",
      "Press down through your hands.",
      "Lift your knees toward your chest.",
      "Hold the tucked position with control."
    ],
    tips: "Prioritize shoulder support and short, clean holds."
  }
];

export const quests = [
  {
    id: 1, title: "The First Awakening", category: "Daily",
    difficulty: "Beginner", xp: 100,
    description: "Complete your first training challenge.",
    exercises: [1, 9, 11]
  },
  {
    id: 2, title: "Hunter's Foundation", category: "Daily",
    difficulty: "Beginner", xp: 150,
    description: "Build a foundation of strength.",
    exercises: [2, 7, 12]
  },
  {
    id: 3, title: "Upper Body Awakening", category: "Strength",
    difficulty: "Intermediate", xp: 200,
    description: "Train your pushing and pulling strength.",
    exercises: [3, 7, 5]
  },
  {
    id: 4, title: "Core of Steel", category: "Strength",
    difficulty: "Intermediate", xp: 175,
    description: "Develop a stronger and more stable core.",
    exercises: [9, 10, 16]
  },
  {
    id: 5, title: "Shadow Warrior", category: "Challenge",
    difficulty: "Advanced", xp: 300,
    description: "Complete a demanding full-body challenge.",
    exercises: [3, 6, 13, 14]
  },
  {
    id: 6, title: "The S-Rank Trial", category: "Boss",
    difficulty: "Expert", xp: 500,
    description: "Test your advanced calisthenics abilities.",
    exercises: [4, 6, 15, 16]
  },
  {
    id: 7, title: "Leg Day Awakening", category: "Strength",
    difficulty: "Beginner", xp: 125,
    description: "Build your lower-body foundation.",
    exercises: [11, 12]
  },
  {
    id: 8, title: "The Pulling Path", category: "Skill",
    difficulty: "Advanced", xp: 250,
    description: "Improve your vertical and horizontal pulling.",
    exercises: [7, 6, 8]
  }
];

export const skills = [
  {
    id: 1, name: "Push-Up Mastery", body: "Chest",
    difficulty: "Beginner", duration: "4-8 weeks",
    stages: ["Wall push-ups", "Knee push-ups", "Standard push-ups", "Diamond push-ups", "Archer push-ups"],
    description: "Progress from basic pressing strength toward advanced unilateral push-up variations."
  },
  {
    id: 2, name: "Muscle-Up Path", body: "Back",
    difficulty: "Expert", duration: "3-12+ months",
    stages: ["Dead hangs", "Australian rows", "Assisted pull-ups", "Strict pull-ups", "Explosive pull-ups", "Muscle-up"],
    description: "Build pulling strength, transition control, and the power required for a muscle-up."
  },
  {
    id: 3, name: "Handstand Journey", body: "Shoulders",
    difficulty: "Advanced", duration: "2-12+ months",
    stages: ["Pike holds", "Wall walks", "Wall handstand", "Shoulder taps", "Freestanding handstand"],
    description: "Develop shoulder strength, wrist tolerance, and balance."
  },
  {
    id: 4, name: "Planche Development", body: "Shoulders",
    difficulty: "Expert", duration: "6-24+ months",
    stages: ["Planche leans", "Frog stand", "Tuck planche", "Advanced tuck", "Straddle planche", "Full planche"],
    description: "An advanced straight-arm strength progression."
  },
  {
    id: 5, name: "L-Sit Journey", body: "Core",
    difficulty: "Intermediate", duration: "1-6 months",
    stages: ["Seated leg lifts", "Tuck support", "Tuck L-sit", "One-leg L-sit", "Full L-sit"],
    description: "Develop compression strength and support control."
  },
  {
    id: 6, name: "Front Lever Path", body: "Back",
    difficulty: "Expert", duration: "6-24+ months",
    stages: ["Active hangs", "Tuck lever", "Advanced tuck", "One-leg lever", "Straddle lever", "Full front lever"],
    description: "Build straight-body pulling strength and control."
  },
  {
    id: 7, name: "Pistol Squat Path", body: "Legs",
    difficulty: "Advanced", duration: "2-8 months",
    stages: ["Supported squats", "Split squats", "Assisted pistols", "Box pistols", "Full pistol squat"],
    description: "Develop single-leg balance, mobility, and strength."
  },
  {
    id: 8, name: "Human Flag Path", body: "Core",
    difficulty: "Expert", duration: "6-24+ months",
    stages: ["Side planks", "Vertical flag holds", "Tucked flag", "Straddle flag", "Full human flag"],
    description: "Build lateral core and shoulder strength for the human flag."
  }
];

export const achievements = [
  { id: 1, name: "First Blood", description: "Complete your first quest.", icon: "⚔️", xp: 100 },
  { id: 2, name: "Awakening", description: "Reach level 5.", icon: "🌑", xp: 200 },
  { id: 3, name: "Grinder", description: "Complete 10 quests.", icon: "🔥", xp: 250 },
  { id: 4, name: "Elite Hunter", description: "Reach rank C.", icon: "👑", xp: 400 },
  { id: 5, name: "Skill Seeker", description: "Complete your first skill timeline.", icon: "🏆", xp: 300 },
  { id: 6, name: "Unbreakable", description: "Complete 25 workouts.", icon: "🛡️", xp: 500 },
  { id: 7, name: "S-Rank Potential", description: "Reach rank S.", icon: "💀", xp: 1000 },
  { id: 8, name: "The Beginning", description: "Earn 500 XP.", icon: "✨", xp: 150 }
];

export const titles = [
  "Novice Hunter",
  "Shadow Apprentice",
  "Rising Warrior",
  "Elite Hunter",
  "Shadow Monarch",
  "The Unbreakable"
];

export const getRank = (xp) => {
  return [...ranks].reverse().find(rank => xp >= rank.xp) || ranks[0];
};

export const getLevel = (xp) => Math.floor(xp / 500) + 1;

export const getLevelProgress = (xp) => (xp % 500) / 500 * 100;
