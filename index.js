let currentTab = "all";

const tabActive = ["bg-blue-600", "text-white"];
const tabInactive = ["bg-white", "text-black"];

const allContainer =document.getElementById("all-container")
const interviewContaner =document.getElementById("interview-container")
const rejectedContainer =document.getElementById("rejected-container")
const emptyStat =document.getElementById("empty-stat");

function switchTab(tab){
// console.log(tab);
    const tabs = ["all", "interview", "rejected"];
    currentTab = tab;
    for (const t of tabs) {
        const tabName = document.getElementById("tab-" + t);
        if (t === tab){
            tabName.classList.remove(...tabInactive);
            tabName.classList.add(...tabActive);
        }else {
            tabName.classList.remove(...tabActive)
            tabName.classList.add(...tabInactive)
        }
    }
    // currentTab = tab

    const pages = [allContainer,interviewContaner,rejectedContainer ];

    for (const section of pages ) {
        section.classList.add("hidden")
    }
    emptyStat.classList.add("hidden");

    if(tab === "all"){
        allContainer.classList.remove("hidden")
        if(allContainer.children.length < 1){
           emptyStat.classList.remove("hidden");
        }
    }else if(tab === "interview"){
        interviewContaner.classList.remove("hidden")
        if(interviewContaner.children.length < 1){
            emptyStat.classList.remove("hidden");
        }
    }else if(tab === "rejected"){
        rejectedContainer.classList.remove("hidden")
        if(rejectedContainer.children.length < 1){
            emptyStat.classList.remove("hidden");
        }
    }

    updateStat();
}

// Stat update
const totalStat = document.getElementById("stat-total")
const totalInterview = document.getElementById("stat-interview")
const totalRejected = document.getElementById("stat-rejected")
const availableStat = document.getElementById("available")
// totalStat.innerText = allContainer.children.length;

switchTab(currentTab);


document.getElementById("jobs-container").addEventListener("click", function(event){
    const clickedElement = event.target;
    const card = clickedElement.closest(".card");
    const parent = card.parentNode;
    const status = card.querySelector(".status");
    
    if(clickedElement.classList.contains("interview")){
        status.innerText = "Interviewed"
        interviewContaner.appendChild(card)
        updateStat();
        
    }
    if(clickedElement.classList.contains("rejected")){
         status.innerText = "Rejected"
        rejectedContainer.appendChild(card)
        updateStat();
    }
    if(clickedElement.classList.contains("delete")){
        parent.removeChild(card);
        updateStat();
        
    }
});

function updateStat(){
    const counts = {
        all: allContainer.children.length,
        interview: interviewContaner.children.length,
        rejected: rejectedContainer.children.length,
    };

    totalStat.innerText =  counts.all;
    totalInterview.innerText = counts.interview;
    totalRejected.innerText = counts.rejected;

    availableStat.innerText = counts[currentTab]

    if(counts[currentTab] < 1){
        emptyStat.classList.remove("hidden");
    }else{
        emptyStat.classList.add("hidden");
    }
}
updateStat();
