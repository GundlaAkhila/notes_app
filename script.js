let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editId = null;

function saveNote() {
    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    if (title === "" || content === "") {
        alert("Please fill all fields");
        return;
    }

    if (editId !== null) {
        notes = notes.map(note =>
            note.id === editId ? { ...note, title, content } : note
        );
        editId = null;
    } else {
        notes.push({
            id: Date.now(),
            title: title,
            content: content
        });
    }

    localStorage.setItem("notes", JSON.stringify(notes));
    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
    displayNotes();
}

function displayNotes() {
    const notesDiv = document.getElementById("notes");
    notesDiv.innerHTML = "";

    notes.forEach(note => {
        notesDiv.innerHTML += `
            <div class="note">
                <h3>${note.title}</h3>
                <p>${note.content}</p>
                <button onclick="editNote(${note.id})">Edit</button>
                <button onclick="deleteNote(${note.id})">Delete</button>
            </div>
        `;
    });
}

function deleteNote(id) {
    notes = notes.filter(note => note.id !== id);
    localStorage.setItem("notes", JSON.stringify(notes));
    displayNotes();
}

function editNote(id) {
    const note = notes.find(note => note.id === id);
    document.getElementById("title").value = note.title;
    document.getElementById("content").value = note.content;
    editId = id;
}

displayNotes();
