# FlowDesk

FlowDesk is a responsive project and task dashboard built with React and TypeScript. A team lead can assign people to projects, set deadlines, and see which tasks still need attention.

![FlowDesk Projects on desktop with status filters, team sizes, and deadlines](docs/screenshots/projects-desktop.jpg)

<details>
<summary>View the mobile task editor</summary>

<img src="docs/screenshots/task-mobile.jpg" width="320" alt="Mobile form for editing a task’s status, priority, deadline, project, and assignee">

</details>

## Try a workflow

1. Open **Projects**, create a project, choose a deadline, and assign a team member.
2. Open **Tasks** and add a task to that project. The assignee list shows only people assigned to the selected project.
3. Try a task deadline one day after the project deadline. The form explains why it cannot save the task. Change it to the project deadline and submit again.
4. Mark the task as completed and open **Overview** to see the updated count. Refresh the page to check that the change persists.

## Features

- **Overview** shows project, task, and team totals, a completion rate, and a searchable task table.
- **Projects** lets you manage team assignments, filter by status, and sort by name or deadline. You must reassign a member’s tasks before removing them from a project.
- **Tasks** supports status and priority filters, sorting, and deadline checks. Changing the selected project clears the previous assignee.
- **Users** lets you manage team members and roles. The form checks for duplicate email addresses regardless of capitalization.
- **Navigation** clears the search when you switch pages. On phones, the sidebar keeps keyboard focus inside while open. Escape closes it and returns focus to the menu button.

## Run locally

Install Node.js and npm, then run the following commands.

```bash
git clone https://github.com/sameershah7/task-management-dashboard.git
cd task-management-dashboard
npm ci
npm run dev
```

Open the local URL printed by Vite. The root route redirects to `/dashboard`.

## Test and build

| Command | What it does |
| --- | --- |
| `npx vitest run` | Run the component tests once |
| `npx vitest --watch` | Rerun tests while editing |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Check TypeScript and build the app into `dist/` |
| `npm run preview` | Serve the latest production build locally |

The tests cover badge rendering, the sidebar close button and navigation links, duplicate emails, task deadlines, and removal of project members who still have assigned tasks.

## How it works

React Router connects the four dashboard pages. The dashboard layout shares projects, tasks, and users with child routes through outlet context. Recharts draws the activity chart, and Lucide supplies the icons. The component tests use Vitest, React Testing Library, and jsdom.

## Demo limitations

- The app stores edits in the current browser’s `localStorage` under `flowdesk:dashboard`. Other devices, browsers, and local ports have separate data. Clearing site data removes saved edits.
- The activity chart uses sample data. The “active right now” caption is illustrative. FlowDesk does not track live user presence.
- This frontend demo has no sign-in service or shared backend. User roles describe team members and do not enforce access permissions.

## Hosting

Publish the contents of `dist/` on a static host. Configure the host to serve `index.html` for dashboard routes so that refreshing a page such as `/dashboard/tasks` works.
