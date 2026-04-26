(function () {
  const people = window.FAMILY_DATA || [];
  const byId = new Map(people.map((person) => [person.id, person]));
  const params = new URLSearchParams(window.location.search);
  const personId = params.get("id");
  const person = personId ? byId.get(personId) : null;

  const title = document.getElementById("personName");
  const summary = document.getElementById("personSummary");
  const content = document.getElementById("personContent");

  if (!title || !summary || !content) {
    return;
  }

  if (!person) {
    document.title = "Person Not Found";
    title.textContent = "Person not found";
    summary.textContent = "The selected family member was not found in the data file.";
    content.innerHTML = `
      <section class="panel person-panel">
        <h2>Next step</h2>
        <p class="person-story">
          Check the link and confirm the matching <code>id</code> exists in
          <code>data/family-data.js</code>.
        </p>
      </section>
    `;
    return;
  }

  document.title = `${person.name} | Morrison Family Tree`;
  title.textContent = person.name;
  summary.textContent = `${person.title || "Family Member"} from ${
    person.hometown || "an unknown hometown"
  }.`;

  const spouses = mapPeople(person.spouses);
  const parents = mapPeople(person.parents);
  const children = mapPeople(person.children);

  content.innerHTML = `
    <section class="panel person-panel">
      <p class="section-label">Biography</p>
      <h2>${person.name}</h2>
      <p class="person-story">${person.story || "No biography has been added yet."}</p>
      <div class="detail-list">
        <div class="detail-item">
          <span class="detail-label">Life Span</span>
          <strong>${formatYears(person)}</strong>
        </div>
        <div class="detail-item">
          <span class="detail-label">Hometown</span>
          <strong>${person.hometown || "Not added yet"}</strong>
        </div>
        <div class="detail-item">
          <span class="detail-label">Profile Notes</span>
          <strong>${person.photoHint || "No photo guidance yet."}</strong>
        </div>
      </div>
    </section>
    <aside class="panel person-panel">
      <p class="section-label">Connections</p>
      <h3>Family links</h3>
      <div class="relation-list">
        ${renderRelationBlock("Parents", parents)}
        ${renderRelationBlock("Spouse", spouses)}
        ${renderRelationBlock("Children", children)}
        ${renderNotes(person.notes || [])}
      </div>
    </aside>
  `;

  function mapPeople(ids = []) {
    return ids.map((id) => byId.get(id)).filter(Boolean);
  }

  function renderRelationBlock(label, relatives) {
    const contentHtml = relatives.length
      ? `<div class="relation-links">${relatives
          .map(
            (relative) =>
              `<a class="person-link-chip" href="person.html?id=${encodeURIComponent(
                relative.id
              )}">${relative.name}</a>`
          )
          .join("")}</div>`
      : `<p class="muted">No ${label.toLowerCase()} added yet.</p>`;

    return `
      <div class="relation-item">
        <span class="detail-label">${label}</span>
        ${contentHtml}
      </div>
    `;
  }

  function renderNotes(notes) {
    return `
      <div class="relation-item">
        <span class="detail-label">Stories & Notes</span>
        ${
          notes.length
            ? notes.map((note) => `<p>${note}</p>`).join("")
            : '<p class="muted">No notes added yet.</p>'
        }
      </div>
    `;
  }

  function formatYears(entry) {
    const birth = entry.birthYear ? String(entry.birthYear) : "?";
    const death = entry.deathYear ? String(entry.deathYear) : "Present";
    return `${birth} - ${death}`;
  }
})();
