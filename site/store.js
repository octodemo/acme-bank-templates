// templates.json is copied into the site directory at build time by the Pages
// workflow, so it sits next to this script (and index.html) when deployed.
const CATALOG_URL = new URL('./templates.json', import.meta.url);

async function loadCatalog() {
  const container = document.getElementById('catalog');
  if (!container) return;

  try {
    const response = await fetch(CATALOG_URL, { cache: 'no-cache' });
    if (!response.ok) {
      throw new Error(`Failed to load catalog: ${response.status} ${response.statusText}`);
    }
    const templates = await response.json();
    renderCatalog(container, templates);
  } catch (err) {
    container.innerHTML = '';
    container.removeAttribute('aria-busy');
    const msg = document.createElement('p');
    msg.className = 'error';
    msg.textContent = `Could not load the catalog. ${err.message}`;
    container.append(msg);
  }
}

function renderCatalog(container, templates) {
  container.innerHTML = '';
  container.removeAttribute('aria-busy');

  if (!Array.isArray(templates) || templates.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'loading';
    empty.textContent = 'The catalog is empty.';
    container.append(empty);
    return;
  }

  for (const template of templates) {
    container.append(renderCard(template));
  }
}

function renderCard(template) {
  const card = document.createElement('article');
  card.className = 'template-card';

  const heading = document.createElement('h3');
  heading.textContent = template.name;
  card.append(heading);

  if (template.description) {
    const desc = document.createElement('p');
    desc.textContent = template.description;
    card.append(desc);
  }

  if (Array.isArray(template.tags) && template.tags.length > 0) {
    const list = document.createElement('ul');
    list.className = 'template-tags';
    for (const tag of template.tags) {
      const item = document.createElement('li');
      item.textContent = tag;
      list.append(item);
    }
    card.append(list);
  }

  const actions = document.createElement('div');
  actions.className = 'template-actions';

  const cmd = document.createElement('div');
  cmd.className = 'template-cmd';
  const cmdText = document.createElement('span');
  const command = `azd init -t ${template.repositoryPath}`;
  cmdText.textContent = command;
  cmd.append(cmdText);

  const copyButton = document.createElement('button');
  copyButton.type = 'button';
  copyButton.textContent = 'Copy';
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(command);
      copyButton.textContent = 'Copied';
      setTimeout(() => {
        copyButton.textContent = 'Copy';
      }, 1500);
    } catch {
      copyButton.textContent = 'Press ⌘C';
    }
  });
  cmd.append(copyButton);
  actions.append(cmd);

  const repoLink = document.createElement('a');
  repoLink.className = 'template-link';
  repoLink.href = `https://github.com/${template.repositoryPath}`;
  repoLink.textContent = `View ${template.repositoryPath} on GitHub →`;
  repoLink.rel = 'noopener';
  actions.append(repoLink);

  card.append(actions);
  return card;
}

loadCatalog();
