# Test Plan

### Scope
This testing focuses on the primary functional areas defined by the provided user stories and acceptance criteria.

**In Scope:**
* **Authentication:** Successful login and logout with valid credentials, and failed login attempts due to validation rules.
* **Activities Management:** Creating new activities (positive and negative paths), toggling activity status, and deleting activities.
* **Data Views:** Filtering activities by status ("Completed," "Planned") and sorting by "Name" and "Points."
* **Basic UI/UX:** Form functionality and visibility of inline errors.

**Out of Scope:**
* Non-functional testing (Performance, Load, Security/Penetration).
* Cross-browser compatibility (testing limited to primary modern browser).
* Accessibility testing.
* Data persistence or authenticated data storage.

### Test Strategy
Testing will employ a mixed approach emphasizing functional integration and exploratory testing to expose the designed bugs.

1.  **Positive Functional Testing (Happy Path):** To confirm all core user stories (Login, Add/Delete, Toggle Status, Filter, Sort) are implemented according to acceptance criteria.
2.  **Negative/Boundary Testing:** To validate input handling and error messages (e.g., negative points, missing required fields, boundary password length). This is crucial for identifying bugs.
3.  **Exploratory Testing:** Focused, unscripted testing on complex interaction areas like Filtering, Sorting, and Deletion to find non-obvious logic flaws (as bugs are confirmed to be present).

### Assumptions & Risks
* **Assumption:** The initial application state has pre-filled/default activities to enable filtering and sorting tests immediately.
* **Risk:** Identified bugs in core features (e.g., Delete/Filter logic) may prevent complete testing of dependent flows. The mitigation is to report these issues clearly and focus the remaining tests on stable features.

### Coverage Areas
* Auth (Login/Logout)
* Activity Create, Read, Update, Toggle, Delete
* Sorting & Filtering Logic

# Test Cases

### TC-001: Successful Login
* **Preconditions:** User is on the Login Page.
* **Steps:**
    1.  Enter a valid email (e.g., test@example.com).
    2.  Enter a password with at least 6 characters (e.g., password1).
    3.  Click the "Login" button.
* **Expected Result:** User is redirected to the Dashboard and sees the list of activities.

### TC-002: Invalid Login - Short Password (Negative Path)
* **Preconditions:** User is on the Login Page.
* **Steps:**
    1.  Enter a valid email.
    2.  Enter a password with less than 6 characters (e.g., pass).
    3.  Attempt to click the "Login" button.
* **Expected Result:** An error message should indicate the password requirement ("Password must be at least 6 characters") and the user remains on the Login page.

### TC-003: Add Activity - Missing Name (Negative Path)
* **Preconditions:** User is logged in and on the Dashboard.
* **Steps:**
    1.  Leave the Activity name field blank.
    2.  Enter valid non-negative points (e.g., 10).
    3.  Select a Status (e.g., Planned).
    4.  Click the "Add" button.
* **Expected Result:** An error is displayed ("Please enter a valid name and non-negative points"), and the activity is not added to the list.

### TC-004: Toggle Status from Planned to Completed
* **Preconditions:** User is logged in. An activity (e.g., "Task 1") with **Planned** status exists in the list.
* **Steps:**
    1.  Locate the "Task 1" activity.
    2.  Click the "Toggle Status" button next to it.
* **Expected Result:** The status badge for "Task 1" immediately changes from **Planned** to **Completed**.

### TC-005: Filter Activities by Completed Status
* **Preconditions:** User is logged in. At least one "Completed" and one "Planned" activity exist.
* **Steps:**
    1.  Click the Filter dropdown.
    2.  Select **"Completed"** from the options.
* **Expected Result:** Only activities that have the **Completed** status are visible in the list. Planned activities are hidden.

### TC-006: Sort Activities by Points
* **Preconditions:** User is logged in. Multiple activities with varying point values (e.g., 5, 20, 1) exist.
* **Steps:**
    1.  Click the Sort dropdown.
    2.  Select **"Points"** from the options.
* **Expected Result:** The activities are displayed in numerical, ascending order based on their points (e.g., 1, 5, 20).

### TC-007: Delete Activity
* **Preconditions:** User is logged in. An activity named "Sample Task" exists in the list.
* **Steps:**
    1.  Locate the "Sample Task" activity.
    2.  Click the "Delete" button next to it.
* **Expected Result:** The "Sample Task" activity is immediately and permanently removed from the list, and the remaining list updates correctly.