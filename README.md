# restful-booker-api-tests

> API Automation Framework for [Restful Booker](https://restful-booker.herokuapp.com) using **Playwright + TypeScript**. Covers full CRUD operations with schema validation, auth token handling, negative testing, and a Postman collection.

![Playwright](https://img.shields.io/badge/Playwright-1.44-green?logo=playwright)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![API](https://img.shields.io/badge/Testing-REST%20API-orange)

---

## About

Restful Booker is a hotel booking REST API built for QA practice. This framework tests all CRUD endpoints — Create, Read, Update, Delete — with positive and negative scenarios, schema validation, and automated auth token generation.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Playwright | API request handling and assertions |
| TypeScript | Type-safe test scripting |
| GitHub Actions | CI/CD pipeline |
| Postman Collection | Manual API exploration |

---

## Project Structure

```
restful-booker-api-tests/
├── tests/
│   ├── health-check.spec.ts     # Ping + Auth token tests
│   ├── get-booking.spec.ts      # GET all, GET by ID, filters, schema
│   ├── create-booking.spec.ts   # POST create + negative scenarios
│   ├── update-booking.spec.ts   # PUT full update + PATCH partial
│   └── delete-booking.spec.ts   # DELETE + lifecycle test
├── utils/
│   ├── apiClient.ts             # Centralized API methods (API equivalent of POM)
│   ├── authHelper.ts            # Fresh token generation before every test
│   └── testData.ts              # Test data and schema definitions
├── .github/workflows/
│   └── playwright.yml           # CI/CD pipeline
├── RestfulBooker.postman_collection.json
└── playwright.config.ts
```

---

## Test Cases

| File | Tests | Coverage |
|---|---|---|
| health-check.spec.ts | 3 | Ping, valid auth, invalid auth |
| get-booking.spec.ts | 6 | Get all, get by ID, filters, schema, negative |
| create-booking.spec.ts | 7 | Create, validate, retrieve, negative |
| update-booking.spec.ts | 7 | PUT full, PATCH partial, persist, negative |
| delete-booking.spec.ts | 5 | Delete, verify 404, lifecycle, negative |
| **Total** | **28** | |

---

## Setup & Run

```bash
git clone https://github.com/Shravan8326/restful-booker-api-tests.git
cd restful-booker-api-tests
npm install
npx playwright install chromium
npm test
```

### Run specific file

```bash
npm run test:health
npm run test:get
npm run test:create
npm run test:update
npm run test:delete
```

### View HTML report

```bash
npm run test:report
```

---

## Postman Collection

Import `RestfulBooker.postman_collection.json` into Postman to manually explore all endpoints with pre-written test scripts.

**Order to run in Postman:**
1. Get Token → saves token as collection variable
2. Get All Bookings → saves first booking ID
3. Create Booking → saves new booking ID
4. Full Update Booking
5. Delete Booking
6. Verify Deleted (GET 404)

---

## Key Design Decisions

**API Client Pattern** — Similar to Page Object Model but for APIs. All API calls are centralized in `utils/apiClient.ts`. If the base URL changes, update it in one place.

**Fresh Token Every Test** — `authHelper.ts` generates a new auth token in `beforeEach`. Tokens expire quickly — never reuse them across tests.

**Schema Validation** — Every GET and POST response is validated for correct field names and types, not just status codes.

**Full Lifecycle Test** — `TC-DELETE-003` covers the complete Create → GET → DELETE → GET 404 flow in one test.

---

## Author

**Sravan Kumar Redapaka**
QA Automation Engineer | Playwright · TypeScript · Selenium · Java · AWS
[LinkedIn](https://www.linkedin.com/in/sravan-redapaka-26s) | [GitHub](https://github.com/Shravan8326)
