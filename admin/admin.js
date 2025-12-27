const messages = JSON.parse(localStorage.getItem("messages")) || [];
const tBody = document.querySelector(".message-body");
const mobileContainer = document.getElementById("mobileMessages");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const darkToggle = document.getElementById("darkModeToggle");

// Render 
function renderMessages(data) {
    tBody.innerHTML = "";
    mobileContainer.innerHTML = "";

    data.forEach((msg, index) => {
        // Create a Desktop Row 
        const row = document.createElement("tr");
        row.innerHTML = `
                <td>
                    <span class="status ${msg.read ? "read" : "unread"}">
                    ${msg.read ? "Read" : "Unread"}
                        </span>
                </td>
                <td>${msg.name}</td>
                <td>${msg.email}</td>
                <td>${msg.message}</td>
                <td>${msg.date}</td>
                <td>
                    <button class="action-btn read-btn" onclick="toggleRead(${index})">
                    Mark ${msg.read ? "Unread" : "Read"}
                    </button>
                    <button class="action-btn delete-btn" onclick="deleteMsg(${index})">
                    Delete
                    </button>
                </td>
        `;
        tBody.appendChild(row);
        

    });


}


