# Order-to-Cash (O2C) End-to-End Sales Cycle Implementation Using SAP SD

## Title Page

**Project Title:** Order-to-Cash (O2C) End-to-End Sales Cycle Implementation Using SAP SD for a Fictitious Trading Company  
**Student Name:** [Enter Your Name]  
**Roll Number:** [Enter Roll Number]  
**Batch/Program:** [Enter Batch or Program]  
**Submission Date:** [Enter Date]  
**Company Name:** KIIT Trading Pvt. Ltd.  
**Application Name:** KIIT Trading O2C Working System

---

## 1. Problem Statement

In many trading businesses, manual sales processing is slow and error-prone. Order entry, delivery follow-up, invoice generation, and payment tracking are often managed separately, causing delays, stock issues, and weak coordination between sales and finance teams.

This project solves that problem by demonstrating the complete **Order-to-Cash (O2C)** cycle in SAP SD for a fictitious company named **KIIT Trading Pvt. Ltd.** It also includes a multi-page working system that presents the same process in an enterprise-style interface for project demonstration and submission.

---

## 2. Company Setup

- Company Code: `KTPL`
- Company Name: `KIIT Trading Pvt. Ltd.`
- Country: `India`
- Currency: `INR`
- Fiscal Year: `April to March`
- Sales Organization: `1000`
- Distribution Channel: `10`
- Division: `00`
- Plant: `KP01`
- Storage Location: `SL01`

---

## 3. Business Scenario

Customer **ABC Enterprises** places an order for **LAPTOP-001**. The company creates a sales order, processes delivery, posts goods issue, generates billing, receives payment, and clears the customer account through FI integration.

**Process Flow:**  
Inquiry -> Quotation -> Sales Order -> Delivery -> PGI -> Billing -> Payment Receipt -> Account Cleared

---

## 4. Solution and Features

### A. Enterprise Structure

- Company Code configured using `OX02`
- Sales Organization defined using `OVX5`
- Sales Organization assigned using `OVX3`
- Distribution Channel, Division, Plant, and Storage Location maintained

### B. Master Data

- Customer Master created in `XD01`
- Material Master created in `MM01`
- Pricing Condition maintained in `VK11`

### C. Sales Process

- Sales Order created in `VA01`
- Sales Order displayed in `VA03`
- Order Type: `OR`
- Material: `LAPTOP-001`
- Quantity: `10`
- Price: `INR 50,000` per unit

### D. Delivery

- Outbound Delivery created in `VL01N`
- Picking quantity assigned
- PGI posted

### E. Billing

- Billing document created in `VF01`
- Billing document displayed in `VF03`

### F. Payment and Accounting

- Incoming payment posted in `F-28`
- Open items cleared in `F-32`
- Customer line items viewed in `FBL5N`

### G. Working System Features

- SAP-style multi-page interface
- Overview dashboard
- Enterprise Structure page
- Master Data page
- Sales Orders page
- Delivery page
- Billing page
- Accounting page
- KPI monitoring and activity feed
- local data persistence and testable workflow logic

---

## 5. Screenshots

Attach screenshots of:

- SAP transaction steps (`OX02`, `OVX5`, `XD01`, `MM01`, `VK11`, `VA01`, `VL01N`, `VF01`, `F-28`)
- Overview page
- Enterprise Structure page
- Master Data page
- Sales Orders page
- Delivery page
- Billing page
- Accounting page

---

## 6. Tech Stack

- SAP SD concepts
- SAP FI integration concepts
- Node.js
- HTML
- CSS
- JavaScript
- Browser `localStorage`

---

## 7. Unique Points

- Complete end-to-end O2C cycle
- Integration of sales, delivery, billing, and finance
- Multi-page enterprise-style working system
- Suitable for demo, project evaluation, and viva explanation

---

## 8. Future Improvements

- login and role-based access
- database integration
- real backend services
- invoice print layouts
- search and filters
- credit management and returns process

---

## 9. Conclusion

This project successfully demonstrates the SAP SD Order-to-Cash cycle for KIIT Trading Pvt. Ltd. It covers enterprise structure, master data, sales order processing, delivery, billing, and payment clearing. The supporting multi-page working system gives the project a practical and professional presentation format suitable for final capstone submission.
