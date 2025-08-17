let contacts = [
    { id: 1, name: "Thomas", phoneNumber: "6374137060" }
];

function renderContacts(list) {
    const ul = document.getElementById('contactList');
    ul.innerHTML = "";

    list.forEach(function (contact, index) {
        ul.innerHTML += `
            <li>
                <span>
                    ${contact.name} - ${contact.phoneNumber}
                </span>
                <div>
                    <button onclick="editContact(${index})">Edit</button>
                    <button onclick="deleteContact(${index})">Delete</button>
                </div>
            </li>
        `;
    });
}

function addContact() {
    const name = document.getElementById('name').value.trim();
    const phoneNumber = document.getElementById('phoneNumber').value.trim();

    if (!name || !phoneNumber) {
        alert("Please enter name and phone number");
        return;
    }

    contacts.push({ id: Date.now(), name, phoneNumber });
    renderContacts(contacts);

    document.getElementById('name').value = '';
    document.getElementById('phoneNumber').value = '';
}

function editContact(index) {
    const contact = contacts[index];
    const newName = prompt("Edit name", contact.name);
    const newPhoneNumber = prompt("Edit phone number", contact.phoneNumber);

    if (newName && newPhoneNumber) {
        contacts[index] = { ...contact, name: newName, phoneNumber: newPhoneNumber };
        renderContacts(contacts);
    }
}

function deleteContact(index) {
    if (confirm("Are you sure you want to delete this contact?")) {
        contacts.splice(index, 1);
        renderContacts(contacts);
    }
}

function searchContact() {
    const query = document.getElementById('search').value.toLowerCase();
    const filtered = contacts.filter(function (c) {
        return c.name.toLowerCase().includes(query) || c.phoneNumber.includes(query);
    });
    renderContacts(filtered);
}

// Initial render
renderContacts(contacts);
