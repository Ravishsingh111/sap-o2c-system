# User Manual

## 1. Purpose

This manual explains how to run and use the KIIT Trading O2C Working System.

## 2. Start the Application

Run the following command in the project folder:

```bash
npm start
```

Open the browser and visit:

```text
http://localhost:3000
```

## 3. Main Pages

### Overview

Use this page to view:

- KPI cards
- organization summary
- document flow
- recent activity
- report summary

### Enterprise Structure

Use this page to maintain:

- company code
- company name
- country
- currency
- sales organization
- distribution channel
- division
- plant
- storage location

### Master Data

Use this page to maintain:

- customer master
- material master
- pricing condition

### Sales Orders

Use this page to:

- create a new sales order
- review sales order list
- monitor order pipeline

### Delivery

Use this page to:

- review open orders waiting for delivery
- create delivery and post PGI
- view processed delivery items

### Billing

Use this page to:

- review delivered orders waiting for billing
- create billing documents
- view billing register

### Accounting

Use this page to:

- review billed orders waiting for payment
- post payment
- see cleared items

## 4. Demo Procedure

Recommended demo sequence:

1. Click `Load Demo Data`
2. Open `Enterprise Structure` and explain configuration
3. Open `Master Data` and explain customer, material, and pricing
4. Open `Sales Orders` and create a new order
5. Open `Delivery` and process the order
6. Open `Billing` and generate billing
7. Open `Accounting` and post payment
8. Return to `Overview` to show KPI and activity updates

## 5. Reset and Print

- `Reset` clears local application data
- `Print` opens the browser print flow for PDF export

## 6. Notes

- data is stored in the browser
- refreshing the page keeps the current state unless reset is used
- for clean demos, load demo data before presentation
