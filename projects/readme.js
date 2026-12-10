// Read the repository name from ?repo= and refuse unexpected path characters.
document.addEventListener('DOMContentLoaded', async () => {
  const repo = new URLSearchParams(location.search).get('repo') || '';
  const output = document.querySelector('#readme');
  if (!/^[A-Za-z0-9_.-]+$/.test(repo)) {
    output.textContent = 'Choose a valid repository from the projects list.';
    return;
  }

  document.title = `${repo} README — Siriboon`;
  document.querySelector('#project-title').textContent = `${repo} README`;

  const link = document.createElement('a');
  link.href = `https://github.com/siriboonp/${encodeURIComponent(repo)}`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'Open repository on GitHub ↗';
  document.querySelector('#repository-link').append(link);

  for (const branch of ['main', 'master']) {
    try {
      const response = await fetch(`https://raw.githubusercontent.com/siriboonp/${encodeURIComponent(repo)}/${branch}/README.md`);
      if (!response.ok) continue;
      const markdown = await response.text();
      if (!window.marked || !window.DOMPurify) {
        throw new Error('Markdown tools did not load.');
      }

      output.innerHTML = DOMPurify.sanitize(marked.parse(markdown));
      return;
    } catch (error) {
      output.textContent = `Could not load README (${error.message}). Check that the repository is public and has a README.md.`;
      return;
    }
  }

  output.textContent = 'README.md was not found on main or master.';
});
