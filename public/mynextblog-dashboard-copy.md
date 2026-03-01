# MyNextBlog — Complete Dashboard Copy Document
## All Pages · All Sections · All Components · All Microcopy

**Document scope:** Every piece of copy inside the MyNextBlog app — from page headings and button labels to empty states, error messages, tooltips, confirmation dialogs, and toast notifications. Written for the Private LTD / post-AppSumo SaaS phase. Subscription model: Free (10 credits), Basic ($19/mo, 200 credits), Pro ($49/mo, 600 credits), Agency ($199/mo, 5,000 credits). Payment via Dodo Payments. Six native languages: English, Spanish, French, German, Portuguese (Brazil), Hindi.

---

## NAVIGATION — SIDEBAR

### Logo Area
```
MyNextBlog
```
- "Blogger" in brand red. No tagline in nav.

### Workspace Switcher (dropdown trigger)
```
[Workspace Name]    ⌄
```
- Shows current workspace name truncated to 22 characters
- Chevron (⌄) indicates it is a dropdown
- Tooltip on hover: "Switch workspace"

### Workspace Dropdown (open state)

**Header:**
```
Your Workspaces
```

**Each workspace row:**
```
[Avatar initial]  [Workspace Name]
                  [N] posts · [LANG]
```

**Active workspace tag:**
```
Active
```

**Bottom action:**
```
+ New Workspace
```

**Tooltip (New Workspace, when at seat limit):**
```
You've reached the workspace limit for your plan.
Upgrade to Agency to add up to 10 workspaces.
```

---

### Navigation Groups and Items

**Group: Main**
```
⊞  Dashboard
✦  Generate Post     [New]
📄 All Posts         [24]
```

**Group: Content**
```
📝 Drafts            [3]
✓  Published         [21]
📊 SEO Reports
📅 Content Calendar
```

**Group: Account**
```
🏢 Workspaces
💳 Credits & Billing
🔌 Integrations
⚙  Settings
```

**Tooltip on "Generate Post":**
```
Start a new post — Gemini researches,
Claude writes, Flux illustrates.
```

**Tooltip on "SEO Reports":**
```
View SEO scores, readability grades,
and improvement suggestions for all posts.
```

**Tooltip on "Content Calendar":**
```
Schedule and manage your publishing
queue across all connected platforms.
```

---

### Sidebar Credit Widget

**Label:**
```
Credits Remaining
```

**Count display:**
```
187
of 300 lifetime
```

*(Agency plan shows:)*
```
2,340
of 5,000 this month · resets Feb 1
```

**Progress bar states:**

| Level | Threshold | Copy below bar |
|---|---|---|
| Healthy | >50% | `~14 posts remaining at current pace` |
| Warning | 20–50% | `Running low — consider topping up` |
| Critical | <20% | `Almost out — top up to keep publishing` |

**Top-up button:**
```
+ Buy Top-Up Pack
```

**Tooltip on top-up button:**
```
Add credits any time — same cost per post
in all 6 languages.
```

---

### Sidebar User Row

**User name:** First name only
**Plan badge:**
```
Pro · Lifetime         (LTD user)
Pro · Monthly          (subscription user)
Free                   (free tier)
```

**Three-dot menu (⋯) items:**
```
Account Settings
Billing & Credits
Refer a Friend
Sign Out
```

---

## PAGE 1 — DASHBOARD (Home)

### Topbar

**Page title:**
```
Dashboard
```

**Secondary action button:**
```
🔍 Research keyword
```

**Primary action button:**
```
✦ Generate Post
```

---

### Stats Row — Four Cards

#### Card 1: Credits Remaining
```
Label:   CREDITS REMAINING
Value:   187
Sub:     ~14 posts with 1 image each
```

**Bar:** Teal gradient, 62% fill
**Tooltip on sub-copy:**
```
Based on 13 credits per post (1 post + 1 image).
Your actual cost depends on image count.
```

#### Card 2: Posts Generated
```
Label:   POSTS GENERATED
Value:   24
Sub:     +6 this month
```

**Tooltip:**
```
Total posts generated across all workspaces
since your account was created.
```

#### Card 3: Credits Used
```
Label:   CREDITS USED
Value:   113
Sub:     of 300 lifetime
```

**Bar:** Warning gold gradient, 38% fill

**Tooltip:**
```
Credits are deducted when a generation
completes successfully. Failed generations
are automatically refunded.
```

#### Card 4: Languages Used
```
Label:   LANGUAGES USED
Value:   3
Sub:     EN · ES · PT-BR active
```

**Tooltip:**
```
Languages you have generated posts in.
All 6 languages cost the same credits.
```

---

### Active Generation Row (when a post is generating)

**Container label:**
```
Generating now
```

**Content:**
```
[Spinner]  [Post title / keyword]    Writing… Claude
```

**Progress bar:** Animated red pulse, no percentage shown

**Step labels (rotate as pipeline progresses):**
```
Researching… Gemini
Writing… Claude
Illustrating… Flux
Finishing up…
```

**Cancel link (right side):**
```
Cancel generation
```

**Cancel confirmation dialog:**
```
Title:    Cancel this generation?
Body:     Your credits will be refunded within 30 seconds.
          The partial draft will not be saved.
Buttons:  [Keep generating]   [Yes, cancel]
```

---

### Recent Posts Panel

**Panel title:**
```
Recent Posts
```

**Panel meta (right of title):**
```
24 total · 3 workspaces
```

**"View all" button:**
```
View all
```

---

#### Filter Bar

**Filter tabs:**
```
All    Published    Drafts    English    Spanish
```

