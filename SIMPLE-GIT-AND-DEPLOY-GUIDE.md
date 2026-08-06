# CareLuva: Test First, Then Branch, Commit, Push, Deploy

A very simple guide. Do the steps in order.  
Use the **Cursor terminal** inside the CareLuva folder.

**Open in browser (like the functional test tracker):**  
http://localhost:8080/tests/simple-git-and-deploy-guide.html  

Also linked from: http://localhost:8080/tests/run-tests.html  
(HTML file: `tests/simple-git-and-deploy-guide.html`)

Your project folder:

```text
C:\Users\Thinkpad\Documents\GitHub\CareLuva
```

- Local site: http://localhost:8080/
- Functional tests: http://localhost:8080/tests/functional-test-tracker.html
- Live site: https://careluva-5635e.web.app

---

## Big idea (do this order)

1. Pull newest code  
2. **Finish all functional tests** (fix bugs while testing)  
3. **Then** create a branch  
4. Then commit → push → PR → merge → deploy → check live  

Do **not** create a branch before functional testing is done.

---

## What the words mean

| Word | Simple meaning |
|---|---|
| **pull** | Get the newest code from GitHub |
| **functional tests** | Click through the app and mark pass/fail in the tracker |
| **branch** | Make a safe copy for your finished work |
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
cd C:\Users\Thinkpad\Documents\GitHub\CareLuva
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

## Step 2 — Complete all functional tests first

Stay on `main`. Do **not** create a branch yet.

1. Open the tracker: http://localhost:8080/tests/functional-test-tracker.html
2. Open the app: http://localhost:8080/
3. Run **every** functional test in the tracker.
4. If something fails:
   - Fix it in Cursor
   - Re-test that item
   - Mark it in the tracker
5. Keep going until all functional tests are done (pass / fail noted / fixed).

Optional unit check anytime:

```bat
npm test
```

**Good:** functional testing is finished. You know what changed.

---

## Step 3 — Now create a branch

Only after functional testing is done.

Pick a short name. Example: `fix/functional-test-fixes`

```bat
git checkout -b fix/functional-test-fixes
```

**Good:** it says you switched to a new branch.  
Your uncommitted fixes come with you onto this branch.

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
git commit -m "fix: functional test fixes"
```

**Good:** it shows files changed and a new commit.

---

## Step 5 — Push (send to GitHub)

```bat
git push -u origin HEAD
```

**Good:** it uploads your branch.  
GitHub may show a link to create a pull request.

---

## Step 6 — Open a Pull Request (PR)

1. Open: https://github.com/fthkz/CareLuva/compare
2. **base** = `main`
3. **compare** = your branch (example: `fix/functional-test-fixes`)
4. Write a short title, like: `fix: functional test fixes`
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
3. Make sure your fixes are there.

---

## Tiny cheat sheet (copy/paste)

```bat
cd C:\Users\Thinkpad\Documents\GitHub\CareLuva

git checkout main
git pull origin main

REM 1) Do ALL functional tests first:
REM    http://localhost:8080/tests/functional-test-tracker.html
REM    Fix bugs while testing. No branch yet.

REM 2) When functional tests are finished:
git checkout -b fix/functional-test-fixes

npm test

git add .
git commit -m "fix: functional test fixes"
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
| `not a git repository` | Wrong folder. `cd C:\Users\Thinkpad\Documents\GitHub\CareLuva` |
| Port 8080 already works | Good. Do not start another server. Use http://localhost:8080/ |
| `firebase use` fails | Run it inside CareLuva folder, where `firebase.json` exists |
| CodeRabbit silent | Wait 5–10 minutes, refresh PR, check GitHub app install |
| Live site looks old | Deploy again, then hard refresh / Incognito |

---

## One sentence to remember

**Pull → finish all functional tests → then branch → commit → push → PR → merge → deploy → check live.**
