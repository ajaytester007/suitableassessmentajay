# Bug Reports

(Log 3–5 issues here.)

Issue 1: Filtering by "Completed" incorrectly filters to "Planned" activities
Title	
- Filter by "Completed" returns "Planned" activities only.
Severity	
- High
Repro Steps	
- 1. Ensure at least two activities with "Planned" status are present. 
- 2. Select "Completed" from the Filter dropdown menu.
Expected vs. Actual	
- Expected: Only activities with the "Completed" status should be visible, or the list should be empty if no activities are completed. 
- Actual: The list displays activities with the "Planned" status.
Environment	
- Edge
- App version 1.0, http://localhost:5173
Evidence	
- FilterLogicScreenshot.jpg (Shows "Completed" selected, but only "Planned" items in the list).

Issue 2: Duplicate Activity Names Overwrite Existing Records
Title
- Adding a new activity with an existing name overwrites the previous activity's record.
Severity
- Medium
Repro Steps
- 1. Add an activity named "Actual" with 5 points. 
- 2. Add a second activity named "Actual" with 10 points.
Expected vs. Actual
- Expected: The system should either prevent the addition with an error message (e.g., "Activity name already exists") or allow both to exist as separate records if the business logic permits. 
- Actual: The new activity with 10 points overwrites the initial "Actual" activity, so only one remains visible in the list.
Environment
- Edge
- App version 1.0, http://localhost:5173
Evidence
- StatusLogicScreenshot1.jpg
- StatusLogicScreenshot2.jpg

Issue 3: Inconsistent Delete Logic Removes Incorrect Activity
Title
- Clicking "Delete" removes a seemingly random or adjacent activity rather than the one on the same row.
Severity
- High
Repro Steps
- 1. Add three activities: "Actual", "Test", and "Test2". 
- 2. Click the "Delete" button next to the "Test" activity (the middle item).
Expected vs. Actual
- Expected: The "Test" activity should be removed from the list. 
- Actual: The activity that appears before the selected one (in this case, "Actual") is removed from the list.
Environment
- Edge
- App version 1.0, http://localhost:5173
Evidence
- DeleteLogicScreenshot1.jpg (Shows "Test" highlighted for deletion)
- DeleteLogicScreenshot2.jpg (Shows "Actual" has been deleted instead).

Issue 4: Sorting by Points is Inconsistent with Numerical Order
Title
- Activities are not reliably sorted in numerical order when "Points" is selected.
Severity
- High
Repro Steps
- 1. Ensure multiple activities with varying point values are present (e.g., 15, 2, 20, 5). 
- 2. Select "Points" from the Sort dropdown menu.
Expected vs. Actual
- Expected: Activities should be sorted numerically, either ascending (e.g., 2, 5, 15, 20) or descending (20, 15, 5, 2). 
- Actual: The activities appear to be unsorted or randomly placed (e.g., 15, 2, 20, 5 as seen in SortingLogicScreenshot.jpg).
Environment
- Edge
- App version 1.0, http://localhost:5173
Evidence
- SortingLogicScreenshot.jpg (Shows unsorted points: 15, 2, 20, 5).

Additional Notes - while not defects against the acceptance criteria, notes on U/X:
The Points input field allows the character 'e' but prevents submission with no helpful error.
Repro Steps
- 1. Navigate to the dashboard. 
- 2. Enter a valid Activity name. 
- 3. Enter the character 'e' into the Points field. 
- 4. Click the "Add" button.
Expected vs. Actual
- Expected: If the field is intended only for non-negative integers, it should either prevent the input of 'e' (if type="number"). 
- Actual: The character 'e' is entered without immediate validation, and when clicking "Add," a generic "Please enter a number" tooltip appears, but the activity is not added.
Environment
- Edge
- App version 1.0, http://localhost:5173
Evidence
- PointsEntryLogicScreenshot.jpg (Shows 'e' entered and the validation tooltip).

Activity list persists and is visible to different users logging in sequentially within the same browser session.
Repro Steps
- 1. Log in as User A (e.g., userA@test.com, password123).
- 2. Add a unique activity (e.g., "User A's Task").
- 3. Log out.
- 4. Log in immediately as User B (e.g., userB@test.com, password123).
Expected vs. Actual
- Expected: User B should see their own independent list of activities (either empty or a default template list), and "User A's Task" should not be visible.
- Actual: User B sees the activities added by User A, indicating that the activity data is not being cleared or isolated upon logout and is being stored locally for the session, regardless of the user identity.
Environment
- Edge
- App version 1.0, http://localhost:5173