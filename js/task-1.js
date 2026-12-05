'use strict';
const item = document.querySelectorAll('.item');
console.log('Number of categories: ', item.length);

for (const i of item) {
  const title = i.querySelector('h2').textContent;
  console.log(`Category: ${title}`);
  const el = i.querySelectorAll('li');
  console.log(`Elements: ${el.length}`);
}
