import AdminLayout from "../../Layouts/AdminLayout";
import InvoicePrint from "./components/InvoicePrint";
import "./invoice-print.css";

export default function View() {
  return (
    <InvoicePrint invoice={{
      id: 1,
      invoice_no: "INV-2026-0001",
      invoice_date: "2026-11-20",
      due_date: "2026-11-30",
      status: "Unpaid",

      company: {
        name: "Ophir IT Solution",
        address: "No. 123, Yangon, Myanmar",
        phone: "09-123456789",
        email: "info@ophir.com",
        website: "www.ophir.com",
      },

      customer: {
        name: "ABC Trading Co., Ltd.",
        contact_person: "Aung Aung",
        phone: "09-987654321",
        email: "abc@example.com",
        address: "Sanchaung Township, Yangon",
      },

      items: [
        {
          id: 1,
          name: "HR Management System",
          description: "Annual subscription",
          quantity: 1,
          price: 250000,
          discount: 0,
          total: 250000,
        },
        {
          id: 2,
          name: "Inventory Management",
          description: "Annual subscription",
          quantity: 1,
          price: 180000,
          discount: 10000,
          total: 170000,
        },
        {
          id: 3,
          name: "Installation & Setup",
          description: "One-time service",
          quantity: 1,
          price: 50000,
          discount: 0,
          total: 50000,
        },
      ],

      subtotal: 480000,
      discount: 10000,
      tax_rate: 0,
      tax_amount: 0,
      total: 470000,
      paid_amount: 200000,
      balance_due: 270000,

      notes: "Thank you for your business.",

      payment: {
        method: "Bank Transfer",
        account_name: "Ophir IT Solution",
        account_number: "1234567890",
        bank_name: "KBZ Bank",
      },
    }} />
  )
}

View.layout = (page) => <AdminLayout>{page}</AdminLayout>