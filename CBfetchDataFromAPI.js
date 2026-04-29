function fetchData(callback) {
  fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((response) => response.json())
    .then((data) => callback(data))
    .then((error) => console.log("Err".error));
}

function handle(data) {
  console.log("Fetched Data", data);
}

fetchData(handle);
