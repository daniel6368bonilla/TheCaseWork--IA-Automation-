# TheCaseWork Jira Test Cases

This file tracks the 15 Jira test cases and their automation progress. Open and review the linked Jira case before implementing or updating its automation.

## Automation Progress

| Component | Total | Implemented | Pending implementation |
| --- | ---: | ---: | ---: |
| Phone Numbers | 6 | 6 | 0 |
| URL | 3 | 3 | 0 |
| Client Name | 3 | 3 | 0 |
| Template Description | 3 | 0 | 3 |
| **Total** | **15** | **12** | **3** |

All twelve automated Phone Numbers, URL, and Client Name Jira cases have passing results on Windows with Google Chrome and WebdriverIO. The combined run passed eleven tests and failed one whitespace-value assertion. After correcting the matcher to compare the exact raw input value, all three Client Name tests passed on a 32-second rerun. The six Phone Numbers and three URL regression tests passed in the combined run, which took 95 seconds. Only Template Description remains pending.

## Phone Numbers

| Jira test case | Title | Automation status |
| --- | --- | --- |
| [MTQA-6743](https://mtechqa.atlassian.net/browse/MTQA-6743) | Verify Phone Type Selection [theCaseWork] | Automated, passed |
| [MTQA-6744](https://mtechqa.atlassian.net/browse/MTQA-6744) | Verify Phone Number Field Validation [theCaseWork] | Automated, passed |
| [MTQA-6745](https://mtechqa.atlassian.net/browse/MTQA-6745) | Verify Adding Multiple Phone Numbers [theCaseWork] | Automated, passed |
| [MTQA-6746](https://mtechqa.atlassian.net/browse/MTQA-6746) | Verify Removing Phone Numbers [theCaseWork] | Automated, passed |
| [MTQA-6747](https://mtechqa.atlassian.net/browse/MTQA-6747) | Verify That Phone Numbers Are Saved Correctly [theCaseWork] | Automated, passed |
| [MTQA-6748](https://mtechqa.atlassian.net/browse/MTQA-6748) | Verify Phone Number Fields Are Optional [theCaseWork] | Automated, passed |

### Phone Numbers Coverage and Verification

The title, description, preconditions, steps, and expected results of all six Phone Numbers Jira cases were reviewed. The automation is in `test/specs/phoneNumbers.test.js` and `test/pageobjects/phoneNumbers.js`, with shared client actions in `test/pageobjects/clients.js`. All six Phone Numbers tests passed the latest regression run after the Client Name component was implemented.

**MTQA-6743**

- Verify all three dropdown options are displayed, select Cell, enter a valid number, and confirm the number remains unchanged when switching to Office and Other.

**MTQA-6744**

- Verify the documented sequence of 6, 7, 20, and 21 digits, including invalid messages, accepted lengths, and the maximum length restriction.
- Clear the field before entering letters, validate special characters, and verify clearing a valid number. Additional assertions cover disabled and enabled Create states and cleared validation errors.

**MTQA-6745**

- Verify the single initial field, the empty second and third fields immediately after addition, different types and values, preservation of earlier entries, Remove Phone button visibility, and the Add Phone button disappearing at the maximum.

**MTQA-6746**

- Verify removal of the second field, preservation of both remaining entries, restoration of the Add Phone button, addition of a new empty field, and preservation of both entries when that third field is removed. Remove the second field and verify the original field remains unchanged without a Remove Phone button.

**MTQA-6747**

- Create a uniquely named client with three different numbers, the same selected phone type for the first two, and the third type unselected. Find and reopen the created client, then verify all three saved numbers and corresponding types.

**MTQA-6748**

- Create a uniquely named client with the first phone number and type empty and only a phone type selected in the second field. Verify no phone validation error, an enabled Create button, and the new client's presence in the Clients list.

**Shared coverage and compatibility**

- All six tests explicitly verify that the Clients page and creation form are displayed.
- The clearing method uses WebdriverIO's platform-aware `Key.Ctrl` modifier with Backspace. The entire suite passed on Windows. Live macOS execution remains unverified because the available environment is Windows.
- The two client-creation tests create uniquely named client records as required by Jira. No application behavior discrepancies were found during the final execution.

## URL

| Jira test case | Title | Automation status |
| --- | --- | --- |
| [MTQA-6749](https://mtechqa.atlassian.net/browse/MTQA-6749) | Verify URL Field Input [theCaseWork] | Automated, passed |
| [MTQA-6750](https://mtechqa.atlassian.net/browse/MTQA-6750) | Verify URL Field Length And Clearing [theCaseWork] | Automated, passed |
| [MTQA-6751](https://mtechqa.atlassian.net/browse/MTQA-6751) | Verify URL Field When Creating A Client [theCaseWork] | Automated, passed |

### URL Coverage and Verification

The title, description, preconditions, steps, and expected results of all three URL Jira cases were reviewed. The automation is in `test/specs/url.test.js` and `test/pageobjects/url.js`, with shared client actions in `test/pageobjects/clients.js`. All three URL tests passed the latest regression run after the Client Name component was implemented.

**MTQA-6749**

- Verify acceptance of HTTP and HTTPS URLs, URLs without a protocol, separate letter and digit strings, special characters, URLs containing spaces, and URLs containing subdomains, paths, and uppercase letters. Verify the entered values and absence of URL validation errors.

**MTQA-6750**

- Enter a generated valid URL, replace it with a dynamically generated 1,500-character string, verify the full string is accepted without validation errors, clear the field, and enter a different valid URL.
- The application has a 1,500-character input limit. Jira specifies a generated long string without specifying a length, so the test uses the observed maximum length.

**MTQA-6751**

- Create a uniquely named client with an empty URL, locate the new client, and reopen its information to verify the URL remains empty.
- Create another uniquely named client with a generated valid URL, reopen the new client's information, and verify the saved URL matches the entered URL.

**Shared coverage and compatibility**

- All three tests explicitly verify the Clients page and the creation form are displayed.
- The URL clearing action reuses the same platform-aware `Key.Ctrl` and Backspace implementation as Phone Numbers. The combined suite passed on Windows. Live macOS execution remains unverified.
- No application behavior discrepancies with the three URL Jira cases were observed during execution.

## Client Name

| Jira test case | Title | Automation status |
| --- | --- | --- |
| [MTQA-6752](https://mtechqa.atlassian.net/browse/MTQA-6752) | Verify Client Name Field Validation [theCaseWork] | Automated, passed |
| [MTQA-6753](https://mtechqa.atlassian.net/browse/MTQA-6753) | Verify Client Name Character Limit And Clearing [theCaseWork] | Automated, passed |
| [MTQA-6754](https://mtechqa.atlassian.net/browse/MTQA-6754) | Verify Client Creation With Different Names [theCaseWork] | Automated, passed |

### Client Name Coverage and Verification

The title, description, preconditions, steps, and expected results of all three Client Name Jira cases were reviewed. The automation is in `test/specs/clientName.test.js` and `test/pageobjects/clientName.js`, with shared client actions and dynamic text generation in `test/pageobjects/clients.js`.

**MTQA-6752**

- Verify that an empty Client Name disables the Create button. Enter a single alphabetic character, then numeric characters, special characters, accented letters, and alphanumeric characters. Verify that each value is accepted without validation errors and that Create is enabled.

**MTQA-6753**

- Verify generated names of 149 and 150 characters are accepted and a 151-character name is limited to 150 characters, the observed maximum.
- Clear the field using the platform-aware keyboard action and verify the required-field message and disabled Create button. Enter a new valid name and verify the error disappears and Create becomes enabled.

**MTQA-6754**

- Retrieve an existing client name dynamically, preferably from a previously generated automation record. Create a client with that same name and verify the exact matching record count increases by one.
- Enter a whitespace-only name, verify its exact raw value and an enabled Create button, create the client, and confirm the number of blank-name records increases by one.

**Shared coverage and compatibility**

- All three tests explicitly verify the Clients page and client creation form are displayed. The duplicate and whitespace test creates client records as required by Jira.
- Client Name and URL reuse the dynamic text generator. Field clearing uses WebdriverIO's platform-aware `Key.Ctrl` and Backspace. The tests passed on Windows. Live macOS execution remains unverified.
- No application behavior discrepancies with the three Client Name Jira cases were observed. The initial whitespace assertion failed because the value matcher trimmed spaces before comparing them. An exact raw-value comparison preserved the Jira expectation and passed.

## Template Description

| Jira test case | Title | Automation status |
| --- | --- | --- |
| [MTQA-6755](https://mtechqa.atlassian.net/browse/MTQA-6755) | Verify Template Description Field Validation [theCaseWork] | Pending |
| [MTQA-6756](https://mtechqa.atlassian.net/browse/MTQA-6756) | Verify Template Description Character Limit And Counter [theCaseWork] | Pending |
| [MTQA-6757](https://mtechqa.atlassian.net/browse/MTQA-6757) | Verify The Template Description Is Saved Correctly [theCaseWork] | Pending |
