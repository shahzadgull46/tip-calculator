## 1. How to run

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

The application runs locally at:

```txt
http://localhost:5173
```

Tech stack used:
- React
- Vite
- Tailwind CSS

---

## 2. Stack & Design Choices

I chose React for building this app because React is very fast and renders the UI efficiently. It also provides different hooks for handling specific tasks, which makes development easier and more organized.

Another reason I chose React is that I am currently learning it, so I thought building this project with React would help revise my concepts and improve my understanding through practical experience.

I used Tailwind CSS because it helps developers work faster. Instead of creating separate CSS files, we can directly style elements using utility classes. This approach is more time-efficient, reduces code, and avoids writing many custom class names.

I separated the application into two main sections/components because it improves the user experience. The input section and result section are displayed clearly side-by-side, which removes scrolling issues and makes the app look cleaner and more user-friendly.

My main focus while designing the UI was:
- clean layout
- responsive design
- easy usability
- modern look

For responsiveness, I used Tailwind CSS responsive utility prefixes to progressively improve the layout for larger screen sizes and different devices.

### Validations Added

I added inline validation messages for:
- bill amount must be greater than 0
- tip percentage cannot be negative
- number of people cannot be 0

These validations help prevent invalid calculations and improve the user experience.

The hardest part for me was responsiveness and writing the calculation logic because I am still a beginner and have not built many responsive projects before.

If I had more time, I would further polish the application by:
- improving the reset button functionality
- adding a shimmer loading UI
- adding a simple footer
- improving the overall polish and user experience

I used active states on tip buttons to provide immediate visual feedback when users click or tap a button. This makes the interface feel more responsive, interactive, and polished.

## Answer3. Responsiveness & Accessibility

I focused on making the application responsive so it works properly on both mobile and desktop devices.

For responsiveness, I used Tailwind CSS responsive utility classes such as:
- `md:`
- `lg:`

On smaller screens, the layout stacks vertically, while on larger screens both sections appear side-by-side. This improves readability and usability across different screen sizes.

I also used:
- flexible widths
- grid layout

For accessibility consideration, I added labels for input fields so users can clearly understand each input section.

I also added:
- visible focus states on inputs
- hover effects on buttons
- inline validation messages
- strong color contrast

These improvements make the application easier to use and more user-friendly.

### Validation Handling
To improve usability I added validations for:
- bill amount must be greater than 0
- number of people cannot be 0
- negative values are not allowed

Error messages appear inline below the inputs

### Answer 4. Ai usuage
Honestly i used chatgpt because:
I am at a beginner level and don't know much about industry-standard practices. I gave ChatGPT a prompt to act like a senior developer and not give me the code — instead, tell me the steps to make my app and guide me. I also took help to make my app responsive. I asked which features were missing in my app and whether the features I added needed any improvement. For example, in the result section, the tip amount and total bill values were showing as NaN. ChatGPT suggested I make them 0 and also fix them so that only two digits appear after the decimal. I implemented this by adding a helper function that checks if the value is valid and uses .toFixed(2) to limit decimals, which I placed directly in my calculation logic. It also helped me in making my app responsive. As I am using Tailwind, I don't know the commands for Tailwind, so it helped me write CSS commands in Tailwind format — for instance, I learned to use md:flex-row instead of writing raw media queries. I used ChatGPT as my teacher, not as a helper that gives me code. I wrote the code myself. Every beginner needs guidance, and I used ChatGPT as my teacher and guide.

### Honest Gap:
I added all features according to my knowledge. Going forward, I will ask my teacher or AI for guidance on polishing my app, then implement those improvements. My inline error messages are functional but basic — with another day, I would make them more readable by adding a left border or background highlight (like border-l-4 border-red-500 bg-red-50) so they stand out visually and are easier to spot at a glance.
