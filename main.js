(function () {
  const people = window.FAMILY_DATA || [];
  const container = document.getElementById("treeCanvas");

  if (!container) {
    return;
  }

  if (!people.length) {
    container.innerHTML =
      '<div class="empty-state"><h3>No family data found</h3><p class="muted">Add entries in <code>data/family-data.js</code> to generate the tree.</p></div>';
    return;
  }

  const byId = new Map(people.map((person) => [person.id, person]));
  const levels = buildLevels(people);
  const layout = buildLayout(levels);

  renderLevelLabels(container, levels, layout);
  renderTreeNodes(container, levels, layout, byId);
  renderConnectors(container, people, layout, byId);

  function buildLevels(entries) {
    const providedGenerations = entries.every((entry) => typeof entry.generation === "number");

    if (providedGenerations) {
      return groupByGeneration(entries);
    }

    const levelById = new Map();

    function resolveLevel(person) {
      if (levelById.has(person.id)) {
        return levelById.get(person.id);
      }

      if (!person.parents || !person.parents.length) {
        levelById.set(person.id, 0);
        return 0;
      }

      const level =
        Math.max(
          ...person.parents
            .map((parentId) => byId.get(parentId))
            .filter(Boolean)
            .map(resolveLevel)
        ) + 1;

      levelById.set(person.id, level);
      return level;
    }

    entries.forEach(resolveLevel);

    return groupByGeneration(
      entries.map((entry) => ({
        ...entry,
        generation: levelById.get(entry.id) || 0
      }))
    );
  }

  function groupByGeneration(entries) {
    const map = new Map();

    entries.forEach((entry) => {
      const generation = entry.generation || 0;
      const current = map.get(generation) || [];
      current.push(entry);
      map.set(generation, current);
    });

    return [...map.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([generation, members]) => ({
        generation,
        members
      }));
  }

  function buildLayout(levelEntries) {
    const nodeWidth = 180;
    const nodeHeight = 228;
    const rowGap = 250;
    const colGap = 52;
    const padding = 80;
    const layoutById = new Map();
    let widest = 0;

    levelEntries.forEach((level, levelIndex) => {
      const rowWidth =
        level.members.length * nodeWidth + Math.max(level.members.length - 1, 0) * colGap;
      widest = Math.max(widest, rowWidth);
      const startX = padding + Math.max(0, (widest - rowWidth) / 2);

      level.members.forEach((person, personIndex) => {
        layoutById.set(person.id, {
          x: startX + personIndex * (nodeWidth + colGap),
          y: padding + levelIndex * rowGap,
          width: nodeWidth,
          height: nodeHeight,
          generation: level.generation
        });
      });
    });

    const width = Math.max(widest + padding * 2, 760);
    const height = padding * 2 + (levelEntries.length - 1) * rowGap + nodeHeight;

    // Re-center each row now that the final width is known.
    levelEntries.forEach((level, levelIndex) => {
      const rowWidth =
        level.members.length * nodeWidth + Math.max(level.members.length - 1, 0) * colGap;
      const startX = (width - rowWidth) / 2;
      level.members.forEach((person, personIndex) => {
        layoutById.set(person.id, {
          x: startX + personIndex * (nodeWidth + colGap),
          y: padding + levelIndex * rowGap,
          width: nodeWidth,
          height: nodeHeight,
          generation: level.generation
        });
      });
    });

    return { width, height, layoutById, nodeHeight };
  }

  function renderLevelLabels(target, levelEntries, geometry) {
    levelEntries.forEach((level, index) => {
      const label = document.createElement("div");
      label.className = "tree-level-label";
      label.style.top = `${geometry.layoutById.get(level.members[0].id).y - 28}px`;
      label.textContent = `Generation ${index + 1}`;
      target.appendChild(label);
    });
  }

  function renderTreeNodes(target, levelEntries, geometry, lookup) {
    target.style.width = `${geometry.width}px`;
    target.style.height = `${geometry.height}px`;

    levelEntries.forEach((level) => {
      level.members.forEach((person) => {
        const box = geometry.layoutById.get(person.id);
        const node = document.createElement("a");
        node.className = "tree-node";
        node.href = `person.html?id=${encodeURIComponent(person.id)}`;
        node.style.left = `${box.x}px`;
        node.style.top = `${box.y}px`;
        node.innerHTML = `
          <span class="tree-node-name">${person.name}</span>
          <span class="tree-node-meta">${formatYears(person)}</span>
          <span class="tree-node-meta">${person.hometown || "Location not added yet"}</span>
          <span class="tree-node-family">${describeFamily(person, lookup)}</span>
        `;
        target.appendChild(node);
      });
    });
  }

  function renderConnectors(target, entries, geometry, lookup) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "tree-svg");
    svg.setAttribute("viewBox", `0 0 ${geometry.width} ${geometry.height}`);
    svg.setAttribute("width", String(geometry.width));
    svg.setAttribute("height", String(geometry.height));

    entries.forEach((person) => {
      const childBox = geometry.layoutById.get(person.id);
      if (!childBox || !person.parents || !person.parents.length) {
        return;
      }

      const parentBoxes = person.parents
        .map((parentId) => lookup.get(parentId))
        .filter(Boolean)
        .map((parent) => geometry.layoutById.get(parent.id))
        .filter(Boolean);

      if (!parentBoxes.length) {
        return;
      }

      const parentCenterX =
        parentBoxes.reduce((sum, box) => sum + box.x + box.width / 2, 0) / parentBoxes.length;
      const parentBottomY = Math.max(...parentBoxes.map((box) => box.y + box.height));
      const childCenterX = childBox.x + childBox.width / 2;
      const childTopY = childBox.y;
      const midY = parentBottomY + (childTopY - parentBottomY) / 2;
      const d = [
        `M ${parentCenterX} ${parentBottomY}`,
        `L ${parentCenterX} ${midY}`,
        `L ${childCenterX} ${midY}`,
        `L ${childCenterX} ${childTopY}`
      ].join(" ");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    });

    target.appendChild(svg);
  }

  function formatYears(person) {
    const birth = person.birthYear ? String(person.birthYear) : "?";
    const death = person.deathYear ? String(person.deathYear) : "Present";
    return `${birth} - ${death}`;
  }

  function describeFamily(person, lookup) {
    if (person.spouses && person.spouses.length) {
      const spouse = lookup.get(person.spouses[0]);
      if (spouse) {
        return `Connected to ${spouse.name}`;
      }
    }

    if (person.parents && person.parents.length) {
      return `Child of ${person.parents
        .map((parentId) => lookup.get(parentId))
        .filter(Boolean)
        .map((parent) => parent.name.split(" ")[0])
        .join(" & ")}`;
    }

    return "Founding branch";
  }
})();
