// You are given an async function:
// function fetchAppointments() {
//   // Simulates API call (may fail randomly)
// }
// Task:
// Write a function:
// async function fetchWithRetry(retries, delay)

// That:
// Calls fetchAppointments()
// If it fails → retry up to retries times
// Wait delay ms between retries
// If all retries fail → throw error
// Eg; await fetchWithRetry(3, 1000);

function fetchAppointments() {
  return new Promise((resolve, reject) => {
    const success = Math.random() > 0.5;

    if (success) {
      resolve("Appointments fetched");
    } else {
      reject(new Error("Operation failed"));
    }
  });
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(retries, delay) {
  try {
    const res = await fetchAppointments();
    return res;
  } catch (err) {
    if (retries === 0) {
      throw err;
    }

    console.log("Retrying... attempts left:", retries);

    await wait(delay);
    return fetchWithRetry(retries - 1, delay);
  }
}

// 👇 THIS is what you should call
fetchWithRetry(3, 1000)
  .then((res) => console.log("Success:", res))
  .catch((err) => console.log("Final Error:", err.message));
