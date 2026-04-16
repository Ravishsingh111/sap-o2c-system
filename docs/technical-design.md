# Technical Design Document

## 1. Purpose

This document explains the technical structure of the KIIT Trading O2C Working System. It describes the application architecture, modules, file structure, storage model, and business logic flow.

## 2. Application Type

The project is a lightweight multi-page web application that simulates the SAP SD Order-to-Cash process in a browser-based environment.

## 3. Technology Stack

- Node.js built-in HTTP server
- HTML for page structure
- CSS for SAP-style enterprise UI
- Vanilla JavaScript for UI rendering and workflow handling
- Browser `localStorage` for persistence

## 4. Architecture Overview

The application follows a simple client-server structure:

- `server.js` serves static files from the `public/` directory
- page HTML files define separate functional areas
- `app.js` handles rendering and user interactions
- `o2c-logic.js` holds reusable workflow logic
- `localStorage` stores the current application state in the browser

## 5. Multi-Page Module Structure

- `index.html`: dashboard and overview
- `enterprise.html`: enterprise structure setup
- `master-data.html`: customer, material, and pricing maintenance
- `sales.html`: sales order processing
- `delivery.html`: delivery queue and PGI status
- `billing.html`: billing queue and invoice register
- `accounting.html`: payment and clearing view

## 6. State Model

The application state contains:

- company data
- customer master
- material master
- pricing condition
- sales orders
- activity log

This state is stored under one browser key in `localStorage`.

## 7. Core Business Logic

The business logic supports:

- sales order creation
- stock validation
- delivery progression
- billing progression
- payment progression
- KPI summary generation

State transitions:

- `Open -> Delivered`
- `Delivered -> Billed`
- `Billed -> Paid`

## 8. Testing

Automated logic tests are provided in `tests/o2c-logic.test.js`.

Validated areas:

- valid sales order creation
- invalid quantity rejection
- insufficient stock rejection
- valid document progression
- invalid transition protection
- KPI calculations

## 9. Limitations

- no real SAP backend integration
- no server-side database
- no authentication or user roles
- no true accounting document generation
- no live API integration

## 10. Future Technical Enhancements

- backend database integration
- REST API layer
- role-based authentication
- advanced table filtering and search
- document detail pages
- print-ready invoice layouts