**Search input placeholder:**
```
Search posts…
```

---

#### Post Row — Published State

**Status badge:**
```
Published
```

**Post meta row:**
```
Feb 12 · 1,340 words · EN · SEO 91 · 3 images
```

**Hover actions:**
```
Regen section     Open →
```

**Tooltip on "Regen section":**
```
Regenerate any section of this post
for 2 credits without touching the rest.
```

---

#### Post Row — Draft State

**Status badge:**
```
Draft
```

**Action buttons (on hover):**
```
Fix SEO     Open →
```

**Tooltip on "Fix SEO" (score < 75):**
```
SEO score is 74. MyNextBlog will improve
your meta, heading structure, and keyword
placement. Costs 4 credits.
```

---

#### Post Row — Generating State

**Status badge:**
```
Generating
```

**No hover actions shown while generating.**

---

#### Empty State — No Posts Yet

```
Icon:    ✦ (large, faint)

Heading: Your first post is one click away.

Body:    Enter a keyword, pick your language, and
         MyNextBlog's pipeline does the rest.
         Gemini researches. Claude writes. Flux illustrates.

Button:  ✦ Generate your first post
```

---

#### Empty State — No Posts Match Filter

```
Icon:    🔍

Heading: No posts match your search.

Body:    Try a different keyword or clear your filters.

Link:    Clear filters
```

---

### Quick Generate Panel (Right Column)

**Panel heading:**
```
Generate a Post
```

**Panel description:**
```
Enter a keyword and click generate. Gemini researches,
Claude writes, Flux illustrates.
```

**Keyword field label:**
```
KEYWORD
```

**Keyword field placeholder:**
```
e.g. best seo tools for bloggers
```

**Keyword field helper text (appears after 3 characters):**
```
We'll research this topic in real time before writing.
```

**Language selector label:**
```
LANGUAGE
```

**Language options:**
```
🇬🇧 English
🇪🇸 Spanish
🇫🇷 French
🇩🇪 German
🇧🇷 Portuguese (Brazil)
🇮🇳 Hindi
```

**Workspace selector label:**
```
WORKSPACE
```

**Images label:**
```
IMAGES
```

**Image toggle options:**
```
0     1 img     2 imgs     3 imgs
```

**Credit preview:**
```
This generation will use
[N] credits
[N] remaining after
```

**Tooltip on credit preview:**
```
Full post + 0 images = 10 credits
Full post + 1 image  = 13 credits
Full post + 2 images = 16 credits
Full post + 3 images = 19 credits
Same cost in all 6 languages.
```

**Generate button:**
```
✦ Generate Post
```

**Disabled state (no keyword entered):**
```
✦ Enter a keyword to generate
```

**Tooltip on disabled button:**
```
Type a keyword above to unlock generation.
```

---

### Generation Confirm Modal

**Title:**
```
Confirm Generation
```

**Sub-heading:**
```
Review the details below before MyNextBlog starts the pipeline.
```

**Summary rows:**
```
Keyword           [keyword value]
Language          [flag + language name]
Images            [N image(s) / No images]
Workspace         [workspace name]
Credits used      [N] credits
Remaining after   [N] credits
```

**Warning state (low credits):**
```
⚠️ After this generation you will have [N] credits left.
   That's enough for approximately [N] more posts.
   Consider topping up before you run out.
```

**Critical warning (< 10 credits after):**
```
⚠️ This generation will leave you with only [N] credits.
   Top up now to avoid interrupting your workflow.
   [Buy top-up pack]
```

**Buttons:**
```
[Cancel]     [✦ Generate Now]
```

---

### Credit Top-Up Panel

**Panel heading:**
```
Credit Top-Up Packs
```

**Panel description:**
```
Add credits any time. Same cost per action in all 6 languages.
```

**Pack cards:**

| Pack | Credits | Posts equiv. | Price | Label |
|---|---|---|---|---|
| Starter | 30 | ~2 posts | $9 | — |
| Growth | 80 | ~6 posts | $19 | ★ Best value |
| Power | 200 | ~15 posts | $39 | — |
| Pro | 500 | ~38 posts | $79 | — |

**Growth pack featured label:**
```
★ Best value
```

**Footer note below packs:**
```
Credits never expire · Stack with your plan · Used across all workspaces
```

**Tooltip on any pack:**
```
One-time purchase. Credits are added to your account
immediately after payment and never expire.
```

---

### Workspaces Panel

**Panel heading:**
```
Workspaces
```

**"Manage" button:**
```
Manage
```

**Each workspace row:**
```
[Avatar]  [Name]
          [N posts] · [LANG tag]     [Active / — ]
```

**Add workspace button:**
```
+ New Workspace
```

**At plan workspace limit:**
```
+ New Workspace (limit reached)
```

**Tooltip on limit:**
```
Your Pro plan includes 3 workspaces.
Upgrade to Agency for up to 10 workspaces.
```

---

## PAGE 2 — GENERATE POST

### Page Title (Topbar)
```
Generate a Post
```

### Step Indicator
```
1 Keyword & Settings   →   2 Confirm   →   3 Generating   →   4 Editor
```

---

### Step 1 — Keyword & Settings

**Section heading:**
```
What do you want to write about?
```

**Keyword input label:**
```
KEYWORD OR TOPIC
```

**Keyword input placeholder:**
```
e.g. best project management tools for remote teams
```

**Helper text:**
```
Be specific. "Best SEO tools for bloggers in 2025" generates a
stronger, more targeted post than "SEO tools".
```

**Keyword character counter:**
```
[N] / 120 characters
```

**Target audience label:**
```
TARGET AUDIENCE (optional)
```

