// Calls your Flask API and returns { ok, status, data }. It never throws, so one place handles every error.
async function api(method, url, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return { ok: false, status: 0, data: { error: "Cannot reach the server. Is it running?" } };
  }
}

// Picks a readable message from an error reply such as {"error": "..."} or {"errors": {"name": "..."}}.
function errorText(data) {
  if (data && typeof data.error === "string") return data.error;
  if (data && data.errors && typeof data.errors === "object") return Object.values(data.errors).join(" ");
  return "Something went wrong. Please try again.";
}

// Coffee metadata matching coffees.json and static/icons.
const COFFEE_META = {
  "Filter Kaapi": {
    description: "South Indian coffee with chicory, brewed in a steel filter and mixed with hot milk.",
    icon: "/static/icons/filter-kaapi.svg",
  },
  "Espresso": {
    description: "A small, strong shot made by pushing hot water through finely ground coffee.",
    icon: "/static/icons/espresso.svg",
  },
  "Cappuccino": {
    description: "Espresso with steamed milk and a thick layer of milk foam.",
    icon: "/static/icons/cappuccino.svg",
  },
  "Cold Brew": {
    description: "Coffee steeped in cold water for many hours: smooth and less bitter.",
    icon: "/static/icons/cold-brew.svg",
  },
  "Cafe Mocha": {
    description: "Espresso, chocolate and steamed milk.",
    icon: "/static/icons/cafe-mocha.svg",
  },
  "Iced Latte": {
    description: "Espresso and cold milk over ice.",
    icon: "/static/icons/iced-latte.svg",
  },
};

const list = document.getElementById("items");
const message = document.getElementById("message");
let items = [];

function showError(text) {
  message.textContent = text;
  message.className = "error";
}

function clearMessage() {
  message.textContent = "";
  message.className = "";
}

function render() {
  const sorted = [...items].sort((a, b) => b.votes - a.votes || a.name.localeCompare(b.name));
  list.replaceChildren();
  sorted.forEach((item, index) => {
    const li = document.createElement("li");
    if (index === 0 && item.votes > 0) {
      li.className = "leader";
    }

    const meta = COFFEE_META[item.name];
    if (meta && meta.icon) {
      const img = document.createElement("img");
      img.src = meta.icon;
      img.alt = "";
      li.appendChild(img);
    }

    const nameBox = document.createElement("div");
    nameBox.className = "name";
    const title = document.createElement("span");
    title.textContent = item.name;
    nameBox.appendChild(title);
    if (meta && meta.description) {
      const desc = document.createElement("small");
      desc.textContent = meta.description;
      nameBox.appendChild(desc);
    }
    li.appendChild(nameBox);

    const votes = document.createElement("span");
    votes.className = "votes";
    votes.textContent = `${item.votes} ${item.votes === 1 ? "vote" : "votes"}`;
    li.appendChild(votes);

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Vote";
    button.addEventListener("click", () => vote(item.id));
    li.appendChild(button);

    list.appendChild(li);
  });
}

async function loadItems() {
  const result = await api("GET", "/items");
  if (!result.ok) {
    showError(errorText(result.data));
    return;
  }
  clearMessage();
  items = result.data;
  render();
}

async function vote(id) {
  const result = await api("POST", `/items/${id}/vote`);
  if (!result.ok) {
    showError(errorText(result.data));
    return;
  }
  clearMessage();
  const idx = items.findIndex((item) => item.id === id);
  if (idx !== -1) {
    items[idx] = result.data;
  } else {
    items.push(result.data);
  }
  render();
}

loadItems();
