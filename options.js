const input = document.querySelector('[data-testid="block-hostname-input"]');
const addBtn = document.querySelector('[data-testid="add-block-btn"]');
const list = document.querySelector('[data-testid="blocked-sites-list"]');
const exportBtn = document.querySelector('[data-testid="export-data-btn"]');


// Load blocked sites
function loadBlockedSites(){

    chrome.storage.sync.get(["blockedSites"], (data)=>{

        list.innerHTML = "";

        let sites = data.blockedSites || [];

        sites.forEach(site => {

            let li = document.createElement("li");
            li.textContent = site;

            list.appendChild(li);

        });

    });

}


// Add hostname
addBtn.addEventListener("click", ()=>{

    let hostname = input.value.trim();

    if(!hostname) return;

    chrome.storage.sync.get(["blockedSites"], (data)=>{

        let sites = data.blockedSites || [];

        sites.push(hostname);

        chrome.storage.sync.set({blockedSites:sites}, ()=>{

            input.value = "";

            loadBlockedSites();

        });

    });

});


// Export all data
exportBtn.addEventListener("click", ()=>{

    chrome.storage.local.get(null, (localData)=>{

        chrome.storage.sync.get(null, (syncData)=>{

            const exportData = {

                sessions: localData.sessions || {},
                notes: localData.notes || "",
                blockedSites: syncData.blockedSites || []

            };

            const blob = new Blob(
                [JSON.stringify(exportData, null, 2)],
                {type:"application/json"}
            );

            const url = URL.createObjectURL(blob);

            const a = document.createElement("a");
            a.href = url;
            a.download = "productivity_suite_export.json";
            a.click();

        });

    });

});


// Initial load
loadBlockedSites();