**Target audience placeholder:**
```
e.g. small business owners, freelance writers, senior marketers
```

**Tone label:**
```
WRITING TONE
```

**Tone options:**
```
Professional & Authoritative    (default)
Casual & Conversational
Technical & In-Depth
Beginner-Friendly
```

**Word count label:**
```
TARGET LENGTH
```

**Word count options:**

| Option | Range | Credits note |
|---|---|---|
| Quick Read | 800–1,200 words | — |
| Standard | 1,500–2,000 words | (default) |
| Comprehensive | 2,200–2,500 words | — |

**Free tier restriction on length:**
```
🔒 Quick Read and Comprehensive require Basic or above.
   [See plans]
```

**Language selector label:**
```
OUTPUT LANGUAGE
```

**Language helper text:**
```
Gemini researches in your selected language. Claude writes in your
selected language. The output is native — not translated.
```

**Images label:**
```
AI IMAGES
```

**Image count options:**
```
0 — No images     1 image     2 images     3 images
```

**Image style label (appears when image count > 0):**
```
IMAGE STYLE
```

**Image style options:**
```
Photorealistic     Illustration     Abstract     Minimalist
```

**Workspace selector label:**
```
SAVE TO WORKSPACE
```

**Focus keyword label (SEO, optional):**
```
FOCUS KEYWORD FOR SEO (optional)
```

**Focus keyword placeholder:**
```
e.g. project management software
```

**Focus keyword helper text:**
```
MyNextBlog will optimise keyword density, heading placement,
and meta tags around this keyword.
```

---

### Credit Summary Bar (bottom of Step 1)

```
This post will use:
Research (Gemini)       3 credits
Writing (Claude)        5 credits
SEO Audit               1 credit
Image × N               [N×3] credits
─────────────────────────────────
Total                   [N] credits

You have [N] credits remaining.
After this post: [N] remaining (~[N] more posts).
```

**[← Cancel]     [Review & Generate →]**

---

### Step 2 — Confirm

**Heading:**
```
Review before generating
```

**Sub-heading:**
```
MyNextBlog will start the research, writing, and image pipeline.
Credits are only deducted on successful completion.
```

**Summary card:**
```
Topic           [keyword]
Tone            [tone]
Length          [length range]
Language        [flag + name]
Images          [N image(s) / None]
Style           [style / N/A]
Workspace       [workspace name]
Focus keyword   [keyword / None]
Total cost      [N] credits
Balance after   [N] credits
```

**Confirmation checkbox:**
```
☐ I understand that credits will be deducted when generation completes.
```

**Buttons:**
```
[← Back]     [✦ Start Generation]
```

---

### Step 3 — Generating (Live Progress)

**Page heading:**
```
Generating your post…
```

**Sub-heading:**
```
Sit back — this takes about 2–3 minutes.
We will notify you when it is ready.
```

**Pipeline steps (animate through):**

| Step | Label | Sub-label |
|---|---|---|
| 1 | Gemini is researching | Searching for the most relevant, authoritative sources… |
| 2 | Sources validated | Found [N] authoritative sources. Building your research brief… |
| 3 | Claude is writing | Drafting your post with research context… |
| 4 | Writing complete | [N] words written. Running SEO audit… |
| 5 | SEO audit complete | Score: [N]/100. Generating your images… |
| 6 | Flux is illustrating | Generating [N] contextual image(s)… |
| 7 | Almost done | Finalising and packaging your post… |

**Completed step appearance:**
```
✓ [Step label]   [Completed in N seconds]
```

**Active step appearance:**
```
[Spinner] [Step label]   [Sub-label]
```

**Progress bar:**
```
████████████░░░░  Step 3 of 7
```

**Cancel link (visible until Step 5):**
```
Cancel generation
```

**Toast on cancel:**
```
Generation cancelled. [N] credits refunded.
```

**Error state (pipeline failure):**
```
Icon:    ⚠️

Heading: Something went wrong.

Body:    [N] credits have been refunded to your account.
         The error has been logged. Please try again — if
         the issue persists, contact support.

Buttons: [Try again]    [Contact support]
```

---

### Step 4 — Generation Complete

**Success banner:**
```
✦ Your post is ready.
```

**Stats row:**
```
[N] words   ·   [N] min read   ·   SEO [N]/100   ·   [N] image(s)
```

**Buttons:**
```
[Open in Editor →]     [Generate another post]
```

---

## PAGE 3 — POST EDITOR

### Editor Topbar

**Left section:**
```
[← All Posts]    [Post title — editable inline]
```

**Status badge (left of title):**
```
Draft        (yellow)
Published    (teal)
Scheduled    (blue)
```

**Right section:**
```
💾 Saved 3 seconds ago     [SEO ▾]     [Publish ▾]
```

**Saving states:**
```
💾 Saving…
💾 Saved just now
💾 Saved [N] seconds ago
⚠️ Save failed — retrying…
```

---

### Editor Toolbar (block-level)

**Text formatting:**
```
B   I   U   S   [Link]   [Code]
```

**Block type selector:**
```
Paragraph ▾
H1 / H2 / H3 / H4
Bullet list
Numbered list
Quote
Code block
Divider
Image
Table
Call to action
```

**AI actions (per block):**
```
✦ Rewrite this section        (2 credits)
✦ Make shorter
✦ Make longer
✦ Change tone
✦ Improve readability
✦ Translate to [language]     (2 credits)
✦ Suggest alternatives
```

**Tooltip on rewrite:**
```
Regenerate just this section without changing
the rest of the post. Costs 2 credits.
```

