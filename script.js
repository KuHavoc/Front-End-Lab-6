const btn = document.getElementById('loadBtn');
const result = document.getElementById('result');

function renderLoading() {
  result.innerHTML = `<p class="hint">Завантаження...</p>`;
}

function renderError(message) {
  result.innerHTML = `<p class="error">Помилка: ${message}</p>`;
}

function renderUser(user) {
  const picture = user.picture?.large ?? '';
  const cell = user.cell ?? '—';
  const city = user.location?.city ?? '—';
  const email = user.email ?? '—';
  const lat = user.location?.coordinates?.latitude ?? '—';
  const lon = user.location?.coordinates?.longitude ?? '—';

  result.innerHTML = `
    <div class="card">
      <img class="avatar" src="${picture}" alt="User photo" />
      <div class="kv">
        <div class="row"><div class="label">Cell</div><div class="value">${cell}</div></div>
        <div class="row"><div class="label">City</div><div class="value">${city}</div></div>
        <div class="row"><div class="label">Email</div><div class="value">${email}</div></div>
        <div class="row"><div class="label">Coordinates</div><div class="value">${lat}, ${lon}</div></div>
      </div>
    </div>
  `;
}

function loadRandomUser() {
  btn.disabled = true;
  renderLoading();

  fetch('https://randomuser.me/api')
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((data) => {
      const user = data.results?.[0];
      if (!user) throw new Error('Немає results[0] у відповіді API');
      renderUser(user);
    })
    .catch((err) => renderError(err.message))
    .finally(() => {
      btn.disabled = false;
    });
}

btn.addEventListener('click', loadRandomUser);
