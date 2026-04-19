let data = JSON.parse(localStorage.getItem("groceryPro")) || [];

function save() {
  localStorage.setItem("groceryPro", JSON.stringify(data));
}

const nameInput = document.getElementById("name");
const qtyInput = document.getElementById("qty");
const unitSelect = document.getElementById("unit");
const priceInput = document.getElementById("price");

function addItem() {
  const name = nameInput.value.trim();
  const qty = qtyInput.value;
  const unit = unitSelect.value;
  const price = priceInput.value || 0;

  if (!name || !qty) {
    alert("Enter item & quantity");
    return;
  }

  data.push({
    name,
    qty,
    unit,
    price: Number(price),
    done: false
  });

  save();
  render();

  nameInput.value = "";
  qtyInput.value = "";
  priceInput.value = "";
}

function render() {
  const list = document.getElementById("list");
  const search = document.getElementById("search").value.toLowerCase();

  list.innerHTML = "";

  let total = 0;

  data
    .filter(i => i.name.toLowerCase().includes(search))
    .forEach((item, i) => {

      total += item.price * item.qty;

      const div = document.createElement("div");
      div.className = "item";

      const left = document.createElement("div");
      left.className = "left";

      const check = document.createElement("input");
      check.type = "checkbox";
      check.checked = item.done;

      check.onchange = () => {
        item.done = !item.done;
        save();
        render();
      };

      const text = document.createElement("span");
      text.innerText = `${item.name} - ${item.qty}${item.unit} (₹${item.price})`;
      if (item.done) text.classList.add("done");

      left.append(check, text);

      const actions = document.createElement("div");

      const edit = document.createElement("button");
      edit.innerText = "✏️";
      edit.onclick = () => {
        const n = prompt("Name:", item.name);
        const q = prompt("Qty:", item.qty);
        const p = prompt("Price:", item.price);

        if (n && q) {
          item.name = n;
          item.qty = q;
          item.price = Number(p);
          save();
          render();
        }
      };

      const del = document.createElement("button");
      del.innerText = "🗑️";
      del.onclick = () => {
        data.splice(i, 1);
        save();
        render();
      };

      actions.append(edit, del);

      div.append(left, actions);
      list.appendChild(div);
    });

  document.getElementById("count").innerText = `🧾 Items: ${data.length}`;
  document.getElementById("total").innerText = `💰 Total: ₹${total}`;
}

function clearAll() {
  if (confirm("Clear all?")) {
    data = [];
    save();
    render();
  }
}

render();