**Tooltip on translate:**
```
Translate this section to another language
while keeping the rest unchanged.
```

---

### Right Sidebar — Tabs

```
Content    SEO    Publish    Settings
```

---

#### Tab: Content

**Section: Post Details**
```
TITLE
[Editable text input — post title]
[N] / 70 characters

EXCERPT / META DESCRIPTION
[Editable textarea]
[N] / 160 characters
```

**Character count states:**
```
Under minimum:  [N] / 160 — too short, add [N] more characters
Optimal:        [N] / 160 ✓ Good length
Over maximum:   [N] / 160 — too long, trim by [N] characters
```

**Section: Word Count**
```
[N] words   ·   [N] min read
```

**Section: Sections in this post**
```
Introduction
[H2 title]
[H2 title]
[H2 title]
Conclusion
```
*(Clickable — scrolls to section)*

**Section: AI Actions**
```
✦ Improve introduction    (2 credits)
✦ Strengthen conclusion   (2 credits)
✦ Add a missing section   (3 credits)
✦ Suggest related topics
```

---

#### Tab: SEO

**Overall score:**
```
SEO Score    [N] / 100
[████████████████░░░░]
```

**Score ranges:**
```
0–49:   Needs work — multiple issues to fix
50–74:  Developing — a few key improvements needed
75–89:  Good — minor optimisations available
90–100: Excellent — well-optimised
```

**Checklist items (each with status icon):**

*Meta*
```
✓ / ⚠️ / ✗    Meta title length ([N] chars)
✓ / ⚠️ / ✗    Meta description length ([N] chars)
✓ / ⚠️ / ✗    Focus keyword in title
✓ / ⚠️ / ✗    Focus keyword in meta description
```

*Content*
```
✓ / ⚠️ / ✗    Keyword density ([N]% — target 1–2%)
✓ / ⚠️ / ✗    Focus keyword in first paragraph
✓ / ⚠️ / ✗    Focus keyword in at least one H2
✓ / ⚠️ / ✗    LSI keywords present
```

*Structure*
```
✓ / ⚠️ / ✗    Single H1 heading
✓ / ⚠️ / ✗    H2 count ([N] — good range: 5–8)
✓ / ⚠️ / ✗    Paragraph length (optimal)
✓ / ⚠️ / ✗    Lists present
✓ / ⚠️ / ✗    Internal links ([N])
```

*Images*
```
✓ / ⚠️ / ✗    All images have alt text
✓ / ⚠️ / ✗    File sizes under 200KB
✓ / ⚠️ / ✗    Descriptive filenames
```

*Readability*
```
✓ / ⚠️ / ✗    Flesch-Kincaid Grade [N] (target: ≤12)
✓ / ⚠️ / ✗    Passive voice [N]% (target: <10%)
✓ / ⚠️ / ✗    Average sentence length [N] words (target: <20)
✓ / ⚠️ / ✗    Transition words [N]% (target: >20%)
```

**Auto-fix button:**
```
✦ Fix all issues automatically
Costs 4 credits — fixes meta, keyword
placement, and readability in one click.
```

**Individual fix links (on each ⚠️ item):**
```
Fix this (1 credit)
```

**Internal link suggestions:**
```
SUGGESTED INTERNAL LINKS

1. "[Post title]"
   Relevance: 94%
   Suggested anchor: "project management"
   [Insert link]

2. "[Post title]"
   Relevance: 88%
   Suggested anchor: "remote teams"
   [Insert link]

[Auto-insert all (1 credit)]
```

**LSI Keyword suggestions:**
```
LSI KEYWORDS TO ADD

• [keyword]
• [keyword]
• [keyword]

[Add to content (1 credit)]
```

---

#### Tab: Publish

**Section: Select Platform**
```
PUBLISH DESTINATION
```

**Connected platform (selectable):**
```
✅ WordPress — myblog.com
   Last published: 2 days ago
   ● Select
   [⚙ Configure]
```

**Not connected platform:**
```
○ Webflow
  [Connect Webflow]

○ Medium
  [Connect Medium]

○ Ghost
  [Connect Ghost]

○ Substack
  [Connect Substack]

○ Hashnode
  [Connect Hashnode]

○ Dev.to
  [Connect Dev.to]

○ Notion
  [Export to Notion]

○ Custom Webhook
  [Setup webhook]
```

**Section: Publish Settings (WordPress)**
```
CATEGORY
[Technology ▾]

TAGS
[AI, Blogging, Content Marketing ×]   [+ Add tag]

FEATURED IMAGE
[Current AI-generated image or upload]
[Change image]

PUBLISH STATUS
● Publish immediately
○ Save as draft
○ Schedule for later

SCHEDULE (when "Schedule for later" selected)
[Date picker]   [Time picker]   [Timezone ▾]

SLUG (auto-generated, editable)
myblog.com/[editable-slug]
```

**Publish button:**
```
🚀 Publish to WordPress
```

**Publish confirmation dialog:**
```
Title:    Publish to WordPress?
Body:     This will post to myblog.com as [status].
          The post will be live immediately after publishing.
Buttons:  [Cancel]   [Publish now]
```

**Publishing progress:**
```
[Spinner]  Publishing to myblog.com…
```

**Published success toast:**
```
✓  Published to WordPress — myblog.com/[slug]
   [View post ↗]
```

**Social media post generation (after publish):**
```
GENERATE SOCIAL POSTS

Your post is live. Generate ready-to-post
social content from it.

[✦ Twitter / X thread (2 credits)]
[✦ LinkedIn post (2 credits)]
[✦ Instagram caption (2 credits)]
[✦ All social formats (6 credits)]
```

