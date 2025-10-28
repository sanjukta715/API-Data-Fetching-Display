document.getElementById("fetchBtn").addEventListener("click", fetchUserData);

function fetchUserData() {
  const userList = document.getElementById("userList");
  userList.innerHTML = "<p>Loading data...</p>";

  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then(data => {
      userList.innerHTML = ""; 
      
      data.slice(0, 5).forEach(user => {
        const card = document.createElement("div");
        card.className = "user-card";

        card.innerHTML = `
          <h3>${user.name}</h3>
          <p><strong>Username:</strong> ${user.username}</p>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>City:</strong> ${user.address.city}</p>
          <p><strong>Company:</strong> ${user.company.name}</p>
        `;

        userList.appendChild(card);
      });
    })
    .catch(error => {
      userList.innerHTML = `<p style="color:red;">Error fetching data: ${error.message}</p>`;
    });
}
