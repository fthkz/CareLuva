# CareLuva: Pull, Branch, Fix, Commit, Push, Deploy

A very simple guide. Do the steps in order.  
Use the **Cursor terminal** inside the CareLuva folder.

**Open in browser (like the functional test tracker):**  
http://localhost:8080/tests/simple-git-and-deploy-guide.html  

Also linked from: http://localhost:8080/tests/run-tests.html  
(HTML file: `tests/simple-git-and-deploy-guide.html`)

Your project folder:

```text
C:\Users\Thinkpad\CareLuva
```

- Local site: http://localhost:8080/
- Live site: https://careluva-5635e.web.app

---

## What the words mean

| Word | Simple meaning |
|---|---|
| **pull** | Get the newest code from GitHub |
| **branch** | Make a safe copy to work on |
| **commit** | Save your change with a short note |
| **push** | Send your saved change to GitHub |
| **PR** | Ask to put your change into `main` |
| **deploy** | Put the code on the live website |

Remember:

- **GitHub** = save and review the code
- **Deploy** = update the live website
- Push alone does **not** update the live site

---

## Before you start

1. Open CareLuva in Cursor.
2. Open Terminal in Cursor.
3. Make sure you are in the project folder:

```bat
cd C:\Users\Thinkpad\CareLuva
```

4. Localhost should already work: http://localhost:8080/

---

## Step 1 — Get the newest code (pull)

```bat
git checkout main
git pull origin main
```

**Good:** it says your branch is up to date, or it downloads updates.

---

## Step 2 — Make a new branch

Pick a short name. Example: login button is broken → `fix/login-button`

```bat
git checkout -b fix/login-button
```

**Good:** it says you switched to a new branch.

You now work only on this branch.

---

## Step 3 — Fix and test on localhost

1. Change the files in Cursor.
2. Open http://localhost:8080/
3. Check the bug is fixed.
4. Optional helper page: http://localhost:8080/tests/functional-test-tracker.html
5. Run tests:

```bat
npm test
```

**Good:** tests pass.

---

## Step 4 — Commit (save your work)

See what changed:

```bat
git status
```

Add your files:

```bat
git add .
```

Save with a message:

```bat
git commit -m "fix: describe what you fixed"
```

**Good:** it shows files changed and a new commit.

---

## Step 5 — Push (send to GitHub)

```bat
git push -u origin HEAD
```

**Good:** it uploads your branch.  
GitHub may show a link to create a pull request. You can open that link.

---

## Step 6 — Open a Pull Request (PR)

1. Open: https://github.com/fthkz/CareLuva/compare
2. **base** = `main`
3. **compare** = your branch (example: `fix/login-button`)
4. Write a short title, like: `fix: login button`
5. Click **Create pull request**

---

## Step 7 — Wait for checks

On the PR page:

1. Wait for **Automated Tests** to turn green.  
   Also: https://github.com/fthkz/CareLuva/actions
2. Wait for **CodeRabbit** comments from `coderabbit[bot]`.
3. If something important is wrong, fix it in Cursor, then:

```bat
git add .
git commit -m "fix: address review comments"
git push
```

4. When it looks good, click **Merge pull request**.

---

## Step 8 — Deploy (update the live site)

Back in Cursor terminal:

```bat
git checkout main
git pull origin main
firebase use careluva-5635e
firebase deploy --only hosting
```

**Good:** deploy finishes successfully and shows the hosting URL.

Only if you changed these too:

- functions → also deploy functions
- Firestore rules → also deploy firestore:rules
- Storage rules → also deploy storage

For normal page/UI fixes, hosting is enough:

```bat
firebase deploy --only hosting
```

---

## Step 9 — Check the live site

1. Open: https://careluva-5635e.web.app
2. Refresh hard, or use an Incognito window.
3. Make sure your fix is there.

---

## Tiny cheat sheet (copy/paste)

```bat
cd C:\Users\Thinkpad\CareLuva

git checkout main
git pull origin main

git checkout -b fix/short-name

REM ... fix files, test on http://localhost:8080/ ...

npm test

git add .
git commit -m "fix: short description"
git push -u origin HEAD
```

Then on GitHub:

1. Open PR: https://github.com/fthkz/CareLuva/compare
2. Wait for CI + CodeRabbit
3. Merge

Then deploy:

```bat
git checkout main
git pull origin main
firebase use careluva-5635e
firebase deploy --only hosting
```

Then check live:

https://careluva-5635e.web.app

---

## If something goes wrong

| Problem | What to do |
|---|---|
| `not a git repository` | You are in the wrong folder. `cd C:\Users\Thinkpad\CareLuva` |
| Port 8080 already works | Good. Do not start another server. Use http://localhost:8080/ |
| `firebase use` fails | Run it inside CareLuva folder, where `firebase.json` exists |
| CodeRabbit silent | Wait 5–10 minutes, refresh PR, check GitHub app install |
| Live site looks old | Deploy again, then hard refresh / Incognito |

---

## One sentence to remember

**Pull → branch → fix on localhost → commit → push → PR → merge → deploy → check live.**