---

#### Tab: Settings (Post-level)

```
POST LANGUAGE
[Current language — editable]

FOCUS KEYWORD
[Editable]

AUTHOR
[User name — editable]

CANONICAL URL (optional)
[Text input]

ALLOW INDEXING
[Toggle: ON / OFF]
Default: ON

VERSION HISTORY
Last saved: [timestamp]
[View version history]

DANGER ZONE
[Delete this post]
```

**Delete post confirmation:**
```
Title:    Delete this post?
Body:     This cannot be undone. The post will be
          permanently removed from MyNextBlog.
          Published copies on your CMS are not affected.
Buttons:  [Cancel]   [Yes, delete post]
```

---

### Version History Drawer

**Heading:**
```
Version History
```

**Sub-heading:**
```
Saved automatically every 3 seconds.
Versions older than 30 days are removed.
```

**Each version row:**
```
[Date · Time]   [N] words   [Auto-save / Manual save]
[Restore this version]
```

**Restore confirmation:**
```
Title:    Restore this version?
Body:     Your current draft will be replaced.
          This cannot be undone.
Buttons:  [Cancel]   [Restore]
```

---

## PAGE 4 — ALL POSTS

### Page Title
```
All Posts
```

### Filter & Search Bar

**Filter tabs:**
```
All    Published    Drafts    Scheduled    Generating
```

**Filters dropdown:**
```
Filter by ▾
  Language: All ▾
  Workspace: All ▾
  SEO Score: Any ▾
  Date range: Any ▾
```

**Sort dropdown:**
```
Sort: Newest first ▾
  Newest first
  Oldest first
  SEO score: High to low
  SEO score: Low to high
  Word count: High to low
```

**Search input placeholder:**
```
Search by title, keyword, or tag…
```

**Bulk action bar (appears when posts selected):**
```
[N] selected    [Delete]    [Export]    [Change workspace]    [×  Clear]
```

---

### Post Table — Column Headers
```
☐  Title    Status    Language    SEO    Words    Date    Actions
```

### Post Row
```
☐  [Post title]              Published    EN    91    1,340    Feb 12    [Open →] [⋯]
```

**Three-dot (⋯) row menu:**
```
Open in editor
Duplicate post
Move to workspace…
Export (HTML / Markdown / DOCX)
View SEO report
Delete
```

**Duplicate toast:**
```
Post duplicated. [Open duplicate →]
```

---

### Empty State — No Posts at All
```
Icon:    📄

Heading: No posts yet.

Body:    Generate your first post to see it here.
         It takes about 2–3 minutes from keyword to draft.

Button:  ✦ Generate your first post
```

---

## PAGE 5 — SEO REPORTS

### Page Title
```
SEO Reports
```

### Overview Stats Row

```
Average SEO Score    Posts with Score > 80    Posts Needing Work
[N] / 100            [N] posts                [N] posts
```

### Posts Table (SEO-focused)

**Column headers:**
```
Title    Score    Meta    Structure    Readability    Images    Actions
```

**Score badge colours:**
```
90–100:  Teal (Excellent)
75–89:   Green (Good)
50–74:   Gold (Developing)
0–49:    Red (Needs work)
```

**Actions per row:**
```
[View report]    [Fix issues (N credits)]
```

### Individual SEO Report Page

**Heading:**
```
SEO Report — [Post title]
```

**Score breakdown:** *(same as editor SEO tab but full-page, non-editable view)*

**Competitive analysis section:**
```
HOW YOUR POST COMPARES TO TOP 10 RANKING PAGES

Word count          On par ✅
Keyword density     Better ✅
Readability         Similar ✅
Internal links      Below average ⚠️
Multimedia usage    On par ✅

[View full analysis]
```

---

## PAGE 6 — CONTENT CALENDAR

### Page Title
```
Content Calendar
```

### View Toggle
```
Month    Week    List
```

### Calendar Controls
```
[← Previous]    [February 2026]    [Next →]    [Today]
```

### Each Scheduled Post (on calendar)
```
[Post title truncated]
[Platform icon]  [Time]
```

**Status colours on calendar:**
```
Blue:   Scheduled
Teal:   Published
Gold:   Draft (no publish date)
Red:    Missed / overdue
```

### Drag-and-drop to reschedule
**Drag confirmation:**
```
Rescheduled to [New date · time]?
[Cancel]   [Confirm]
```

### Empty Calendar Day (click to add)
**Popover:**
```
Schedule a post for [Date]

○ Schedule an existing draft
○ Generate a new post for this date

[Cancel]   [Continue]
```

### Publishing Queue (List View)

**Column headers:**
```
Post    Platform    Scheduled for    Status    Actions
```

**Status labels:**
```
Scheduled    Publishing…    Published    Failed    Cancelled
```

**Failed row actions:**
```
[Retry]    [Edit settings]
```

---

## PAGE 7 — WORKSPACES

### Page Title
```
Workspaces
```

### Workspace Grid

**Each workspace card:**
```
[Avatar with initials]
[Workspace name]
[N] posts · Default: [LANG]

[Open workspace]    [⋯ Settings]
```

**Three-dot menu:**
```
Rename
Change default language
Change colour
Delete workspace
```

### New Workspace Button
```
+ New Workspace
```

### New Workspace Modal

**Title:**
```
Create a new workspace
```

**Fields:**
```
WORKSPACE NAME
[Text input]
Placeholder: e.g. Spanish Content, Client Blog, Personal

DEFAULT LANGUAGE
[Language selector — all 6 options]

COLOUR (for avatar)
[6 colour swatches]
```

