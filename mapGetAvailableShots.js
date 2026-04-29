// Available Time Slots API
// You are given:
// Existing booked appointments:
const appointments = [
  { start: "09:00", end: "09:30" },
  { start: "10:00", end: "10:30" },
];
// Doctor’s working hours:
const workingHours = {
  start: "09:00",
  end: "11:00",
};
// Slot duration:
const duration = 30; // minutes
// 🎯 Task: Write a function:
//function getAvailableSlots(appointments, workingHours, duration)
// 👉 Return all available slots:
// [
//   { start: "09:30", end: "10:00" },
//   { start: "10:30", end: "11:00" }
// ]
// ⚠️ Rules
// Slots must:
// Be within working hours
// Not overlap with existing appointments
// Assume:
// Time format = "HH:mm"
// Appointments may NOT be sorted
// Duration is fixed (e.g., 30 mins)

function toMinutes(time) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function toTime(minutes) {
  const h = String(Math.floor(minutes / 60)).padStart(2, "0");
  const m = String(minutes % 60).padStart(2, "0");
  return `${h}:${m}`;
}

function getAvailableSlots(appointments, workingHours, duration) {
  const result = [];

  const start = toMinutes(workingHours.start);
  const end = toMinutes(workingHours.end);

  // Convert + sort
  const sorted = appointments
    .map((a) => ({
      start: toMinutes(a.start),
      end: toMinutes(a.end),
    }))
    .sort((a, b) => a.start - b.start);

  let current = start;

  for (let appt of sorted) {
    // Check gap before this appointment
    while (current + duration <= appt.start) {
      result.push({
        start: toTime(current),
        end: toTime(current + duration),
      });
      current += duration;
    }

    // Move current pointer forward
    current = Math.max(current, appt.end);
  }

  // After last appointment
  while (current + duration <= end) {
    result.push({
      start: toTime(current),
      end: toTime(current + duration),
    });
    current += duration;
  }

  return result;
}
