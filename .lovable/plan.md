# Billing and Invoice Studio Upgrade

## Goal
Upgrade the existing Billing page using the strongest ideas from ASK Invoice Studio, while saving business profiles and invoices to Lovable Cloud instead of browser-only storage.

## Confirmed starting point
- The Billing page currently shows sample invoices and keeps new invoice and payment-status changes in component state.
- Company Profile edits are also held in component state rather than loaded and saved for the signed-in user.
- The app already has `company_profiles` and `invoices` tables, a database invoice-number generator, a GST/UPI invoice preview, PDF export, and WhatsApp/email share links.
- The uploaded studio adds a compact paper-style invoice preview, clear pre-issue checks, business branding, and a GST split based on supplier and customer states. Its own data is stored only in browser storage, so that storage approach will not be carried over.

## Build order
1. **Connect Billing to saved records.** Load the signed-in user's company profile and invoices from the existing tables. Save profile edits, create invoices with the database-generated invoice number, and persist status changes. Show loading, error, and first-invoice states rather than sample records. Keep queries scoped to the signed-in user and rely on the existing row-access policies.
2. **Complete the invoice details and tax preview.** Add customer place-of-supply/state to invoice entry and saved invoice data. Add it as a nullable field so existing invoices remain intact. Calculate and display CGST/SGST for same-state invoices and IGST for inter-state invoices using the existing company state and the customer state; keep the selected GST rate explicit and never infer a missing rate.
3. **Carry over the studio’s useful invoice experience.** Retain the current company logo URL, brand color, UPI QR, payment details, terms, PDF, WhatsApp, and email actions. Refine the preview into a clean paper-style invoice and add a pre-save checklist for required customer and line-item details. Keep status changes available after saving.
4. **Make the dashboard reflect saved invoices.** Calculate invoice count and paid, pending, and overdue totals from the user's saved invoice records. Derive overdue from an unpaid invoice past its due date; persist an explicit Paid/Pending change and its paid date where applicable.
5. **Verify the full flow.** Add focused tests for same-state and inter-state GST totals and invoice amount calculations. Exercise profile save/reload, invoice create/reload, payment-status persistence, owner-only visibility, QR rendering, and PDF download in the running app.

## Technical details
- Reuse `company_profiles` and `invoices`; do not create a second billing store or use browser storage for invoice records.
- Add only a nullable `customer_state` column to `invoices`; keep existing rows, access policies, and stored invoice fields compatible.
- Use the existing authenticated user and Supabase client with React Query loading/mutation states; invalidate the relevant billing queries after writes.
- Use the existing database invoice-number generator rather than constructing invoice numbers in the browser.
- Keep the existing UPI QR as a payment request and WhatsApp/email actions as share links. Do not claim gateway confirmation or automated message delivery.

## Not included
Razorpay subscription checkout, payment webhooks, automated reminders, bulk client imports, the uploaded demo’s localStorage behavior, or a new AI invoice parser.
