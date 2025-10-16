# Test Case Design Document
## Online Bookstore Registration System

### Table of Contents
1. [Overview](#overview)
2. [White-Box Testing](#white-box-testing)
3. [Functional Testing](#functional-testing)
4. [Validation Testing](#validation-testing)
5. [Test Case Summary](#test-case-summary)
6. [Coverage Analysis](#coverage-analysis)
7. [Test Execution Guide](#test-execution-guide)

---

## Overview

This document outlines the comprehensive test case design for the Online Bookstore registration system, covering both server-side API endpoints and client-side React components. The testing strategy includes white-box testing, functional verification, and user requirement validation.

### System Under Test
- **Server**: Node.js/Express API with MongoDB
- **Client**: React.js frontend with form validation
- **Key Components**: User registration, admin registration, input validation, authentication

---

## White-Box Testing

### Basis Path Testing Analysis

#### registerUser Function Control Flow Graph

```
1. Start
2. Extract { name, email, password } from req.body
3. Check if (!name || !email || !password) - Decision Node A
4. If true: Set status 400, throw error - Path 1
5. If false: Continue to next check
6. Check if userExists = await User.findOne({ email }) - Database call
7. Check if (userExists) - Decision Node B
8. If true: Set status 400, throw error - Path 2
9. If false: Continue to user creation
10. Create user = await User.create({ name, email, password }) - Database call
11. Return success response with user data and token - Path 3
12. End
```

#### Independent Paths Identified

| Path | Description | Test Case ID | Conditions |
|------|-------------|--------------|------------|
| Path 1 | Missing required fields | TC-WB-001 to TC-WB-005 | !name \|\| !email \|\| !password |
| Path 2 | User already exists | TC-WB-006 | userExists = true |
| Path 3 | Successful registration | TC-WB-007 | All validations pass |

#### registerAdmin Function Control Flow Graph

```
1. Start
2. Extract { name, email, password, inviteCode } from req.body
3. Get expected = process.env.ADMIN_INVITE_CODE
4. Check if (!expected || inviteCode !== expected) - Decision Node A
5. If true: Set status 403, throw error - Path 1
6. If false: Continue to field validation
7. Check if (!name || !email || !password) - Decision Node B
8. If true: Set status 400, throw error - Path 2
9. If false: Continue to user existence check
10. Check if userExists = await User.findOne({ email }) - Database call
11. Check if (userExists) - Decision Node C
12. If true: Set status 400, throw error - Path 3
13. If false: Continue to admin user creation
14. Create user = await User.create({ name, email, password, isAdmin: true }) - Database call
15. Return success response with user data and token - Path 4
16. End
```

#### Independent Paths for Admin Registration

| Path | Description | Test Case ID | Conditions |
|------|-------------|--------------|------------|
| Path 1 | Invalid invite code | TC-WB-008 to TC-WB-009 | !expected \|\| inviteCode !== expected |
| Path 2 | Missing fields after valid invite | TC-WB-010 | !name \|\| !email \|\| !password |
| Path 3 | User exists with valid invite | TC-WB-011 | userExists = true |
| Path 4 | Successful admin creation | TC-WB-012 | All validations pass |

#### Cyclomatic Complexity Analysis

- **registerUser**: 3 (2 decision nodes + 1)
- **registerAdmin**: 4 (3 decision nodes + 1)

**Coverage Target**: 100% branch coverage through basis path testing

---

## Functional Testing

### Verification Tests (Functional Correctness)

#### Database Connectivity Tests

| Test Case ID | Description | Input | Expected Output | Priority |
|--------------|-------------|-------|-----------------|----------|
| TC-FUNC-001 | Database connection working | Valid user data | User created successfully | High |
| TC-FUNC-002 | Concurrent request handling | 5 simultaneous requests | All requests processed | Medium |
| TC-FUNC-003 | Transaction rollback on errors | Invalid data | No partial data saved | High |

#### Input Validation Tests

| Test Case ID | Description | Input | Expected Output | Priority |
|--------------|-------------|-------|-----------------|----------|
| TC-FUNC-004 | Valid registration data | Complete valid data | 201 Created | High |
| TC-FUNC-005 | Email format validation | Invalid email formats | 400 Bad Request | High |
| TC-FUNC-006 | Password strength validation | Weak passwords | 400 Bad Request | High |
| TC-FUNC-007 | Name validation | Invalid names | 400 Bad Request | Medium |
| TC-FUNC-008 | SQL injection prevention | Malicious SQL inputs | Safe handling | High |
| TC-FUNC-009 | XSS prevention | XSS payloads | Safe handling | High |

#### Functional Correctness Tests

| Test Case ID | Description | Input | Expected Output | Priority |
|--------------|-------------|-------|-----------------|----------|
| TC-FUNC-010 | User object creation | Valid data | Correct user object | High |
| TC-FUNC-011 | Password hashing | Plain text password | Hashed password stored | High |
| TC-FUNC-012 | Email uniqueness | Duplicate email | 400 Bad Request | High |
| TC-FUNC-013 | Admin registration | Valid admin data + invite code | Admin user created | High |
| TC-FUNC-014 | Invalid admin invite | Wrong invite code | 403 Forbidden | High |
| TC-FUNC-015 | JWT token generation | Valid user | Token returned | High |
| TC-FUNC-016 | Case sensitivity | Mixed case email | Normalized to lowercase | Medium |
| TC-FUNC-017 | Large dataset handling | Maximum field lengths | Successful creation | Low |

#### Error Handling Tests

| Test Case ID | Description | Input | Expected Output | Priority |
|--------------|-------------|-------|-----------------|----------|
| TC-FUNC-018 | Malformed JSON | Invalid JSON | 400 Bad Request | Medium |
| TC-FUNC-019 | Missing Content-Type | No content type header | 400 Bad Request | Low |
| TC-FUNC-020 | Extra fields | Additional fields | Ignored safely | Low |
| TC-FUNC-021 | Unicode characters | Special characters | Handled correctly | Medium |

---

## Validation Testing

### User Requirements & Usability Tests

#### Usability Requirements

| Test Case ID | Description | Input | Expected Output | Priority |
|--------------|-------------|-------|-----------------|----------|
| TC-VAL-001 | Clear error messages | Missing fields | Helpful error message | High |
| TC-VAL-002 | Specific duplicate email error | Duplicate email | "User already exists" | High |
| TC-VAL-003 | Consistent response format | Various errors | Same response structure | Medium |
| TC-VAL-004 | Complete success response | Valid data | All user info returned | High |
| TC-VAL-005 | Acceptable response time | Valid data | < 5 seconds | Medium |

#### Error Handling Requirements

| Test Case ID | Description | Input | Expected Output | Priority |
|--------------|-------------|-------|-----------------|----------|
| TC-VAL-006 | Database error handling | DB connection failure | Graceful error response | High |
| TC-VAL-007 | Proper HTTP status codes | Various error conditions | Correct status codes | High |
| TC-VAL-008 | No sensitive info leakage | Any request | Password not in response | High |
| TC-VAL-009 | Clear admin error messages | Invalid admin data | Secure error messages | High |
| TC-VAL-010 | Concurrent request handling | Simultaneous requests | Proper conflict resolution | Medium |

#### Security Requirements

| Test Case ID | Description | Input | Expected Output | Priority |
|--------------|-------------|-------|-----------------|----------|
| TC-VAL-011 | Password security | Any registration | Password never returned | High |
| TC-VAL-012 | Admin privilege protection | Regular registration | isAdmin remains false | High |
| TC-VAL-013 | Invite code validation | Admin registration | Invite code required | High |
| TC-VAL-014 | Input sanitization | Malicious inputs | Safe handling | High |

#### Data Integrity Requirements

| Test Case ID | Description | Input | Expected Output | Priority |
|--------------|-------------|-------|-----------------|----------|
| TC-VAL-015 | Email normalization | Mixed case email | Lowercase stored | Medium |
| TC-VAL-016 | Schema validation | Invalid data | Proper validation | High |
| TC-VAL-017 | Timestamp addition | Any user creation | Timestamps added | Low |
| TC-VAL-018 | Unique ID generation | Multiple users | All IDs unique | Medium |

#### Performance Requirements

| Test Case ID | Description | Input | Expected Output | Priority |
|--------------|-------------|-------|-----------------|----------|
| TC-VAL-019 | Response time limits | Valid data | < 3 seconds | Medium |
| TC-VAL-020 | Multiple simultaneous users | 10 concurrent requests | All processed | Medium |

#### Compatibility Requirements

| Test Case ID | Description | Input | Expected Output | Priority |
|--------------|-------------|-------|-----------------|----------|
| TC-VAL-021 | Standard HTTP methods | Valid request | Proper response | Low |
| TC-VAL-022 | Content type handling | Different content types | Proper handling | Low |

### Client-Side Validation Tests

#### UI/UX Requirements

| Test Case ID | Description | Input | Expected Output | Priority |
|--------------|-------------|-------|-----------------|----------|
| TC-CLIENT-001 | Form field rendering | Page load | All fields visible | High |
| TC-CLIENT-002 | Proper placeholders | Page load | Helpful placeholders | Medium |
| TC-CLIENT-003 | Accessible submit button | Page load | Proper button styling | Medium |
| TC-CLIENT-004 | User-friendly error display | Invalid input | Clear error messages | High |

#### Input Validation

| Test Case ID | Description | Input | Expected Output | Priority |
|--------------|-------------|-------|-----------------|----------|
| TC-CLIENT-005 | Name field validation | Various name inputs | Proper validation | High |
| TC-CLIENT-006 | Email field validation | Various email formats | Proper validation | High |
| TC-CLIENT-007 | Password field validation | Various passwords | Proper validation | High |
| TC-CLIENT-008 | Real-time validation | Invalid inputs | Immediate feedback | High |

#### Form Submission

| Test Case ID | Description | Input | Expected Output | Priority |
|--------------|-------------|-------|-----------------|----------|
| TC-CLIENT-009 | Successful submission | Valid data | Registration success | High |
| TC-CLIENT-010 | Validation failure prevention | Invalid data | No submission | High |
| TC-CLIENT-011 | Error handling | Registration failure | Graceful error handling | High |

#### Accessibility

| Test Case ID | Description | Input | Expected Output | Priority |
|--------------|-------------|-------|-----------------|----------|
| TC-CLIENT-012 | Proper labels and attributes | Form fields | Accessibility compliant | Medium |
| TC-CLIENT-013 | Error message association | Validation errors | Proper error association | Medium |
| TC-CLIENT-014 | Keyboard navigation | Tab navigation | Proper focus management | Medium |

#### User Experience

| Test Case ID | Description | Input | Expected Output | Priority |
|--------------|-------------|-------|-----------------|----------|
| TC-CLIENT-015 | Form state management | User input | Proper state updates | High |
| TC-CLIENT-016 | Error clearing | Input correction | Errors cleared | High |
| TC-CLIENT-017 | Immediate feedback | Input changes | Real-time validation | High |

#### Integration

| Test Case ID | Description | Input | Expected Output | Priority |
|--------------|-------------|-------|-----------------|----------|
| TC-CLIENT-018 | Auth context integration | Form submission | Proper context usage | High |
| TC-CLIENT-019 | Network error handling | Network failure | Graceful error handling | Medium |

---

## Test Case Summary

### Test Coverage Statistics

| Category | Total Test Cases | High Priority | Medium Priority | Low Priority |
|----------|------------------|---------------|-----------------|--------------|
| White-Box Testing | 12 | 12 | 0 | 0 |
| Functional Testing | 22 | 15 | 5 | 2 |
| Validation Testing | 22 | 12 | 8 | 2 |
| Client-Side Testing | 19 | 12 | 5 | 2 |
| **Total** | **75** | **51** | **18** | **6** |

### Priority Distribution
- **High Priority**: 68% (51/75)
- **Medium Priority**: 24% (18/75)
- **Low Priority**: 8% (6/75)

---

## Coverage Analysis

### Code Coverage Targets

| Component | Line Coverage | Branch Coverage | Function Coverage |
|-----------|---------------|-----------------|-------------------|
| registerUser | 100% | 100% | 100% |
| registerAdmin | 100% | 100% | 100% |
| Register Component | 95% | 90% | 100% |
| Input Validation | 100% | 100% | 100% |

### Test Coverage by Category

1. **White-Box Testing**: 100% branch coverage through basis path testing
2. **Functional Testing**: Comprehensive input validation and error handling
3. **Validation Testing**: Complete user requirement coverage
4. **Client-Side Testing**: Full UI/UX and accessibility coverage

---

## Test Execution Guide

### Prerequisites

1. **Server Setup**:
   ```bash
   cd online-bookstore/server
   npm install
   npm install --save-dev jest supertest mongodb-memory-server
   ```

2. **Client Setup**:
   ```bash
   cd online-bookstore/client
   npm install
   npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event
   ```

### Running Tests

#### Server Tests
```bash
# Run all server tests
cd online-bookstore/server
npm test

# Run with coverage
npm run test:coverage

# Run specific test files
npm test -- userController.whitebox.test.js
npm test -- userController.functional.test.js
npm test -- userController.validation.test.js
```

#### Client Tests
```bash
# Run all client tests
cd online-bookstore/client
npm test

# Run with coverage
npm run test:coverage

# Run specific test files
npm test -- Register.test.jsx
```

### Test Environment Configuration

#### Server Test Environment
- **Database**: MongoDB Memory Server (in-memory)
- **Environment Variables**: Test-specific values
- **Mocking**: JWT token generation, external services

#### Client Test Environment
- **Testing Library**: React Testing Library
- **Mocking**: React Router, Axios, Local Storage
- **Environment**: jsdom for DOM simulation

### Continuous Integration

#### Test Pipeline
1. **Unit Tests**: Run on every commit
2. **Integration Tests**: Run on pull requests
3. **Coverage Reports**: Generated and tracked
4. **Performance Tests**: Run nightly

#### Quality Gates
- **Minimum Coverage**: 90% line coverage, 85% branch coverage
- **No Critical Failures**: All high-priority tests must pass
- **Performance**: Response times within acceptable limits

---

## Conclusion

This comprehensive test case design provides:

1. **Complete Coverage**: All code paths, user requirements, and edge cases
2. **Quality Assurance**: Multiple testing levels ensure system reliability
3. **Maintainability**: Well-documented test cases for future updates
4. **Automation**: Fully automated test suite for CI/CD integration

The testing strategy ensures the registration system meets both functional requirements and user expectations while maintaining high security and performance standards.
