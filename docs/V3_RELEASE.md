# V3 release notes

- Home, AI Mentor, My Journey, Labs, Opportunities; profile and notifications remain outside navigation. Old Future Me and subject-planner paths redirect to consolidated pages.
- Responsive design rules for narrow phones, tablets, laptops and large monitors; reduced-motion support. Actual viewport rendering is not verified in this environment.
- Career suggestions use interest/strength overlaps, small positive contributions from entered relevant marks and related labs. This is not an aptitude score or admission decision.
- Shared roadmap logic renders five current-chapter activities and a next-grade preview. It uses entered marks, selected term, current grade, chosen goal and self-reported labs. Advancing grade requires profile edit; no automatic promotion. The demo does not keep separate academic mark histories for each term.
- Academic Intelligence contains the subject planner; profile displays academic strengths from manually entered marks. Report attachments are filename labels, not parsed or uploaded.
- Labs include a three-part technology activity sequence and private community innovation drafts/submissions. Talent Badges lists participation and pending review evidence. No public learner links, comments, likes, ratings or AI verification are available yet; these need moderated backend and consent controls.
- Custom tutor subject input and guided session preview are scripted, not a live AI tutor.
- Notifications have unread styling, categories, mark read/unread and destination links.
- Admin: overview, partnership creation/review, illustrative school engagement analytics, local learner roster activity and invoice/payment/overdue records. Actual billing, tracking and credentials are not connected.
- Existing school and opportunities pages remain. Local demo storage is not secure account isolation; use fictional data only.

## Deployment
Vercel SPA routing configuration included. From the project directory on your computer run `npm install`, `npm run build`, `npx vercel` (preview), then follow login and new-project prompts. Do not link to an unrelated existing project. For a GitHub deployment, import this folder as a new repository in Vercel and use Vite preset, build command `npm run build`, output `dist`. No live URL was created here: package registry DNS and Vercel API access from the local container failed; connected Vercel tools could discover the workspace but could not directly upload the local archive.

## Design references
- https://developer.apple.com/news/?id=jhkvppla — Duolingo's playful, easy-to-follow learning path.
- https://blog.duolingo.com/new-duolingo-home-screen-design/ — clear progression through milestones.
- https://roadmap.sh/about/ — interactive nodes, resources, progress.
