/***************************************************
 * DATA SOURCE
 * This array simulates messages coming from
 * your portfolio contact form.
 * In a real project, this data would come
 * from a backend (API, database, etc.).
 ***************************************************/
const messages = JSON.parse(localStorage.getItem("messages")) || [];
console.log(messages);
/***************************************************
 * DOM ELEMENTS
 * We select the HTML elements that we will
 * manipulate using JavaScript.
 ***************************************************/
const tBody = document.querySelector(".message-body");
const mobileContainer = document.getElementById("mobileMessages");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const darkToggle = document.getElementById("darkModeToggle");
const deleteBtn = document.querySelector(".delete-btn");


/***************************************************
 * RENDER FUNCTION
 * This function displays messages in:
 * 1) Desktop table
 * 2) Mobile cards
 * It receives a list of messages to display.
 ***************************************************/
function renderMessages(data) {
    console.log("in the renderMessages function ");
    // create existining table rows and mobile cards 
    tBody.innerHTML = "";
    mobileContainer.innerHTML = "";

    // loop through each message 
    data.forEach((msg, index) => {
        console.log(index);
        //-Create a Desktop Row- 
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
        // add the row to the table body 
        tBody.appendChild(row);
        console.log("add a row to the  table ");

        /*   -Mobile Card-   */
        const card = document.createElement("div");
        card.className = "mobile-card";
        card.innerHTML = `
            <h4>${msg.name}</h4>
            <p><strong>Email:</strong> ${msg.email}</p>
            <p>${msg.message}</p>
            <p><small>${msg.date}</small></p>
            <button class="action-btn read-btn" onclick="toggleRead(${index})">
                ${msg.read ? "Mark Unread" : "Mark Read"}
            </button>
            <button class="action-btn delete-btn" onclick="deleteMsg(${index})">
                Delete
            </button>
            `;

        //Add the card to the mobile container 
        mobileContainer.appendChild(card);
    });
}
/***************************************************
 * DELETE MESSAGE
 * Removes a message from the array using
 * its index, then refreshes the UI.
 ***************************************************/
function deleteMsg(i) {
    messages.splice(i, 1); // remove 1 element at index i 
    applyFilters(); // Re-render messages 
}

/***************************************************
 * TOGGLE READ STATUS
 * Switches a message between read/unread.
 ***************************************************/
function toggleRead(i) {
    messages[i].read = !messages[i].read;
    applyFilters();
}

/***************************************************
 * FILTER + SORT LOGIC
 * This function:
 * - Filters messages based on search input
 * - Sorts messages by date
 * - Sends the final list to renderMessages()
 ***************************************************/
function applyFilters() {
    console.log(" into applyFilters function");
    // create a copy of the messages array 
    let filtered = [...messages];

    console.log(filtered);
    /********* Search Filter  */

    const q = searchInput.value.toLowerCase();

    // Keep messages that match the search query 
    filtered = filtered.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q)
    );
    console.log("filtered messages with q : ", filtered);
    // date sort 
    filtered.sort((a, b) => {
        sortSelect.value ===
            'Newset first' ? new Date(b.date) - new Date(a.date)
            : new Date(a.date) - new Date(b.date);

    });

    // display filtered and sorted messages
    console.log("filtered messages : ", filtered);
    renderMessages(filtered);
}

/***************************************************
 * DARK MODE TOGGLE
 * Enables or disables dark mode and
 * saves user preference in localStorage.
 ***************************************************/
darkToggle.addEventListener("click", () => {

    //Toggle dark class on body 
    document.body.classList.toggle("dark");

    // save theme prefrence  
    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );
});

/***************************************************
 * RESTORE DARK MODE
 * When the page reloads, apply the saved theme.
 ***************************************************/
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

/***************************************************
 * EVENT LISTENERS
 * Automatically re-filter messages when
 * search input or sort option changes.
 ***************************************************/
searchInput.addEventListener("input", applyFilters);
sortSelect.addEventListener("change", applyFilters);

/***************************************************
 * INITIALIZATION
 * Render messages when the page loads.
 ***************************************************/
applyFilters();