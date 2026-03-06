// Elements
const saveSessionBtn = document.querySelector('[data-testid="save-session-btn"]');
const sessionsList = document.querySelector('[data-testid="sessions-list"]');
const notesTextarea = document.querySelector('[data-testid="notes-textarea"]');
const saveNotesBtn = document.querySelector('[data-testid="save-notes-btn"]');
const openOptionsBtn = document.querySelector('[data-testid="open-options-btn"]');


// Load notes when popup opens
chrome.storage.local.get(["notes"], (data) => {
    if(data.notes){
        notesTextarea.value = data.notes;
    }
});


// Save notes
saveNotesBtn.addEventListener("click", () => {

    const notes = notesTextarea.value;

    chrome.storage.local.set({notes: notes}, () => {
        alert("Notes saved!");
    });

});


// Save tab session
saveSessionBtn.addEventListener("click", () => {

    let name = prompt("Enter session name:");

    if(!name) return;

    chrome.tabs.query({currentWindow:true}, (tabs)=>{

        let urls = tabs.map(tab => tab.url);

        chrome.storage.local.get(["sessions"], (data)=>{

            let sessions = data.sessions || {};

            sessions[name] = urls;

            chrome.storage.local.set({sessions:sessions}, () => {

                loadSessions();

            });

        });

    });

});


// Load sessions
function loadSessions(){

    chrome.storage.local.get(["sessions"], (data)=>{

        sessionsList.innerHTML = "";

        let sessions = data.sessions || {};

        for(let name in sessions){

            let li = document.createElement("li");

            li.innerHTML = `
                ${name}
                <button data-testid="restore-session-${name}">
                Restore
                </button>
            `;

            li.querySelector("button").addEventListener("click", ()=>{

                let urls = sessions[name];

                chrome.windows.create({url:urls});

            });

            sessionsList.appendChild(li);

        }

    });

}


// Open options page
openOptionsBtn.addEventListener("click", () => {

    chrome.runtime.openOptionsPage();

});


// Initial load
loadSessions();