**Buttons:**
```
[Cancel]    [Create workspace]
```

**At workspace limit:**
```
Title:    Workspace limit reached

Body:     Your Pro plan includes 3 workspaces.
          You are currently using all 3.
          Upgrade to Agency to manage up to 10 workspaces.

Buttons:  [Not now]    [View Agency plan]
```

### Delete Workspace Modal

**Title:**
```
Delete this workspace?
```

**Body:**
```
This will permanently delete "[Workspace name]" and all
[N] posts inside it. Published posts on connected platforms
are not affected.

Type the workspace name to confirm:
[Text input]
```

**Buttons:**
```
[Cancel]    [Delete workspace]  ← enabled only when name matches
```

---

## PAGE 8 — CREDITS & BILLING

### Page Title
```
Credits & Billing
```

### Current Plan Card

**LTD user:**
```
CURRENT PLAN
MyNextBlog Pro · Lifetime Deal

One-time payment made on [date]
No renewal, no monthly charge.

Credits included:  300 lifetime
Credits used:      113
Credits remaining: 187

[Buy top-up pack]
```

**Monthly subscription user:**
```
CURRENT PLAN
MyNextBlog Pro · $49 / month

Billing cycle:    Feb 1 – Feb 28, 2026
Next renewal:     Mar 1, 2026
Credits this cycle: 600
Credits used:     193
Credits remaining: 407

[Manage subscription]    [Cancel plan]
```

**Free user:**
```
CURRENT PLAN
MyNextBlog Free

Credits allocated:  10 (one-time)
Credits used:       10
Credits remaining:  0

You have used all your free credits.
Upgrade to keep publishing.

[See plans]
```

---

### Credit Usage Breakdown

**Section heading:**
```
Credit Usage History
```

**Table headers:**
```
Date    Action    Language    Workspace    Credits    Balance
```

**Table rows:**
```
Feb 12  Full post + 1 image   EN   Gabriel's Blog   −13   187
Feb 11  Full post + 2 images  ES   Spanish Content  −16   200
Feb 10  Section regeneration  EN   Gabriel's Blog    −2   216
Feb 10  SEO audit only        EN   Gabriel's Blog    −4   218
Feb 9   Full post + 1 image  PT-BR  Client Work     −13   222
Feb 9   Failed generation     EN   Gabriel's Blog    +10  235 ✦ refunded
```

**Refund row styling:** Green text, ✦ refunded label

**Export button:**
```
Export usage history (CSV)
```

---

### Top-Up Packs Section

**Section heading:**
```
Buy More Credits
```

**Section sub-heading:**
```
One-time purchase. Credits never expire. Stack with your plan.
All 6 languages at the same credit cost.
```

**Pack cards:** *(same as dashboard — Starter $9, Growth $19, Power $39, Pro $79)*

**After purchase toast:**
```
✓ 80 credits added to your account.
  You now have [N] credits available.
```

---

### Subscription Plans Section (for Free and paying users who want to upgrade)

**Section heading:**
```
Plans
```

**Plan comparison table:**

| Feature | Free | Basic | Pro | Agency |
|---|---|---|---|---|
| Price | $0 | $19/mo | $49/mo | $199/mo |
| Credits | 10 (once) | 200/mo | 600/mo | 5,000/mo |
| Posts equiv. | ~1 | ~15 | ~46 | ~384 |
| Workspaces | 1 | 1 | 3 | 10 |
| Users | 1 | 1 | 3 | 10 |
| All 6 languages | ✓ | ✓ | ✓ | ✓ |
| SEO audit | ✓ | ✓ | ✓ | ✓ |
| Section regen | ✓ | ✓ | ✓ | ✓ |
| Priority support | ✗ | ✗ | ✗ | ✓ |
| Watermark-free | ✗ | ✓ | ✓ | ✓ |

**Current plan indicator on table:**
```
CURRENT PLAN ← badge on active column header
```

**Upgrade CTA per column:**
```
Free → Basic:   Upgrade to Basic
Free → Pro:     Upgrade to Pro — Most Popular
Free → Agency:  Upgrade to Agency
Basic → Pro:    Upgrade to Pro
Basic → Agency: Upgrade to Agency
Pro → Agency:   Upgrade to Agency
```

---

### Refund Policy Note
```
Refund policy: Refund requests must be submitted within 4 days of
payment. If approved, the full amount is refunded to your original
payment method. Credits used before the refund request are deducted
from the refund amount.

[Request a refund]
```

---

## PAGE 9 — INTEGRATIONS

### Page Title
```
Integrations
```

### Connected Platforms

**Section heading:**
```
Connected
```

**Each connected platform card:**
```
[Platform logo]
[Platform name]
Connected as: [site URL / username]
Last published: [date]

[⚙ Configure]    [Disconnect]
```

**Disconnect confirmation:**
```
Title:    Disconnect [Platform]?
Body:     Posts already published are not affected.
          You can reconnect at any time.
Buttons:  [Cancel]    [Disconnect]
```

---

### Available Platforms

**Section heading:**
```
Available Integrations
```

**CMS Platforms:**
```
WordPress          [Connect]
Webflow            [Connect]
Ghost              [Connect]
Wix                [Coming soon]
Squarespace        [Coming soon]
```

**Publishing Platforms:**
```
Medium             [Connect]
Substack           [Connect]
Hashnode           [Connect]
Dev.to             [Connect]
LinkedIn Articles  [Connect]
```

**Export Options:**
```
Notion             [Export posts]
Google Docs        [Export posts]
DOCX / Word        [Download]
HTML               [Download]
Markdown           [Download]
```

