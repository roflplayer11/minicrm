// Draws every client as a node on the orbit: active ones close, inactive ones on the outer ring

const RING_RADIUS = { inner: '23cqw', middle: '34cqw', outer: '45cqw' };
const INNER_LIMIT = 6;
const MIDDLE_LIMIT = 12;
const OUTER_LIMIT = 18;
const LABELS_LIMIT = 8; // with more clients, names show on hover only

function getInitials(name) {
    const words = name.split(/\s+/).filter(Boolean);
    return words.slice(0, 2).map(word => [...word][0].toUpperCase()).join('');
}

function placeOnRing(orbit, clients, radius, startAngle) {
    clients.forEach((client, index) => {
        const node = document.createElement('a');
        node.href = 'clients.html';
        node.classList.add('node', `node-${client.status}`);
        node.style.setProperty('--r', radius);
        node.style.setProperty('--a', `${startAngle + index * 360 / clients.length}deg`);
        node.setAttribute('aria-label', `${client.name}, ${STATUS_LABELS[client.status]}`);
        node.textContent = getInitials(client.name);

        const label = document.createElement('span');
        label.textContent = client.name.split(/\s+/)[0];
        node.append(label);

        orbit.append(node);
    });
}

function renderOrbit() {
    const clients = loadClients();
    const active = clients.filter(client => client.status === 'active');
    const inactive = clients.filter(client => client.status !== 'active');

    document.querySelector('#total-clients').textContent = clients.length;
    document.querySelector('#active-clients').textContent = `${active.length} active`;
    document.querySelector('#inactive-clients').textContent = `${inactive.length} inactive`;

    const orbit = document.querySelector('.orbit');
    orbit.classList.toggle('orbit-dense', clients.length > LABELS_LIMIT);
    placeOnRing(orbit, active.slice(0, INNER_LIMIT), RING_RADIUS.inner, -58);
    placeOnRing(orbit, active.slice(INNER_LIMIT, INNER_LIMIT + MIDDLE_LIMIT), RING_RADIUS.middle, -75);
    placeOnRing(orbit, inactive.slice(0, OUTER_LIMIT), RING_RADIUS.outer, -140);
}

renderOrbit();
