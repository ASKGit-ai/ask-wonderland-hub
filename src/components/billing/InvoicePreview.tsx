import { QRCodeSVG } from "qrcode.react";
import type { CompanyProfile } from "./CompanyProfileForm";

export interface InvoiceItem {
  name: string;
  quantity: number;
  price: number;
  gst: number;
  total: number;
}

export interface InvoiceData {
  id?: string;
  invoice_number: string;
  invoice_date: string;
  due_date: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  customer_gst: string;
  customer_address: string;
  items: InvoiceItem[];
  subtotal: number;
  gst_rate: number;
  gst_amount: number;
  discount: number;
  total: number;
  notes: string;
  status: string;
}

interface Props {
  invoice: InvoiceData;
  company: CompanyProfile;
}

export function InvoicePreview({ invoice, company }: Props) {
  const themeColor = company.theme_color || "#4F46E5";
  const upiLink = company.upi_id
    ? `upi://pay?pa=${company.upi_id}&pn=${encodeURIComponent(company.company_name)}&am=${invoice.total}&cu=INR&tn=${encodeURIComponent("Invoice " + invoice.invoice_number)}`
    : "";

  return (
    <div id="invoice-preview" className="bg-white text-gray-900 p-8 max-w-[800px] mx-auto rounded-lg" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
      {/* Header */}
      <div className="flex justify-between items-start mb-8 pb-6" style={{ borderBottom: `3px solid ${themeColor}` }}>
        <div className="flex items-center gap-4">
          {company.logo_url ? (
            <img src={company.logo_url} alt="Logo" className="h-16 w-16 object-contain rounded-lg" />
          ) : (
            <div className="h-16 w-16 rounded-lg flex items-center justify-center text-white font-bold text-xl" style={{ backgroundColor: themeColor }}>
              {company.company_name?.slice(0, 2).toUpperCase() || "CO"}
            </div>
          )}
          <div>
            <h1 className="text-2xl font-bold" style={{ color: themeColor }}>{company.company_name || "Your Company"}</h1>
            {company.gst_number && <p className="text-xs text-gray-500">GSTIN: {company.gst_number}</p>}
          </div>
        </div>
        <div className="text-right">
          <h2 className="text-3xl font-bold tracking-tight" style={{ color: themeColor }}>INVOICE</h2>
          <p className="text-sm text-gray-600 mt-1">#{invoice.invoice_number || "INV-XXXXXXXX"}</p>
        </div>
      </div>

      {/* Company & Customer Info */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">From</p>
          <p className="font-semibold text-sm">{company.company_name}</p>
          {company.address && <p className="text-sm text-gray-600">{company.address}</p>}
          {(company.city || company.state) && (
            <p className="text-sm text-gray-600">{[company.city, company.state, company.pincode].filter(Boolean).join(", ")}</p>
          )}
          {company.phone && <p className="text-sm text-gray-600">Ph: {company.phone}</p>}
          {company.email && <p className="text-sm text-gray-600">{company.email}</p>}
        </div>
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Bill To</p>
          <p className="font-semibold text-sm">{invoice.customer_name || "Customer Name"}</p>
          {invoice.customer_gst && <p className="text-sm text-gray-600">GSTIN: {invoice.customer_gst}</p>}
          {invoice.customer_address && <p className="text-sm text-gray-600">{invoice.customer_address}</p>}
          {invoice.customer_phone && <p className="text-sm text-gray-600">Ph: {invoice.customer_phone}</p>}
          {invoice.customer_email && <p className="text-sm text-gray-600">{invoice.customer_email}</p>}
        </div>
      </div>

      {/* Dates */}
      <div className="flex gap-6 mb-6">
        <div className="rounded-lg px-4 py-2" style={{ backgroundColor: `${themeColor}10` }}>
          <p className="text-xs text-gray-500">Invoice Date</p>
          <p className="text-sm font-semibold">{invoice.invoice_date || new Date().toLocaleDateString("en-IN")}</p>
        </div>
        {invoice.due_date && (
          <div className="rounded-lg px-4 py-2" style={{ backgroundColor: `${themeColor}10` }}>
            <p className="text-xs text-gray-500">Due Date</p>
            <p className="text-sm font-semibold">{invoice.due_date}</p>
          </div>
        )}
        <div className="rounded-lg px-4 py-2 ml-auto">
          <p className="text-xs text-gray-500">Status</p>
          <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold uppercase ${
            invoice.status === "paid" ? "bg-emerald-100 text-emerald-700" :
            invoice.status === "overdue" ? "bg-red-100 text-red-700" :
            "bg-amber-100 text-amber-700"
          }`}>
            {invoice.status}
          </span>
        </div>
      </div>

      {/* Items Table */}
      <table className="w-full mb-6">
        <thead>
          <tr style={{ backgroundColor: themeColor }}>
            <th className="text-left text-white text-xs font-semibold py-3 px-4 rounded-tl-lg">#</th>
            <th className="text-left text-white text-xs font-semibold py-3 px-4">Item / Service</th>
            <th className="text-center text-white text-xs font-semibold py-3 px-4">Qty</th>
            <th className="text-right text-white text-xs font-semibold py-3 px-4">Price</th>
            <th className="text-right text-white text-xs font-semibold py-3 px-4">GST</th>
            <th className="text-right text-white text-xs font-semibold py-3 px-4 rounded-tr-lg">Total</th>
          </tr>
        </thead>
        <tbody>
          {(invoice.items.length > 0 ? invoice.items : [{ name: "Sample Item", quantity: 1, price: 0, gst: 0, total: 0 }]).map((item, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
              <td className="py-3 px-4 text-sm text-gray-500">{i + 1}</td>
              <td className="py-3 px-4 text-sm font-medium">{item.name}</td>
              <td className="py-3 px-4 text-sm text-center">{item.quantity}</td>
              <td className="py-3 px-4 text-sm text-right">₹{item.price.toLocaleString("en-IN")}</td>
              <td className="py-3 px-4 text-sm text-right">₹{item.gst.toLocaleString("en-IN")}</td>
              <td className="py-3 px-4 text-sm text-right font-semibold">₹{item.total.toLocaleString("en-IN")}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Summary */}
      <div className="flex justify-between items-end mb-8">
        {/* QR Code */}
        <div className="flex flex-col items-center">
          {upiLink ? (
            <>
              <QRCodeSVG value={upiLink} size={120} level="M" includeMargin />
              <p className="text-xs text-gray-500 mt-2 font-semibold">Scan to Pay</p>
              <p className="text-xs text-gray-400">{company.upi_id}</p>
            </>
          ) : (
            <div className="w-[120px] h-[120px] border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
              <p className="text-xs text-gray-400 text-center px-2">Add UPI ID for QR</p>
            </div>
          )}
        </div>

        {/* Totals */}
        <div className="w-64 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Subtotal</span>
            <span>₹{invoice.subtotal.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">GST ({invoice.gst_rate}%)</span>
            <span>₹{invoice.gst_amount.toLocaleString("en-IN")}</span>
          </div>
          {invoice.discount > 0 && (
            <div className="flex justify-between text-sm text-emerald-600">
              <span>Discount</span>
              <span>-₹{invoice.discount.toLocaleString("en-IN")}</span>
            </div>
          )}
          <div className="flex justify-between text-base font-bold pt-2 border-t-2" style={{ borderColor: themeColor }}>
            <span>Total</span>
            <span style={{ color: themeColor }}>₹{invoice.total.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>

      {/* Bank Details */}
      {(company.bank_name || company.bank_account) && (
        <div className="rounded-lg p-4 mb-6" style={{ backgroundColor: `${themeColor}08` }}>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Bank Details</p>
          <div className="grid grid-cols-3 gap-2 text-sm">
            {company.bank_name && <div><span className="text-gray-500">Bank:</span> {company.bank_name}</div>}
            {company.bank_account && <div><span className="text-gray-500">A/C:</span> {company.bank_account}</div>}
            {company.bank_ifsc && <div><span className="text-gray-500">IFSC:</span> {company.bank_ifsc}</div>}
          </div>
        </div>
      )}

      {/* Notes & Terms */}
      {(invoice.notes || company.terms_and_conditions) && (
        <div className="border-t border-gray-200 pt-4 space-y-3">
          {invoice.notes && (
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Notes</p>
              <p className="text-sm text-gray-600">{invoice.notes}</p>
            </div>
          )}
          {company.terms_and_conditions && (
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Terms & Conditions</p>
              <p className="text-sm text-gray-500 whitespace-pre-line">{company.terms_and_conditions}</p>
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="mt-8 pt-4 border-t-2 text-center" style={{ borderColor: themeColor }}>
        <p className="text-xs text-gray-400">Thank you for your business!</p>
        {company.website && <p className="text-xs text-gray-400">{company.website}</p>}
      </div>
    </div>
  );
}