**Social Schedulers:**
```
Buffer             [Connect]
Hootsuite          [Connect]
```

**Custom:**
```
Webhook            [Setup]
Zapier             [Connect]
API Access         [View API docs]  ← Pro/Agency only
```

**Locked integration tooltip (Free/Basic):**
```
API access is available on Pro and Agency plans.
[Upgrade]
```

---

### WordPress Connect Flow

**Step 1:**
```
Title:    Connect WordPress

Body:     Enter your WordPress site URL and generate
          an application password to give MyNextBlog
          publish access.

Field:    SITE URL
          Placeholder: https://yoursite.com

Button:   [Next →]
```

**Step 2:**
```
Title:    Generate an Application Password

Body:     In your WordPress admin, go to:
          Users → Profile → Application Passwords

          Enter "MyNextBlog" as the name and click
          "Add New Application Password".

          Paste the generated password below.

Field:    USERNAME
          Placeholder: your WordPress username

Field:    APPLICATION PASSWORD
          Placeholder: xxxx xxxx xxxx xxxx xxxx xxxx

Buttons:  [← Back]    [Connect WordPress]
```

**Success state:**
```
✓ WordPress connected — [site URL]

MyNextBlog can now publish directly to your site.
```

---

## PAGE 10 — SETTINGS

### Page Title
```
Settings
```

### Settings Navigation (left sub-nav)
```
Profile
Notifications
Security
Brand Voice
API
```

---

### Settings: Profile

**Section: Personal Information**
```
FULL NAME
[Text input]

EMAIL ADDRESS
[Text input]
[Verified ✓ / Unverified ⚠️ — Resend verification]

TIME ZONE
[Timezone dropdown]

PREFERRED LANGUAGE (UI language)
[Language dropdown — English, Spanish, French, German, PT-BR, Hindi]
```

**Save button:**
```
Save changes
```

**Save success toast:**
```
Profile updated.
```

---

### Settings: Notifications

**Section heading:**
```
Email Notifications
```

**Toggle items:**
```
Generation complete                         [ON / OFF]
Post published successfully                 [ON / OFF]
Post publish failed                         [ON / OFF]
Credits running low (below 20%)             [ON / OFF]
Credits running out (below 5%)             [ON / OFF]
Scheduled post reminder (24h before)       [ON / OFF]
Monthly usage summary                       [ON / OFF]
Product updates and new features            [ON / OFF]
```

**Section heading:**
```
In-App Notifications
```

**Toggle items:**
```
Generation complete                         [ON / OFF]
Publish status updates                      [ON / OFF]
Credit alerts                               [ON / OFF]
```

---

### Settings: Security

**Section: Password**
```
CURRENT PASSWORD
[Password input]

NEW PASSWORD
[Password input]
Requirements: 8+ characters, 1 uppercase, 1 number

CONFIRM NEW PASSWORD
[Password input]

[Update password]
```

**Section: Two-Factor Authentication**
```
2FA is currently [disabled / enabled].

[Enable 2FA]  /  [Disable 2FA]
```

**Section: Active Sessions**
```
ACTIVE SESSIONS

[Device]    [Browser]    [Location]    [Last active]    [Revoke]

Current session labelled: This device
```

**Revoke all sessions button:**
```
Sign out all other sessions
```

---

### Settings: Brand Voice

**Section heading:**
```
Brand Voice
```

**Section description:**
```
Train MyNextBlog to write in your style. Paste samples of your
best existing content and Claude will match your voice, vocabulary,
and tone across all future posts.
```

**Status (untrained):**
```
No brand voice trained yet.
Add writing samples below to get started.
```

**Status (trained):**
```
Brand voice active — trained on [N] samples.
Last updated [date].

[Retrain]    [Clear brand voice]
```

**Sample input:**
```
WRITING SAMPLE [N]

[Large textarea — paste your content here]
Recommended: 500+ words per sample
[Remove]

[+ Add another sample]
```

**Train button:**
```
✦ Train brand voice
```

**Training note:**
```
Training takes about 30 seconds. Brand voice applies
to all future generations in this account.
Available on Basic, Pro, and Agency plans.
```

**Free tier lock:**
```
🔒 Brand voice training requires Basic or above.
   [See plans]
```

---

### Settings: API

**Section heading:**
```
API Access
```

**For Pro/Agency users:**
```
API KEY
[••••••••••••••••••••••••]    [Show]    [Copy]    [Regenerate]

Your API key grants full access to your MyNextBlog account.
Keep it secret. Do not share it or expose it in client-side code.

[View API documentation ↗]

USAGE THIS MONTH
[N] / 1,000 API requests used (Pro)
[N] / Unlimited API requests used (Agency)
```

**For Free/Basic users:**
```
API access is available on Pro and Agency plans.

[Upgrade to Pro]
```

**Regenerate key confirmation:**
```
Title:    Regenerate API key?
Body:     Your current key will stop working immediately.
          Any integrations using it will break until updated.
Buttons:  [Cancel]    [Regenerate key]
```

---

## GLOBAL COMPONENTS

### Toast Notifications

| Event | Copy |
|---|---|
| Generation complete | `✦ Your post is ready. [Open in Editor →]` |
| Post published | `✓ Published to [Platform] — [View post ↗]` |
| Save successful | `💾 Saved` |
| Credits added | `✓ [N] credits added. You now have [N].` |
| Generation cancelled | `Generation cancelled. [N] credits refunded.` |
| Generation failed | `⚠️ Generation failed. [N] credits refunded.` |
| Section regenerated | `✓ Section regenerated.` |
| SEO auto-fixed | `✓ SEO issues fixed. New score: [N]/100.` |
| Post duplicated | `Post duplicated. [Open duplicate →]` |
| Post deleted | `Post deleted.` |
| Platform connected | `✓ [Platform] connected.` |
| Platform disconnected | `[Platform] disconnected.` |
| Settings saved | `Settings saved.` |
| Workspace created | `Workspace "[Name]" created.` |
| Workspace deleted | `Workspace deleted.` |

