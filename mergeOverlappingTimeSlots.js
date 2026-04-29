const appointments = [
  { start: "09:00", end: "09:30" },
  { start: "9:15", end: "10:00" },
  { start: "10:30", end: "11:00" },
];

// Task

// Return merged time slots:

// O/P:
//[
//   { start: "09:00", end: "10:00" },
//   { start: "10:30", end: "11:00" }
// ]
function toMinutes(time) {
  const [hours, min] = time.split(":").map(Number);
  return hours * 60 + min;
}
function toMinutes(time) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function mergeAppointments(appointments) {
  if (appointments.length === 0) return [];

  // Step 1: Sort
  appointments.sort((a, b) => toMinutes(a.start) - toMinutes(b.start));

  const result = [appointments[0]];

  // Step 2: Merge
  for (let i = 1; i < appointments.length; i++) {
    const last = result[result.length - 1];
    const current = appointments[i];

    if (toMinutes(current.start) <= toMinutes(last.end)) {
      // Overlap → merge
      last.end =
        toMinutes(current.end) > toMinutes(last.end) ? current.end : last.end;
    } else {
      // No overlap → push new
      result.push(current);
    }
  }
  console.log(result);
  return result;
}
mergeAppointments(appointments);
