const notesContainer = document.querySelector('[data-testid="widget-notes"]');
const sessionsContainer = document.querySelector('[data-testid="widget-sessions"]');


// Load notes
chrome.storage.local.get(["notes"], (data)=>{

    notesContainer.textContent = data.notes || "No notes saved";

});


// Load sessions
chrome.storage.local.get(["sessions"], (data)=>{

    const sessions = data.sessions || {};

    for(let name in sessions){

        let li = document.createElement("li");

        li.textContent = name;

        sessionsContainer.appendChild(li);

    }

});