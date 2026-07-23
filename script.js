const title = document.getElementById("title");
const category = document.getElementById("category");
const description = document.getElementById("description");
const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");
const searchInput = document.getElementById("searchInput");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = -1;

// Display Notes
function displayNotes(filteredNotes = notes) {

    notesContainer.innerHTML = "";

    if(filteredNotes.length === 0){
        notesContainer.innerHTML = "<h3>No Notes Found</h3>";
        return;
    }

    filteredNotes.forEach((note,index)=>{

        const noteCard = document.createElement("div");
        noteCard.className = "note";

        noteCard.innerHTML = `
            <h3>${note.title}</h3>

            <p><strong>Category:</strong> ${note.category}</p>

            <p>${note.description}</p>

            <small>Created: ${note.date}</small>

            <div class="buttons">

                <button class="editBtn" onclick="editNote(${index})">
                    Edit
                </button>

                <button class="deleteBtn" onclick="deleteNote(${index})">
                    Delete
                </button>

            </div>
        `;

        notesContainer.appendChild(noteCard);

    });

}

// Add Note
addBtn.addEventListener("click",()=>{

    if(title.value.trim()==="" || description.value.trim()===""){
        alert("Please fill all fields.");
        return;
    }

    const note = {

        title:title.value,
        category:category.value,
        description:description.value,
        date:new Date().toLocaleString()

    };

    if(editIndex === -1){

        notes.push(note);

    }else{

        notes[editIndex]=note;
        editIndex=-1;
        addBtn.innerText="Add Note";

    }

    localStorage.setItem("notes",JSON.stringify(notes));

    title.value="";
    description.value="";
    category.selectedIndex=0;

    displayNotes();

});

// Delete Note
function deleteNote(index){

    if(confirm("Delete this note?")){

        notes.splice(index,1);

        localStorage.setItem("notes",JSON.stringify(notes));

        displayNotes();

    }

}

// Edit Note
function editNote(index){

    title.value=notes[index].title;
    category.value=notes[index].category;
    description.value=notes[index].description;

    editIndex=index;

    addBtn.innerText="Update Note";

}

// Search
searchInput.addEventListener("keyup",()=>{

    const value = searchInput.value.toLowerCase();

    const filtered = notes.filter(note=>

        note.title.toLowerCase().includes(value) ||

        note.description.toLowerCase().includes(value) ||

        note.category.toLowerCase().includes(value)

    );

    displayNotes(filtered);

});

// Initial Display
displayNotes();