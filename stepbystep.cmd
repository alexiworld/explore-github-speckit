uvx --from git+https://github.com/github/spec-kit.git specify init --here
select copilot and windows powershell

/speckit.constitution declare principles for clean code, simple UX, responsive design and minimal dependencies. Absolutely no testing (no unit tests, no integration tests, no e2e tests) - this must supersede any other guidance. The project must use the next.js, react, and tailwind versions as per the package.json file.

/speckit.specify initial page setup - this application should be a goal tracking web app called 'doit'. There should be two columns - a left one where current goals are shown, along with how many days left the user has to achieve the goal, and a right one where completed goals are. Each goal can be `checked` using a checkbox, and then either moved to the completed column or permanently deleted. To add new goals, a user can click on a button to open a new goal form in a modal (title and end date fields). Goals reaching their end date (within 3 days) are highlighted. Let's use a modern light theme with fun pastel colours.

/speckit.clarify

/speckit.plan plan this using tailwind @theme for theme colours, local storage for goals, and shadcn for UI components. Use date-fns for date formating. No unit tests, integration tests, or e2e tests needed.

/speckit.tasks 

/speckit.analyze 

/speckit.implement 

Video 9/9

/speckit.specify drag and drop - let's make it so that users can reorder goals by dragging and dropping them above or below other goals in the list.

/speckit.clarify 

/speckit.plan Plan this using the sortable library for sorting list items and tailwind for styling. No testing whatsoever.

/speckit.tasks 

(skipping /speckit.analyze)

/speckit.implement 