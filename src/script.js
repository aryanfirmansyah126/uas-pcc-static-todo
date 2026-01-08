let notes = JSON.parse(localStorage.getItem("notes")) || [];

window.onload = function () {
  document.getElementById("notesList").innerHTML = "";
  notes.forEach(note => {
    // Konversi data lama (string) ke format baru
    if (typeof note.content === "string") {
      note.content = note.content.split("\n").map(line => {
        if (line.trim().startsWith("-")) {
          return { type: "check", text: line.replace("-", "").trim(), checked: false };
        }
        return { type: "text", text: line };
      });
    }
    renderNote(note);
  });
  saveNotes();
};

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function addNote() {
  const titleInput = document.getElementById("noteTitle");
  const contentInput = document.getElementById("noteContent");

  if (!titleInput.value.trim() || !contentInput.value.trim()) {
    alert("Judul dan isi catatan harus diisi");
    return;
  }

  const parsedContent = contentInput.value.split("\n").map(line => {
    if (line.trim().startsWith("-")) {
      return { type: "check", text: line.replace("-", "").trim(), checked: false };
    }
    return { type: "text", text: line };
  });

  const note = {
    id: Date.now(),
    title: titleInput.value,
    content: parsedContent,
    time: new Date().toLocaleString("id-ID")
  };

  notes.push(note);
  saveNotes();
  renderNote(note);

  titleInput.value = "";
  contentInput.value = "";
}

function renderNote(note) {
  const list = document.getElementById("notesList");

  const card = document.createElement("div");
  card.className = "note-card";
  card.dataset.id = note.id;

  const title = document.createElement("div");
  title.className = "note-title";
  title.textContent = note.title;

  const contentWrapper = document.createElement("div");
  let currentList = null;

  note.content.forEach(item => {
    if (item.type === "check") {
      if (!currentList) {
        currentList = document.createElement("ul");
        currentList.className = "checklist";
        contentWrapper.appendChild(currentList);
      }

      const li = document.createElement("li");
      if (item.checked) li.classList.add("done");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = item.checked;

      const span = document.createElement("span");
      span.textContent = item.text;

      checkbox.onchange = () => {
        item.checked = checkbox.checked;
        li.classList.toggle("done");
        saveNotes();
      };

      li.appendChild(checkbox);
      li.appendChild(span);
      currentList.appendChild(li);
    } else if (item.text.trim()) {
      currentList = null;
      const p = document.createElement("div");
      p.className = "note-content";
      p.textContent = item.text;
      contentWrapper.appendChild(p);
    }
  });

  const time = document.createElement("div");
  time.className = "note-time";
  time.textContent = note.time;

  const actions = document.createElement("div");
  actions.className = "actions";

  const editBtn = document.createElement("button");
  editBtn.innerHTML = "✏️";
  editBtn.onclick = () => editNote(note.id);

  const delBtn = document.createElement("button");
  delBtn.innerHTML = "🗑️";
  delBtn.onclick = () => deleteNote(note.id);

  actions.appendChild(editBtn);
  actions.appendChild(delBtn);

  card.appendChild(title);
  card.appendChild(contentWrapper);
  card.appendChild(time);
  card.appendChild(actions);

  list.appendChild(card);
}

function deleteNote(id) {
  notes = notes.filter(n => n.id !== id);
  saveNotes();
  document.querySelector(`[data-id="${id}"]`)?.remove();
}

function editNote(id) {
  const note = notes.find(n => n.id === id);
  document.getElementById("noteTitle").value = note.title;
  document.getElementById("noteContent").value =
    note.content.map(i => i.type === "check" ? `- ${i.text}` : i.text).join("\n");
  deleteNote(id);
}
