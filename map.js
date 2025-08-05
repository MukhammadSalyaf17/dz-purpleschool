"use strict";

const names = [
  { id: 1, name: "Вася" },
  { id: 2, name: "Петя" },
  { id: 1, name: "Вася" },
];

const setIds = new Set();
const setNames = new Set();

for (const el of names) {
  if (!setIds.has(el.id)) {
    setIds.add(el.id);
    setNames.add(el);
  }
}
