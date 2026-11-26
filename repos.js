// Loads public repositories for the user from the GitHub API and renders
// them as cards. New repos show up automatically, no site update needed.
(function () {
  var USER = 'Buni42';
  var list = document.getElementById('repo-list');

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function showStatus(message) {
    list.innerHTML = '';
    list.appendChild(el('div', 'repo-status', message));
  }

  function renderCard(repo) {
    var card = el('a', 'repo-card');
    card.href = repo.html_url;
    card.target = '_blank';
    card.rel = 'noopener';

    card.appendChild(el('h3', 'repo-name', repo.name));

    if (repo.description) {
      card.appendChild(el('div', 'repo-desc', repo.description));
    }

    var meta = el('div', 'repo-meta');
    if (repo.language) meta.appendChild(el('span', null, repo.language));
    if (repo.stargazers_count) meta.appendChild(el('span', null, '★ ' + repo.stargazers_count));
    if (repo.fork) meta.appendChild(el('span', null, 'fork'));
    if (meta.childNodes.length) card.appendChild(meta);

    return card;
  }

  fetch('https://api.github.com/users/' + USER + '/repos?per_page=100&sort=updated')
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (repos) {
      if (!repos.length) {
        showStatus('No public repos yet.');
        return;
      }
      list.innerHTML = '';
      repos.forEach(function (repo) {
        list.appendChild(renderCard(repo));
      });
    })
    .catch(function () {
      showStatus('Could not load repos right now. See them on GitHub: github.com/' + USER);
    });
})();
