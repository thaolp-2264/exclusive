# Login Screen Specification

## Overview

- **Screen ID:** EX-0101
- **Screen Name:** Login
- **URL Path:** /login
- **Auth Required:** No
- **Platform:** Web
- **Description:** Login screen for both 23BC members and Corporate
  Employee users.

------------------------------------------------------------------------

## Sections

### Section: Login Form

- **Type:** form
- **Description:** User authentication form.

------------------------------------------------------------------------

### Fields

| Field            | Type           | Required | Constraints                                                                                                     | Default |
|------------------|----------------|----------|-----------------------------------------------------------------------------------------------------------------|---------|
| Login ID (Email) | Email Input    | Yes      | Valid email format, max 64 characters                                                                           | Empty   |
| Password         | Password Input | Yes      | 8~255 characters. Must contain uppercase, lowercase and number. Special characters `./?!#$%&~*+_@=:;,-` allowed | Empty   |

------------------------------------------------------------------------

### Field Details

#### Login ID

##### Database

- member_users.email
- corporate_employee_users.email

##### Validation

- Required
- Email format
- Maximum length: 64 characters

##### Behavior

- Input accepts half-width characters only.
- Validation occurs on focus out.
- Error message displayed under textbox.

------------------------------------------------------------------------

#### Password

Database

- member_users.encrypted_password
- corporate_employee_users.encrypted_password

#### Password Validation

- Required
- Minimum length: 8
- Maximum length: 255
- Must contain:
  - Uppercase letter
  - Lowercase letter
  - Number
- Allowed special characters:

``` text
./?!#$%&~*+_@=:;,-
```

#### Password Behavior

- Password hidden by default.
- Eye icon toggles password visibility.
- Validation occurs on focus out.

------------------------------------------------------------------------

### Actions

| Action                     | Element          | Behavior                                                   |
|----------------------------|------------------|------------------------------------------------------------|
| Login                      | Primary Button   | Authenticate user and navigate according to business rules |
| Toggle Password Visibility | Eye Icon         | Switch password between hidden and visible                 |
| Forgot Password            | Text Link        | Navigate to EX-0102                                        |
| First-time User            | Secondary Button | Navigate according to Admin setting                        |

------------------------------------------------------------------------

### Button Behavior

#### Login Button

Disabled when:

- Email is empty
- Password is empty
- Validation error exists

Enabled when:

- Email format is valid
- Password satisfies validation rules

------------------------------------------------------------------------

### Validation Rules

| Field    | Condition                                                               | Trigger     | Error Message                                                                      |
|----------|-------------------------------------------------------------------------|-------------|------------------------------------------------------------------------------------|
| Login ID | Empty                                                                   | Focus out   | 必須項目です                                                                       |
| Login ID | Invalid email format, full-width characters, or more than 64 characters | Focus out   | 半角英数記号 64文字以内で入力してください                                          |
| Password | Empty                                                                   | Focus out   | 必須項目です                                                                       |
| Password | Password does not satisfy complexity requirements                       | Focus out   | 数字、アルファベット大文字・小文字をそれぞれ1つ以上含んだ8桁以上で入力してください |
| Password | Less than 8 characters                                                  | Focus out   | 8文字以上のパスワードを入力してください                                            |
| Password | More than 255 characters                                                | Focus out   | 255文字以内で入力してください                                                      |
| Login    | Email or Password is incorrect                                          | Click Login | ログインID（メールアドレス）もしくはパスワードが誤っています。                     |

------------------------------------------------------------------------

## Error Messages

| Error Pattern             | Condition                                                                   | Message                                                                            |
|---------------------------|-----------------------------------------------------------------------------|------------------------------------------------------------------------------------|
| Authentication Error      | Email does not exist or password is incorrect                               | ログインID（メールアドレス）もしくはパスワードが誤っています。                     |
| Email Validation Error    | Invalid email format, full-width characters, or email exceeds 64 characters | 半角英数記号 64文字以内で入力してください                                          |
| Email Required            | Email is empty after focus out                                              | 必須項目です                                                                       |
| Password Validation Error | Password does not satisfy complexity requirements                           | 数字、アルファベット大文字・小文字をそれぞれ1つ以上含んだ8桁以上で入力してください |
| Password Required         | Password is empty after focus out                                           | 必須項目です                                                                       |
| Password Too Short        | Password length \< 8                                                        | 8文字以上のパスワードを入力してください                                            |
| Password Too Long         | Password length \> 255                                                      | 255文字以内で入力してください                                                      |

------------------------------------------------------------------------

### States

| State                  | Condition                    | Visual                                                                    |
|------------------------|------------------------------|---------------------------------------------------------------------------|
| Default                | Initial page load            | Empty login form                                                          |
| Editing                | User inputs value            | No validation message displayed                                           |
| Field Validation Error | Focus out with invalid field | Error message shown under corresponding field with red border             |
| Authentication Error   | Login credentials incorrect  | Authentication error displayed above or below form according to UI design |
| Login Success          | Authentication successful    | Navigate according to Business Rules                                      |

------------------------------------------------------------------------

## Business Rules

### Authentication

The system allows login using:

- member_users
- corporate_employee_users

Duplicate emails between both tables are not allowed.

------------------------------------------------------------------------

### Login Failure

Display authentication error when:

- Email not found
- Password incorrect
- Exclusive account cannot login

------------------------------------------------------------------------

### Page Transition

Navigation depends on:

- Account type
- Admin approval method
- exclusive_request.status

------------------------------------------------------------------------

#### Approval Method = Auto Approval

If no exclusive_request exists

→ EX-0109

If exclusive_request.status

| Status | Destination        |
|--------|--------------------|
| 1      | EX-0109            |
| 2      | EX-0201 or EX-0202 |
| 3      | EX-0113            |
| 4      | Login failed       |

------------------------------------------------------------------------

#### Approval Method = Image Upload

If no exclusive_request exists

→ EX-0109

If exclusive_request.status

| Status | Destination        |
|--------|--------------------|
| 1      | EX-0112            |
| 2      | EX-0201 or EX-0202 |
| 3      | EX-0113            |
| 4      | Login failed       |

------------------------------------------------------------------------

### Forgot Password

Click `こちら`

Navigate to **EX-0102**

------------------------------------------------------------------------

### First-time User Button

Behavior depends on Admin configuration.

If registration type = Individual

→ Member Registration Screen

If registration type = Corporate

→ Corporate Registration Screen (EX-0105)

------------------------------------------------------------------------

### Password Visibility

Default

- Password hidden
- Eye Open icon

After click

- Password visible
- Eye Close icon

Click again

- Password hidden

------------------------------------------------------------------------

## Accessibility

### Tab Order

1. Email
2. Password
3. Login Button
4. Forgot Password
5. First-time User

### Keyboard

- Enter submits Login when enabled.

------------------------------------------------------------------------

## Notes

- Validation executes on focus out.
- Login button remains disabled until both fields are valid.
- Navigation is determined by Admin Approval Method and
  exclusive_request.status.
- Corporate Employee users and 23BC Members share the same login screen.
