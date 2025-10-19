fetch('data.json')
.then(r => r.json())
.then(data => {
  const tbody = document.querySelector('#materials-table tbody');
  tbody.innerHTML = '';
  data.forEach(item => {
    const tr = document.createElement('tr');
    const tdMat = document.createElement('td'); tdMat.textContent = item.material;
    const tdPrice = document.createElement('td'); tdPrice.textContent = item.price + ' $/m²'; tdPrice.classList.add('price');
    tr.appendChild(tdMat); tr.appendChild(tdPrice);
    tbody.appendChild(tr);
  });
})
.catch(err => {
  console.error('Cannot load data.json', err);
  const tbody = document.querySelector('#materials-table tbody');
  tbody.innerHTML = '<tr><td colspan="2">تعذر تحميل قائمة المواد. افتحي ملف data.json للتعديل.</td></tr>';
});