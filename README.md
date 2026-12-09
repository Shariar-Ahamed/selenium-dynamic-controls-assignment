# 🧪 Selenium Assignment: Dynamic Controls Automation

> **Course:** AI-Driven Software Quality Assurance (Manual & Automation Testing) — Module 07  
> **Target Application:** [The Internet — Dynamic Controls](https://the-internet.herokuapp.com/dynamic_controls)  
> **Tech Stack:** Node.js (`v24.14.0`), JavaScript (CommonJS), Selenium WebDriver (`^4.51.0`), Mocha (`^12.0.3`)  
> **Course Portfolio Repo:** [Shariar-Ahamed/ai-driven-sqa-manual-and-automation-testing](https://github.com/Shariar-Ahamed/ai-driven-sqa-manual-and-automation-testing)

---

## 📸 Terminal Output Showing Both Tests Passing

![Both Selenium Tests Passing in Terminal](./assets/07-npm-test-passing-terminal.png)

> **Result:** `2 passing (19s)` — Both tests executed against freshly opened Chrome browser sessions using explicit waits only.

---

## 📋 Automated Test Cases & Assertions

| Test # | Test Case Name | Automated Steps & Assertions | Explicit Wait Strategy |
| :---: | :--- | :--- | :--- |
| **Test 1** | **Remove the Checkbox** | Locate `#checkbox`, click `Remove`, wait for DOM removal, verify `"It's gone!"` message appears, and assert checkbox count is `0`. | `until.stalenessOf`, `until.elementLocated`, `until.elementIsVisible` |
| **Test 2** | **Enable the Text Field** | Assert input starts disabled (`false`), click `Enable`, wait until enabled, type `Shariar Ahamed Ripon`, verify input value matches, and assert `"It's enabled!"` appears. | `until.elementIsEnabled`, `until.elementLocated` |

### ✅ Assignment Rules Compliance
- **Explicit Waits Only:** Every asynchronous state transition uses `driver.wait(...)` with `until.*` conditions (`WAIT_TIMEOUT = 10000`).
- **Zero Static Sleeps:** Strictly avoids `driver.sleep()`.
- **Fresh Page Isolation:** Mocha `beforeEach` launches a fresh Chrome instance, maximizes the window, and opens the target URL; `afterEach` cleanly closes the browser via `driver.quit()`.
- **Clean Repository Hygiene:** `.gitignore` properly excludes `node_modules/`, `npm-debug.log*`, and `.DS_Store`.

---

## 📂 Project Structure

```text
selenium-dynamic-controls-assignment/
├── assets/                                  # Setup & execution screenshot proofs
│   ├── 01-npm-project-init.png
│   ├── 02-install-selenium-and-mocha.png
│   ├── 03-create-gitignore.png
│   ├── 04-mocha-test-script-config.png
│   ├── 05-test1-remove-checkbox-loading.png
│   ├── 06-test2-enable-input-loading.png
│   └── 07-npm-test-passing-terminal.png
├── test/
│   └── dynamicControls.test.js              # Mocha + Selenium WebDriver test suite
├── .gitignore                               # Excludes node_modules/ & local artifacts
├── package.json                             # Dependencies & Mocha test runner script
├── package-lock.json                        # Locked dependency tree
└── README.md                                # Project documentation & passing output
```

---

## 🛠️ Setup & Execution Instructions

```bash
# 1. Clone the repository
git clone https://github.com/Shariar-Ahamed/selenium-dynamic-controls-assignment.git
cd selenium-dynamic-controls-assignment

# 2. Install dependencies
npm install

# 3. Run the automated Selenium test suite
npm test
```

---

## 📊 Submission Deliverables Checklist

| # | Deliverable | Description | Status |
| :---: | :--- | :--- | :---: |
| 1 | **Public GitHub Repo** | [`Shariar-Ahamed/selenium-dynamic-controls-assignment`](https://github.com/Shariar-Ahamed/selenium-dynamic-controls-assignment) | ✅ Completed |
| 2 | **Test Code** | [`test/dynamicControls.test.js`](./test/dynamicControls.test.js) using explicit waits & fresh pages | ✅ Completed |
| 3 | **`.gitignore`** | [`.gitignore`](./.gitignore) excluding `node_modules/` | ✅ Completed |
| 4 | **`README.md` & Screenshot** | Terminal screenshot [`07-npm-test-passing-terminal.png`](./assets/07-npm-test-passing-terminal.png) (`2 passing`) + [All Assets](./assets/) | ✅ Completed |

---

## 🖼️ Step-by-Step Evidence & Asset Hyperlinks

| Step | Stage / Verification Proof | Direct Screenshot Link |
| :---: | :--- | :--- |
| **01** | Node.js Project Initialization (`npm init -y`) | [`01-npm-project-init.png`](./assets/01-npm-project-init.png) |
| **02** | Installing `selenium-webdriver` & `mocha` | [`02-install-selenium-and-mocha.png`](./assets/02-install-selenium-and-mocha.png) |
| **03** | Creating `.gitignore` (excluding `node_modules/`) | [`03-create-gitignore.png`](./assets/03-create-gitignore.png) |
| **04** | Configuring Mocha `--timeout 30000` in `package.json` | [`04-mocha-test-script-config.png`](./assets/04-mocha-test-script-config.png) |
| **05** | Test 1: Live Chrome Execution (Checkbox Removal Loading) | [`05-test1-remove-checkbox-loading.png`](./assets/05-test1-remove-checkbox-loading.png) |
| **06** | Test 2: Live Chrome Execution on Fresh Page (Input Enable Loading) | [`06-test2-enable-input-loading.png`](./assets/06-test2-enable-input-loading.png) |
| **07** | Final Terminal Output Showing Both Tests Passing (`2 passing`) | [`07-npm-test-passing-terminal.png`](./assets/07-npm-test-passing-terminal.png) |

<details>
<summary>🖼️ Expand Inline Preview of Setup & Browser Execution Screenshots (01–06)</summary>

1. **Node.js Project Initialization (`npm init -y`):**  
   [![NPM Project Init](./assets/01-npm-project-init.png)](./assets/01-npm-project-init.png)

2. **Installing Selenium WebDriver & Mocha:**  
   [![Install Selenium and Mocha](./assets/02-install-selenium-and-mocha.png)](./assets/02-install-selenium-and-mocha.png)

3. **Configuring `.gitignore` (`node_modules/` excluded):**  
   [![Create Gitignore](./assets/03-create-gitignore.png)](./assets/03-create-gitignore.png)

4. **Mocha Timeout Script Setup in `package.json`:**  
   [![Mocha Script Config](./assets/04-mocha-test-script-config.png)](./assets/04-mocha-test-script-config.png)

5. **Test 1 — Automated Checkbox Removal in Chrome:**  
   [![Test 1 Remove Checkbox Loading](./assets/05-test1-remove-checkbox-loading.png)](./assets/05-test1-remove-checkbox-loading.png)

6. **Test 2 — Automated Text Field Enablement in Fresh Chrome Session:**  
   [![Test 2 Enable Input Loading](./assets/06-test2-enable-input-loading.png)](./assets/06-test2-enable-input-loading.png)

</details>

---

## 👨‍💻 Author & Connect

- **Author:** Shariar Ahamed Ripon
- **Portfolio:** [www.shariarahamed.com](https://www.shariarahamed.com/)
- **GitHub:** [@Shariar-Ahamed](https://github.com/Shariar-Ahamed)
