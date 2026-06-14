# Contact App - Junior Software Engineering Work Sample

A client-side Contact Us form + admin-side Contacts List view, 
frontend using Next.js and backend using NestJS, with an SQLite database.

## Running the app

Requires Docker and Docker Compose.

From the project root:

```bash
docker compose up --build
```

Frontend is on: http://localhost:3000
Backend is on: http://localhost:3001

Pages:
- `/Contact_Us` — Contact Us page (company details + contact form submission)
- `/Contact_List` — Contacts List (you can view, verify, delete contacts)
- `/thanks` — Thank You page (shown after form submission with the name of the submitter entity)

The database is seeded with 3 sample contacts when empty, but this can be removed by commenting
out or deleting the related section in backend/src/contacts/contacts.service.ts line 21-27.

To stop:
```bash
docker compose down
```

## API Endpoints

- `GET /contacts`: list all contacts in order of newest
- `POST /contacts`: create a contact
- `PATCH /contacts/:id`: mark a contact as verified
- `DELETE /contacts/:id`: delete a contact
- `GET /ping`: checks if backend is running

## Assumptions & Design Decisions

- **Email uniqueness**: After some consideration, email addresses are not required to be unique. The Contact Us form represents individual enquiries rather than user accounts, so the same person or group might submit multiple enquiries.
- **Phone validation limits**: Phone numbers are validated for correct Australian mobile format ("04XX XXX XXX" or "+614XX XXX XXX") on both frontend and backend. This checks format only, not whether the number is actively in use.
- **Email validation limits**: Checks format only ("name@domain.tld"), not whether the email is actively in use. Third party email validation seems out of scope for this sample.
- **Update contact endpoint scope**: The `PATCH /contacts/:id` endpoint currently only supports marking a contact as verified (`{ "verified": true }`), matching the only update action required by the UI. This could be adjusted to update all contact details if needed. 
- **Contacts list page access**: The Contacts List page is built as outlined by the brief, with no administrative authentication. In a live environment this would constitute a security risk, though authentication requirements were not within the scope of the sample.
- **Out of scope pages**: Header tree (About Us, Admin, Media and Press, Terms, Privacy) point to placeholder pages, since building out full content for those sections was outside of scope. A custom fallback 404 page is included.
- **Database**: SQLite via TypeORM, with `synchronize: true` for automatic schema creation per project scope. Not using migrations as seemingly out of scope.
- **Name field validation**: Name fields are validated for format (non-empty), size, and symbol inclusions other than hyphens and commas, but additional filters could be used in professional distributions. 

## Stack Used

- Frontend: Next.js (App Router) + Tailwind CSS
- Backend: NestJS + TypeORM + SQLite (better-sqlite3)
- Validation: class-validator (backend), custom validation functions (frontend)
- Containerisation: Docker + Docker Compose