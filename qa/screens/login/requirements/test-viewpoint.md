# Login Test Viewpoints

## Tier 1 Viewpoints

- VP-LOGIC-001: Login button state follows form validity.
- VP-LOGIC-002: Valid 23BC member credentials authenticate and navigate to the approved member destination.
- VP-LOGIC-003: Valid Corporate Employee credentials authenticate and navigate to the approved corporate destination.
- VP-VAL-001: Focus-out validation rejects invalid Login ID and Password values.
- VP-VAL-002: Login ID accepts valid length boundary values.
- VP-VAL-003: Password length rejects invalid boundary values.
- VP-VAL-004: Password composition rejects values missing uppercase, lowercase, or number.
- VP-VAL-005: Login ID rejects values beyond maximum length.
- VP-VAL-006: Password length accepts valid boundary values.
- VP-VAL-007: Password composition accepts configured special characters.
- VP-SEC-001: Authentication failure uses a generic error for unknown email, wrong password, and blocked exclusive account.
- VP-SEC-002: XSS payload in Login ID is rejected without script execution.
- VP-SEC-003: SQL injection payload in Login ID is rejected without exposing authenticated data.
- VP-LOGIC-004: Password visibility icon changes after toggle clicks.
- VP-NAV-001: Forgot Password link navigates to EX-0102.
- VP-NAV-002: First-time User button navigates according to registration type.
- VP-LOGIC-005: Successful login routes by approval method and exclusive request status.
- VP-SEC-004: Exclusive account with rejected status cannot login.
- VP-SEC-005: Public login screen displays required controls without an authenticated session.
- VP-SEC-006: Unauthenticated protected page access redirects to Login.

## Technique Notes

- Equivalence Partitioning covers email format, required fields, password composition, and authentication failure classes.
- Boundary Value Analysis covers email maximum length 64 and password length 8 to 255.
- Decision Table covers approval method plus exclusive_request.status destination routing.
- State Transition covers password hidden to visible to hidden and login default, validation error, failed, and success states.
