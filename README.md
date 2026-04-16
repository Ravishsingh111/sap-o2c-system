# SAP O2C Working System

This repository now contains a complete runnable multi-page demo system and documentation package for the project:

**"Order-to-Cash (O2C) End-to-End Sales Cycle Implementation Using SAP SD for a Fictitious Trading Company"**

The app simulates the SAP SD process for **KIIT Trading Pvt. Ltd.** and includes:

- company and enterprise structure setup,
- customer, material, and pricing master data,
- sales order creation,
- delivery and PGI progression,
- billing generation,
- payment receipt and account clearing,
- dashboard metrics, activity feed, and printable report summary.
- separate enterprise-style pages for Overview, Enterprise Structure, Master Data, Sales Orders, Delivery, Billing, and Accounting.

## Run The System

```bash
npm start
```

Then open:

```text
http://localhost:3000
```

## Tech Stack

- Node.js built-in HTTP server
- Vanilla HTML, CSS, and JavaScript
- Browser `localStorage` for persistence

## Project Structure

```text
SAP Project/
|-- package.json
|-- server.js
|-- public/
|   |-- accounting.html
|   |-- billing.html
|   |-- delivery.html
|   |-- enterprise.html
|   |-- index.html
|   |-- master-data.html
|   |-- o2c-logic.js
|   |-- sales.html
|   |-- styles.css
|   `-- app.js
|-- docs/
|   |-- demo-script.md
|   |-- project-report.md
|   |-- project-report.html
|   |-- screenshot-log.md
|   |-- technical-design.md
|   |-- test-report.md
|   |-- user-manual.md
|   `-- submission-checklist.md
|-- tests/
|   `-- o2c-logic.test.js
`-- screenshots/
    `-- .gitkeep
```

## Main Workflow

1. Load the demo data.
2. Use `Enterprise Structure` and `Master Data` to explain setup.
3. Create or review a sales order in `Sales Orders`.
4. Process the order in `Delivery`, `Billing`, and `Accounting`.
5. Return to `Overview` to show KPI and report updates.

## SAP Scenario Modeled

- Company Code: `KTPL`
- Sales Organization: `1000`
- Distribution Channel: `10`
- Division: `00`
- Plant: `KP01`
- Storage Location: `SL01`
- Customer: `ABC Enterprises`
- Material: `LAPTOP-001`
- Price: `INR 50,000` per unit

## Documentation Files

- `docs/project-report.md` for written documentation
- `docs/project-report.html` for print/export formatting
- `docs/technical-design.md` for technical explanation
- `docs/user-manual.md` for usage instructions
- `docs/test-report.md` for test evidence
- `docs/demo-script.md` for viva/demo explanation
- `docs/screenshot-log.md` for screenshot tracking
- `docs/submission-checklist.md` for final review

## Notes

- The system is self-contained and does not require external packages.
- Data is stored in the browser, so the workflow state persists locally.
- You can still add real SAP screenshots into `screenshots/` for submission purposes.
