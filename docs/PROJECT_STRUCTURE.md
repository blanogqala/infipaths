# V2 folder architecture

```text
public/
  infipaths-logo.png
  images/                     # Optimized generated artwork
src/
  app/                        # App routes, portal gates, shared demo state
  components/
    branding/                 # Shared logo
    layout/                   # Header, responsive nav, workspace layout
    ui/                       # Shared UI components
  data/                       # Demo careers, labs, roadmaps and school roster
  features/
    auth/                     # Demo session type, storage, portal route mapping
    discovery/                # Discovery feature notes
    matches/                  # Career matching
    school/                   # School feature notes
  hooks/                      # Browser storage hook
  lib/                        # Formatting and level names
  pages/
    public/                   # Landing, auth, discovery, partnership
    learner/                  # Dashboard, mentor, tutor, career, Future Me,
                              # subjects, roadmap, labs, passport, academics,
                              # opportunities, profile, notifications
    school/                   # Dashboard, roster, reports, billing, CMS
    admin/                    # School partnership review and local setup
  styles/                     # CSS tokens, global, component styling
  types/                      # Shared domain models
```

Frontend-only; backend choice intentionally left open. Do not reuse the demo session mechanism for production security.
