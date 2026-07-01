@parallel @no-auth @cleanup:forms @cleanup:storage
Feature: Login Screen

  As a 23BC member or Corporate Employee user
  I want to authenticate from the login screen
  So that I can access the correct next screen for my account state
  Path: /login

  Background:
    Given User is on [login] page

  # --- Section: Login Form (Tier 1) ---

  @high @smoke
  Scenario: VP-SEC-005 Public login screen displays required controls without an authenticated session
    Then User see [Login ID] field
    And User see [Login ID] field with {{empty_value}}
    And User see [Password] field
    And User see [Password] field with {{empty_value}}
    And User see [Login] button is disabled
    And User see [Forgot Password] link
    And User see [First-time User] button

  @high
  Scenario: VP-LOGIC-001 Login button state follows form validity
    Then User see [Login] button is disabled
    When User fill [Login ID] field with {{valid_member.email}}
    And User press Tab key
    Then User see [Login] button is disabled
    When User fill [Password] field with {{valid_member.password}}
    And User press Tab key
    Then User see [Login] button is enabled

  @high @cases:login_validation
  Scenario: VP-VAL-001 Focus-out validation rejects invalid Login ID and Password values
    When User fill [Login ID] field with {{email}}
    And User press Tab key
    And User fill [Password] field with {{password}}
    And User press Tab key
    Then User see [Login Error] message with {{expected_error}}
    And User see [Login] button is disabled

  @high @cases:email_length_valid_boundaries
  Scenario: VP-VAL-002 Login ID accepts valid length boundary values
    When User fill [Login ID] field with {{email}}
    And User press Tab key
    Then User see [Login ID] field with {{expected_value}}
    And User see [Login Error] message is hidden

  @high @cases:email_length_invalid_boundaries
  Scenario: VP-VAL-005 Login ID blocks values beyond maximum length
    When User fill [Login ID] field with {{email}}
    And User press Tab key
    Then User see [Login ID] field with {{expected_value}}
    And User see [Login Error] message is hidden

  @high @cases:password_length_invalid_boundaries
  Scenario: VP-VAL-003 Password length rejects invalid boundary values
    When User fill [Password] field with {{password}}
    And User press Tab key
    Then User see [Login Error] message with {{expected_error}}
    And User see [Login] button is disabled

  @high @cases:password_length_valid_boundaries
  Scenario: VP-VAL-006 Password length accepts valid boundary values
    When User fill [Login ID] field with {{valid_member.email}}
    And User fill [Password] field with {{password}}
    And User press Tab key
    Then User see [Login Error] message is hidden
    And User see [Login] button is enabled

  @high @cases:password_composition_invalid
  Scenario: VP-VAL-004 Password composition rejects values missing uppercase lowercase or number
    When User fill [Login ID] field with {{valid_member.email}}
    And User fill [Password] field with {{password}}
    And User press Tab key
    Then User see [Login Error] message with {{expected_error}}
    And User see [Login] button is disabled

  @high @cases:password_composition_valid
  Scenario: VP-VAL-007 Password composition accepts configured special characters
    When User fill [Login ID] field with {{valid_member.email}}
    And User fill [Password] field with {{password}}
    And User press Tab key
    Then User see [Login Error] message is hidden
    And User see [Login] button is enabled

  @high @cases:authentication_failures
  Scenario: VP-SEC-001 Authentication failures show a login error
    When User fill [Login ID] field with {{email}}
    And User fill [Password] field with {{password}}
    And User click [Login] button
    Then User see [Authentication Error] message with {{expected_error}}
    And User see [login] page

  @high
  Scenario: VP-SEC-002 XSS payload in Login ID is rejected without script execution
    When User fill [Login ID] field with {{security.xss_payload}}
    And User press Tab key
    Then User see [Login Error] message with {{error.invalid_email_format}}
    And User see [Login] button is disabled
    And User see [Authentication Error] message is hidden

  @high
  Scenario: VP-SEC-003 SQL injection payload in Login ID is rejected without exposing authenticated data
    When User fill [Login ID] field with {{security.sql_payload}}
    And User press Tab key
    Then User see [Login Error] message with {{error.invalid_email_format}}
    And User see [Login] button is disabled
    And User see [Authentication Error] message is hidden

  @high
  Scenario: VP-LOGIC-004 Password visibility icon changes after toggle clicks
    When User fill [Password] field with {{valid_member.password}}
    Then User see [Password] field with {{valid_member.password}}
    And User see [Eye Open] icon
    And User see [Eye Close] icon is hidden
    When User click [Password Visibility] icon
    Then User see [Eye Close] icon
    And User see [Eye Open] icon is hidden
    And User see [Password] field with {{valid_member.password}}
    When User click [Password Visibility] icon
    Then User see [Eye Open] icon
    And User see [Eye Close] icon is hidden
    And User see [Password] field with {{valid_member.password}}

  @high
  Scenario: VP-NAV-001 Forgot Password link navigates to EX-0102
    When User click [Forgot Password] link
    Then User see [Forgot Password] page

  @high
  Scenario: VP-NAV-002 First-time User button opens the configured registration path
    When User click [First-time User] button
    Then User see [Registration] page

  @high @smoke
  Scenario: VP-LOGIC-002 Submit valid 23BC member login creates an authenticated member session
    When User fill [Login ID] field with {{approved_member.email}}
    And User fill [Password] field with {{approved_member.password}}
    And User click [Login] button
    Then User see [Member Home] page
    And User see [Member Name] text with {{approved_member.display_name}}

  @high @manual:M1
  Scenario: VP-LOGIC-003 Valid Corporate Employee credentials authenticate and navigate to the approved corporate destination
    # MANUAL: Requires a seeded Corporate Employee account with a known approved destination.
    # Tester verifies:
    #   1. Seed a Corporate Employee account using approved_employee credentials.
    #   2. Login from EX-0101 with that account.
    #   3. The user lands on {{approved_employee.expected_page}} and the page shows {{approved_employee.email}} or another seeded employee identifier.
    #   4. Oracle: seeded account table plus browser URL/page title.
    When User fill [Login ID] field with {{approved_employee.email}}
    And User fill [Password] field with {{approved_employee.password}}
    And User click [Login] button
    Then User see [Corporate Home] page
    And User see [Corporate Identifier] text with {{approved_employee.email}}

  @high @manual:M2
  Scenario: VP-LOGIC-005 Successful login routes by approval method and exclusive request status
    # MANUAL: Requires seeded accounts for each approval method and exclusive_request.status row.
    # Tester verifies:
    #   1. Prepare rows from approval_routing in member_users or corporate_employee_users.
    #   2. Login with each account.
    #   3. Destination matches the expected page for approval method and status.
    #   4. Oracle: approval_routing data table plus browser URL/page title.

  @high @manual:M1
  Scenario: VP-SEC-004 Exclusive account with rejected status cannot login
    # MANUAL: Requires a seeded exclusive_request.status = 4 account.
    # Tester verifies:
    #   1. Seed rejected_account credentials with exclusive_request.status = 4.
    #   2. Login from EX-0101.
    #   3. The user remains on Login and sees the generic authentication error.
    #   4. Oracle: exclusive_request row plus UI authentication error.

  @high @manual:M7
  Scenario: VP-SEC-006 Unauthenticated protected page access redirects to Login
    # MANUAL: Requires a confirmed protected page URL for this environment.
    # Tester verifies:
    #   1. Open the protected URL in a fresh unauthenticated browser context.
    #   2. The application redirects to EX-0101 Login.
    #   3. Protected content is not visible.
    #   4. Oracle: browser URL and protected page content check.
