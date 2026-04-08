async function search() {
  const q = document.getElementById("search").value;
  const category = document.getElementById("category").value;
  const minPrice = document.getElementById("minPrice").value;
  const maxPrice = document.getElementById("maxPrice").value;

  let url = `http://localhost:5000/search?q=${q}&category=${category}&minPrice=${minPrice}&maxPrice=${maxPrice}`;

  const res = await fetch(url);
  const data = await res.json();

  const resultDiv = document.getElementById("results");
  resultDiv.innerHTML = "";

  if (data.length === 0) {
    resultDiv.innerHTML = "<p>No results found</p>";
    return;
  }

  data.forEach(item => {
    resultDiv.innerHTML += `
      <div>
        <h4>${item.productName}</h4>
        <p>${item.category} - ₹${item.price}</p>
      </div>
    `;
  });
}