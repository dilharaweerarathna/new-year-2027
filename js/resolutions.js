// Resolution manager: goals are saved locally in this browser.
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('resolution-form');
  const input = document.getElementById('resolution-input');
  const list = document.getElementById('resolution-list');
  const STORAGE_KEY = 'marvexNewYear2027Goals';
  let goals = [];

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(saved)) goals = saved.filter(item => typeof item === 'string');
  } catch (error) {
    goals = [];
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(goals)); }
    catch (error) { console.warn('Could not save goals in LocalStorage.', error); }
  }
  function render() {
    list.replaceChildren();
    if (!goals.length) {
      const empty = document.createElement('p');
      empty.className = 'empty-goals';
      empty.textContent = 'Your goals will appear here. Add your first 2027 resolution above.';
      list.appendChild(empty);
      return;
    }
    goals.forEach((goal, index) => {
      const card = document.createElement('div');
      card.className = 'goal-card';
      const text = document.createElement('span');
      text.textContent = '✦  ' + goal;
      const remove = document.createElement('button');
      remove.className = 'delete-goal';
      remove.type = 'button';
      remove.textContent = '×';
      remove.setAttribute('aria-label', 'Remove goal: ' + goal);
      remove.addEventListener('click', () => {
        goals.splice(index, 1); save(); render();
      });
      card.append(text, remove);
      list.appendChild(card);
    });
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) {
      input.setCustomValidity('Please enter a goal before adding it.');
      input.reportValidity();
      input.addEventListener('input', () => input.setCustomValidity(''), {once: true});
      return;
    }
    goals.push(value);
    save(); render();
    input.value = ''; input.focus();
  });
  render();
});
