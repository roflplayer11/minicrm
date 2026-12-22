function saveClients() {
    localStorage.setItem('clients', JSON.stringify(clients));
}

let clients = loadClients();

function renderClients() {
    const tbody = document.querySelector('.clients-table tbody');
    tbody.replaceChildren();

    if (clients.length === 0) {
        const cell = document.createElement('td');
        cell.colSpan = 4;
        cell.classList.add('empty');
        cell.textContent = 'No clients yet. Add the first one with the form.';
        const row = document.createElement('tr');
        row.append(cell);
        tbody.append(row);
    }

    for (const client of clients) {
        const row = document.createElement('tr');
        const nameCell = document.createElement('td');
        nameCell.classList.add('client-name');
        nameCell.textContent = client.name;
        row.append(nameCell);

        const emailCell = document.createElement('td');
        emailCell.classList.add('client-email');
        emailCell.textContent = client.email;
        row.append(emailCell);

        const statusCell = document.createElement('td');
        const badge = document.createElement('span');
        badge.classList.add('status', `status-${client.status}`);
        badge.textContent = STATUS_LABELS[client.status];
        statusCell.append(badge);
        row.append(statusCell);

        const deleteCell = document.createElement('td');
        const deleteButton = document.createElement('button');
        deleteButton.classList.add('button-quiet');
        deleteButton.textContent = 'Delete';
        deleteButton.setAttribute('aria-label', `Delete ${client.name}`);
        deleteButton.addEventListener('click', () => {
            clients = clients.filter(item => item.id !== client.id);
            saveClients();
            renderClients();
        });
        deleteCell.append(deleteButton);
        row.append(deleteCell);

        tbody.append(row);
    }
}
renderClients();

const form = document.querySelector('form');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.querySelector('#client-name').value.trim();
    const email = document.querySelector('#client-email').value.trim();
    const status = document.querySelector('#client-status').value;

    const newClient = {id: Date.now(), name, email, status};

    clients.push(newClient);
    saveClients();
    renderClients();
    form.reset();
});