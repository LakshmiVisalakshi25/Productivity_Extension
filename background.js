// Create context menu when extension installs
chrome.runtime.onInstalled.addListener(() => {

    chrome.contextMenus.create({
        id: "add-to-notes",
        title: "Add page to notes",
        contexts: ["page"]
    });

});


// Context menu click handler
chrome.contextMenus.onClicked.addListener((info, tab) => {

    if(info.menuItemId === "add-to-notes"){

        chrome.storage.local.get(["notes"], (data) => {

            let notes = data.notes || "";

            notes += "\n" + tab.title + " - " + tab.url;

            chrome.storage.local.set({notes: notes});

        });

    }

});


// Keyboard shortcut listener
chrome.commands.onCommand.addListener((command) => {

    if(command === "save-session"){

        chrome.tabs.query({currentWindow:true}, (tabs)=>{

            let urls = tabs.map(tab => tab.url);

            let sessionName = "quick-session";

            chrome.storage.local.get(["sessions"], (data)=>{

                let sessions = data.sessions || {};

                sessions[sessionName] = urls;

                chrome.storage.local.set({sessions:sessions});

            });

        });

    }

});


// Website blocker
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {

    if(changeInfo.status === "loading" && tab.url){

        chrome.storage.sync.get(["blockedSites"], (data)=>{

            let blocked = data.blockedSites || [];

            for(let site of blocked){

                if(tab.url.includes(site)){

                    chrome.tabs.update(tabId, {
                        url: chrome.runtime.getURL("blocked.html")
                    });

                }

            }

        });

    }

});