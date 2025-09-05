const display = document.getElementById("display");
const keys = document.querySelector(".keys");

function focusDisplay() { display.focus(); }
focusDisplay();

function append(val) {
  const ops = "+-*/%";
  const last = display.value.slice(-1);
  if (ops.includes(val) && ops.includes(last)) {
    display.value = display.value.slice(0, -1) + val;
  } else {
    display.value += val;
  }
  focusDisplay();
}

function clearAll() {
  display.value = "";
  focusDisplay();
}

function delOne() {
  display.value = display.value.slice(0, -1);
  focusDisplay();
}

function compute() {
  try {
    let expr = display.value;
    if (!expr) return;
    const out = eval(expr);
    display.value = (out === undefined || isNaN(out)) ? "Error" : out;
  } catch (e) {
    display.value = "Error";
  }
  focusDisplay();
}

keys.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const val = btn.dataset.value;
  const action = btn.dataset.action;

  if (val !== undefined) append(val);
  else if (action === "clear") clearAll();
  else if (action === "delete") delOne();
  else if (action === "equals") compute();
});

document.addEventListener("keydown", (e) => {
  const k = e.key;

  if (/^[0-9.+\-*/%()]$/.test(k)) {
    append(k);
    e.preventDefault();
  } else if (k === "Enter" || k === "=") {
    compute();
    e.preventDefault();
  } else if (k === "Backspace") {
    delOne();
    e.preventDefault();
  } else if (k.toLowerCase() === "c") {
    clearAll();
    e.preventDefault();
  }
});

display.addEventListener("focus", () => {
  const v = display.value;
  display.value = "";
  display.value = v;
});