---

### Confirmation Dialogs — Master List

| Action | Title | Body | Buttons |
|---|---|---|---|
| Cancel generation | Cancel this generation? | Your credits will be refunded within 30 seconds. The partial draft will not be saved. | [Keep generating] [Yes, cancel] |
| Delete post | Delete this post? | This cannot be undone. Published copies on your CMS are not affected. | [Cancel] [Yes, delete post] |
| Restore version | Restore this version? | Your current draft will be replaced. This cannot be undone. | [Cancel] [Restore] |
| Disconnect platform | Disconnect [Platform]? | Posts already published are not affected. You can reconnect at any time. | [Cancel] [Disconnect] |
| Delete workspace | Delete this workspace? | [N] posts inside it will be permanently deleted. Published posts on connected platforms are not affected. Type workspace name to confirm. | [Cancel] [Delete workspace] |
| Regenerate API key | Regenerate API key? | Your current key will stop working immediately. | [Cancel] [Regenerate key] |
| Clear brand voice | Clear brand voice? | Your trained voice will be permanently removed. Future posts will use the default MyNextBlog voice. | [Cancel] [Clear brand voice] |
| Publish post | Publish to [Platform]? | This will post to [site] as [status]. The post will be live immediately after publishing. | [Cancel] [Publish now] |

---

### Error States — Global

**No internet connection:**
```
⚠️ You appear to be offline.
   Changes may not save until you reconnect.
```

**Session expired:**
```
Your session has expired.
Please sign in again to continue.
[Sign in]
```

**Plan limit reached (generation attempt):**
```
Title:    You've reached your credit limit.

Body:     You have [N] credits remaining, but this
          generation requires [N] credits.

          Top up your credits or upgrade your plan
          to continue generating.

Buttons:  [Buy top-up pack]    [See plans]
```

**Workspace limit reached:**
*(See Workspaces section above)*

**Unsupported browser:**
```
For the best experience, use Chrome, Firefox,
or Safari version 15 or later.
```

---

### Onboarding — First-Time User Flow

#### Welcome Screen
```
Heading:   Welcome to MyNextBlog.

Body:      You are one of the first founders to access this.
           Let's get you set up in under 2 minutes.

Button:    Get started →
```

#### Step 1: Name your first workspace
```
Heading:   Name your first workspace.

Body:      A workspace keeps your posts organised. You can
           create more later — one per blog, client, or language.

Field:     WORKSPACE NAME
           Placeholder: e.g. My Blog, Personal, [Your site name]

Default language selector:
           DEFAULT LANGUAGE FOR THIS WORKSPACE
           [All 6 options]

Button:    [Next →]
```

#### Step 2: Connect a publishing platform
```
Heading:   Where do you publish?

Body:      Connect your platform now to publish directly from
           MyNextBlog. You can skip this and connect later.

[WordPress]  [Webflow]  [Ghost]  [Medium]  [Other]

Link:      Skip for now →
Button:    [Connect and continue →]
```

#### Step 3: Generate your first post
```
Heading:   Generate your first post.

Body:      You have [N] credits ready. It takes about
           2–3 minutes from keyword to draft.

Credit display:
           [N] credits available
           Enough for approximately [N] full posts with images.

Button:    [✦ Generate my first post →]

Link:      Explore the dashboard first →
```

---

### Credit Awareness Nudges

**Low credit banner (shown in sidebar and on generate page when < 20%):**
```
⚠️ You have [N] credits left — about [N] posts remaining.
   [Top up →]
```

**Critical credit inline warning (< 5 credits):**
```
⚠️ Almost out of credits.
   After this generation you will have [N] credits left.
   [Buy top-up pack] before you run out.
```

**Out of credits state (generate button area):**
```
You have 0 credits.
You cannot generate posts until you top up.

[Buy top-up pack]    [Upgrade plan]
```

---

### Language Selector — Consistent Tooltip (used everywhere)

**Tooltip text:**
```
All 6 languages cost the same credits.
Gemini researches in your language. Claude writes
in your language. The output is native — not translated.
```

---

### Platform Publish Status Messages

| Status | Badge | Description |
|---|---|---|
| Scheduled | Blue | Publishing at [date · time] |
| Publishing… | Spinner | Sending to [Platform]… |
| Published | Teal | Live at [URL] since [date] |
| Failed | Red | Publish failed — [Retry] |
| Cancelled | Grey | Cancelled before publishing |

---

## COPY RULES — DASHBOARD VOICE

| Do | Don't |
|---|---|
| "Generate a post" | "Create content" |
| "[N] credits" — always show the number | "Some credits" |
| "Gemini researches. Claude writes. Flux illustrates." | "Our AI does the work" |
| "Native — not translated" | "Multilingual support" |
| "Failed generation refunded automatically" | "We will look into it" |
| "Your [N] posts" — possessive | "The posts" |
| Specific SEO scores ("91/100") | Vague scores ("high") |
| "Regen section" — short, action-oriented | "Regenerate this content section" |
| One confirmation step for irreversible actions | Silent deletions |
| Translate credit cost to posts ("~14 posts") | Raw credit numbers only |
| "Saves automatically every 3 seconds" | "Autosave enabled" |
