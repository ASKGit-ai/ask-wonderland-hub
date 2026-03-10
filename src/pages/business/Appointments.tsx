import { useState } from "react";
import { Calendar, Clock, User, Plus } from "lucide-react";
import { motion } from "framer-motion";

const mockAppointments = [
  { id: 1, customer: "Priya Sharma", service: "Hair Color", time: "10:00 AM", date: "Today", status: "confirmed" },
  { id: 2, customer: "Rahul Verma", service: "Consultation", time: "11:30 AM", date: "Today", status: "pending" },
  { id: 3, customer: "Anita Patel", service: "Spa Treatment", time: "2:00 PM", date: "Today", status: "confirmed" },
  { id: 4, customer: "Vikram Singh", service: "Gym Training", time: "4:00 PM", date: "Tomorrow", status: "confirmed" },
  { id: 5, customer: "Neha Gupta", service: "Dental Checkup", time: "10:30 AM", date: "Tomorrow", status: "pending" },
];

const timeSlots = ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM"];

export default function BusinessAppointments() {
  const [view, setView] = useState<"list" | "calendar">("list");

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Appointments</h1>
          <p className="text-sm text-muted-foreground">Manage your bookings and schedule</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity">
          <Plus className="h-4 w-4" />
          New Booking
        </button>
      </div>

      {/* View Toggle */}
      <div className="flex gap-1 rounded-lg bg-muted p-1 w-fit">
        <button onClick={() => setView("list")} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${view === "list" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}>
          List
        </button>
        <button onClick={() => setView("calendar")} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${view === "calendar" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}>
          Calendar
        </button>
      </div>

      {view === "list" ? (
        <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
          <div className="grid grid-cols-[1fr_1fr_auto_auto_auto] gap-4 px-5 py-3 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-wider">
            <span>Customer</span><span>Service</span><span>Date</span><span>Time</span><span>Status</span>
          </div>
          {mockAppointments.map((apt, i) => (
            <motion.div
              key={apt.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="grid grid-cols-[1fr_1fr_auto_auto_auto] gap-4 items-center px-5 py-4 border-b border-border last:border-0 hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold">
                  {apt.customer.split(" ").map(n => n[0]).join("")}
                </div>
                <span className="text-sm font-medium text-foreground">{apt.customer}</span>
              </div>
              <span className="text-sm text-muted-foreground">{apt.service}</span>
              <span className="text-sm text-muted-foreground">{apt.date}</span>
              <span className="text-sm text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" />{apt.time}</span>
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${apt.status === "confirmed" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                {apt.status}
              </span>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-card shadow-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4 font-display">Today&apos;s Slots</h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
            {timeSlots.map((slot) => {
              const booked = mockAppointments.some(a => a.time === slot && a.date === "Today");
              return (
                <button
                  key={slot}
                  disabled={booked}
                  className={`rounded-lg border px-3 py-2.5 text-sm transition-colors ${booked ? "border-border bg-muted text-muted-foreground cursor-not-allowed" : "border-primary/20 hover:bg-primary hover:text-primary-foreground hover:border-primary"}`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
