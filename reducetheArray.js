const appointments = [
  { doctorId: 1, patientName: "A" },
  { doctorId: 2, patientName: "B" },
  { doctorId: 1, patientName: "C" },
];

// Task : Write a function that returns an object grouped by doctorId, where each doctor has:

// Total number of patients (count)
// List of patient names (patients)
// Expected O/P:
// {
//   1: { count: 2, patients: ["A", "C"] },
//   2: { count: 1, patients: ["B"] }
// }

const result = (appointments) => {
  return appointments.reduce((acc, { doctorId, patientName }) => {
    if (!acc[doctorId]) acc[doctorId] = { count: 0, patients: [] };

    acc[doctorId].count += 1;
    acc[doctorId].patients.push(patientName);

    return acc;
  }, {});
};

console.log(result(appointments));
