# 🧪 Selenium Assignment: Dynamic Controls Automation

> **Course:** AI-Driven Software Quality Assurance (Manual & Automation Testing) — Module 07  
> **Target Application:** [The Internet — Dynamic Controls](https://the-internet.herokuapp.com/dynamic_controls)  
> **Tech Stack:** Node.js, JavaScript (CommonJS), Selenium WebDriver (`selenium-webdriver`), Mocha  
> **Course Portfolio Repo:** [Shariar-Ahamed/ai-driven-sqa-manual-and-automation-testing](https://github.com/Shariar-Ahamed/ai-driven-sqa-manual-and-automation-testing)

---

## 📋 Assignment Scope & Automated Test Cases

| Test # | Test Case Name | Automated Steps & Assertions | Explicit Wait Strategy |
| :---: | :--- | :--- | :--- |
| **Test 1** | **Remove the Checkbox** | Click **Remove**, verify `"It's gone!"` message appears, and assert checkbox element is removed from DOM. | `until.elementLocated` & `until.stalenessOf` / DOM absence check |
| **Test 2** | **Enable the Text Field** | Assert input field starts disabled, click **Enable**, wait until enabled, type name, verify input value and `"It's enabled!"` message. | `until.elementIsEnabled` & `until.elementLocated` |

### ✅ Engineering Rules Compliance
- **Explicit Waits Only:** Synchronizes dynamic UI updates using `driver.wait(...)` and `until.*` conditions.
- **No Static Sleeps:** Strictly avoids `driver.sleep()`.
- **Test Isolation:** Each test runs on a freshly opened page / browser session (`beforeEach` & `afterEach`).

---

## 🛠️ Project Setup & Dependencies

- **Node.js:** `v24+` (or `v18+`)
- **Dependencies:**
  - `selenium-webdriver` (`^4.51.0`)
- **DevDependencies:**
  - `mocha` (`^12.0.3`)

### How to Run Locally
```bash
# 1. Clone the repository
git clone https://github.com/Shariar-Ahamed/selenium-dynamic-controls-assignment.git
cd selenium-dynamic-controls-assignment

# 2. Install dependencies
npm install

# 3. Execute automated test suite
npm test
```

---

## 📁 Deliverables Progress Checklist

| # | Deliverable | Description | Status |
| :---: | :--- | :--- | :---: |
| 1 | **Public GitHub Repo** | [`selenium-dynamic-controls-assignment`](https://github.com/Shariar-Ahamed/selenium-dynamic-controls-assignment) | ✅ Completed |
| 2 | **`.gitignore`** | Excludes `node_modules/`, `npm-debug.log*`, `.DS_Store` | ✅ Completed |
| 3 | **Project Initialization** | Configured `package.json` with `selenium-webdriver` & `mocha` | ✅ Completed |
| 4 | **Selenium Test Suite** | Automate Test 1 & Test 2 following explicit wait & fresh page rules | ⏳ In Progress |
| 5 | **Terminal Verification Screenshot** | Passing output screenshot (`2 passing`) added to `README.md` | ⏳ Pending |

---

## 📸 Terminal Test Execution Output
*(Screenshot of both tests passing will be added here after test execution.)*
