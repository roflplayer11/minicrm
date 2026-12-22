// Client data shared by the Clients page and the Dashboard

const DEFAULT_CLIENTS = [
    {id: 1, name: 'Anna Lee', email: 'anna@example.com', status: 'active'},
    {id: 2, name: 'Alexander Born', email: 'alexander@example.com', status: 'active'},
    {id: 3, name: 'Morgan Freeman', email: 'morgan@example.com', status: 'inactive'},
];

const STATUS_LABELS = { active: "Active", inactive: "Inactive" };

function loadClients() {
    const saved = localStorage.getItem('clients');
    return saved ? JSON.parse(saved) : DEFAULT_CLIENTS;
}
