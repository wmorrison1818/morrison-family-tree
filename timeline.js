(function () {
  const US_HISTORY_EVENTS = [
    {
      year: 1776,
      title: "Declaration of Independence",
      description: "The Continental Congress adopted the Declaration of Independence."
    },
    {
      year: 1787,
      title: "U.S. Constitution Signed",
      description: "Delegates signed the Constitution in Philadelphia."
    },
    {
      year: 1803,
      title: "Louisiana Purchase",
      description: "The United States bought the Louisiana Territory from France."
    },
    {
      year: 1812,
      title: "War of 1812 Began",
      description: "The United States entered war with Great Britain."
    },
    {
      year: 1848,
      title: "Treaty of Guadalupe Hidalgo",
      description: "The treaty ended the Mexican-American War and reshaped the U.S. map."
    },
    {
      year: 1861,
      title: "Civil War Began",
      description: "The American Civil War began after the attack on Fort Sumter."
    },
    {
      year: 1865,
      title: "Civil War Ended",
      description: "The Civil War ended and the Thirteenth Amendment abolished slavery."
    },
    {
      year: 1869,
      title: "Transcontinental Railroad Completed",
      description: "The first transcontinental railroad connected the country by rail."
    },
    {
      year: 1917,
      title: "United States Entered World War I",
      description: "Congress declared war on Germany during World War I."
    },
    {
      year: 1920,
      title: "Nineteenth Amendment Ratified",
      description: "The amendment protected women's right to vote."
    },
    {
      year: 1929,
      title: "Stock Market Crash",
      description: "The crash helped trigger the Great Depression."
    },
    {
      year: 1941,
      title: "Pearl Harbor",
      description: "The attack on Pearl Harbor brought the United States into World War II."
    },
    {
      year: 1945,
      title: "World War II Ended",
      description: "World War II ended after Germany and Japan surrendered."
    },
    {
      year: 1954,
      title: "Brown v. Board of Education",
      description: "The Supreme Court ruled school segregation unconstitutional."
    },
    {
      year: 1964,
      title: "Civil Rights Act",
      description: "The Civil Rights Act outlawed major forms of discrimination."
    },
    {
      year: 1969,
      title: "Apollo 11 Moon Landing",
      description: "Apollo 11 landed the first humans on the Moon."
    },
    {
      year: 2001,
      title: "September 11 Attacks",
      description: "Terrorist attacks reshaped U.S. security and foreign policy."
    },
    {
      year: 2008,
      title: "Great Recession",
      description: "A financial crisis led to a severe economic recession."
    },
    {
      year: 2020,
      title: "COVID-19 Pandemic",
      description: "The pandemic disrupted daily life, work, school, and travel across the country."
    }
  ];

  const people = window.FAMILY_DATA || [];
  const target = document.getElementById("timelineList");
  const lastNameFilter = document.getElementById("lastNameFilter");
  const lastNameSummary = document.getElementById("lastNameSummary");
  const birthDateFilter = document.getElementById("birthDateFilter");
  const historyToggle = document.getElementById("historyToggle");

  if (!target) {
    return;
  }

  if (!people.length) {
    target.innerHTML = '<p class="muted">No family data found.</p>';
    return;
  }

  if (lastNameFilter) {
    getLastNames().forEach((lastName) => {
      const label = document.createElement("label");
      label.className = "last-name-option";
      label.innerHTML = `
        <input type="checkbox" value="${escapeAttribute(lastName)}" />
        <span>${escapeHtml(lastName)}</span>
      `;
      lastNameFilter.appendChild(label);
    });
    lastNameFilter.addEventListener("change", renderTimeline);
  }

  if (birthDateFilter) {
    birthDateFilter.addEventListener("change", renderTimeline);
  }

  if (historyToggle) {
    historyToggle.addEventListener("change", renderTimeline);
  }

  renderTimeline();

  function renderTimeline() {
    const selectedLastNames = getSelectedLastNames();
    const birthDateMode = birthDateFilter ? birthDateFilter.value : "all";
    updateLastNameSummary(selectedLastNames);
    const filtered = people.filter((person) => {
      const hasKnownBirthYear = typeof person.birthYear === "number";
      const matchesLastName =
        !selectedLastNames.length || selectedLastNames.includes(getLastName(person.name));
      const matchesBirthDate =
        birthDateMode === "all" ||
        (birthDateMode === "known" && hasKnownBirthYear) ||
        (birthDateMode === "unknown" && !hasKnownBirthYear);
      return matchesLastName && matchesBirthDate;
    });

    const entries = [
      ...orderPeople(filtered).map((person) => ({
        type: "person",
        year: typeof person.birthYear === "number" ? person.birthYear : Number.POSITIVE_INFINITY,
        sortName: person.name,
        person
      })),
      ...(historyToggle && historyToggle.checked
        ? US_HISTORY_EVENTS.map((event) => ({
            type: "event",
            year: event.year,
            sortName: event.title,
            event
          }))
        : [])
    ].sort((a, b) => a.year - b.year || getTypeOrder(a.type) - getTypeOrder(b.type) || a.sortName.localeCompare(b.sortName));

    target.innerHTML = entries.length
      ? entries
          .map((entry) => (entry.type === "event" ? renderHistoryEvent(entry.event) : renderPerson(entry.person)))
          .join("")
      : '<p class="muted">No family members match these filters.</p>';
  }

  function renderPerson(person) {
    return `
      <article class="timeline-item">
        <div class="timeline-year">${formatBirthYear(person)}</div>
        <a class="timeline-card" href="person.html?id=${encodeURIComponent(person.id)}">
          <span class="timeline-name">${person.name}</span>
          <span class="timeline-meta">${formatYears(person)} · ${person.title}</span>
          <span class="timeline-connection">${formatConnection(person)}</span>
        </a>
      </article>
    `;
  }

  function renderHistoryEvent(event) {
    return `
      <article class="timeline-item timeline-item-event">
        <div class="timeline-year">${event.year}</div>
        <div class="timeline-card timeline-card-event">
          <span class="timeline-kicker">U.S. History</span>
          <span class="timeline-name">${escapeHtml(event.title)}</span>
          <span class="timeline-meta">${escapeHtml(event.description)}</span>
        </div>
      </article>
    `;
  }

  function orderPeople(entries) {
    const known = entries
      .filter((person) => typeof person.birthYear === "number")
      .sort((a, b) => a.birthYear - b.birthYear || a.name.localeCompare(b.name));
    const unknown = entries
      .filter((person) => typeof person.birthYear !== "number")
      .sort((a, b) => a.generation - b.generation || a.name.localeCompare(b.name));
    return [...known, ...unknown];
  }

  function getTypeOrder(type) {
    return type === "event" ? 0 : 1;
  }

  function getLastNames() {
    return [...new Set(people.map((person) => getLastName(person.name)).filter(Boolean))].sort(
      (a, b) => a.localeCompare(b)
    );
  }

  function getSelectedLastNames() {
    if (!lastNameFilter) {
      return [];
    }

    return [...lastNameFilter.querySelectorAll("input:checked")].map((input) => input.value);
  }

  function updateLastNameSummary(selectedLastNames) {
    if (!lastNameSummary) {
      return;
    }

    if (!selectedLastNames.length) {
      lastNameSummary.textContent = "All last names";
      return;
    }

    lastNameSummary.textContent =
      selectedLastNames.length === 1
        ? selectedLastNames[0]
        : `${selectedLastNames.length} last names selected`;
  }

  function getLastName(name) {
    const suffixes = new Set(["Col", "MD"]);
    const parts = name.split(/\s+/).filter(Boolean);
    while (parts.length && suffixes.has(parts[parts.length - 1])) {
      parts.pop();
    }
    return parts[parts.length - 1] || "";
  }

  function formatBirthYear(person) {
    return typeof person.birthYear === "number" ? person.birthYear : "Unknown";
  }

  function formatYears(person) {
    const birth = person.birthYear ? String(person.birthYear) : "?";
    const death = person.deathYear ? String(person.deathYear) : "Present";
    return `${birth} - ${death}`;
  }

  function formatConnection(person) {
    const parents = mapPeople(person.parents);
    if (parents.length) {
      return `Child of ${parents.map((parent) => parent.name).join(" and ")}`;
    }

    const spouses = mapPeople(person.spouses);
    if (spouses.length) {
      return `Connected to ${spouses.map((spouse) => spouse.name).join(" and ")}`;
    }

    return "Earliest visible branch";
  }

  function mapPeople(ids = []) {
    return ids
      .map((id) => people.find((person) => person.id === id))
      .filter(Boolean);
  }

  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };
      return entities[character];
    });
  }

  function escapeAttribute(value) {
    return escapeHtml(value);
  }
})();
