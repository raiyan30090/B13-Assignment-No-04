let currentTab = "all";
const tabActive =["bg-navy", "border-navy", "text-white"];
const tabInactive =["bg-transparent", "text-slate-700", "border-state-200", "text-black"];

const allContainer = document.getElementById("all-container");
const interviewContainer = document.getElementById("interview-container");
const rejectContainer = document.getElementById("reject-container");

// Tab Switch Function
function switchTab(tab) {
  const tabs = ["all", "interview", "rejected"];

  for (const t of tabs) {
    const tabName = document.getElementById("tab-" + t);
    if (t === tab) {
      tabName.classList.remove(...tabInactive);
      tabName.classList.add(...tabActive);
    } else {
      tabName.classList.remove(...tabActive);
      tabName.classList.add(...tabInactive);
    }
  }

  const pages = [allContainer, interviewContainer, rejectContainer];

  for (const section of pages) {
    section.classList.add("hidden");
  }

  if (tab === "all") {
    allContainer.classList.remove("hidden");
  } else if (tab === "interview") {
    interviewContainer.classList.remove("hidden");
  } else {
    rejectContainer.classList.remove("hidden");
  }
}

// Stat Update Elements
const totalStat = document.getElementById("stat-total");
const interviewStat = document.getElementById("stat-interview");
const rejectStat = document.getElementById("stat-reject");

switchTab(currentTab);

// Interview & Reject Action (Event Delegation)
document.getElementById("jobs-container").addEventListener("click", function (event) {
  const clickedElement = event.target;
  const card = clickedElement.closest(".card");
  

  if (!card) return; 

  const status = card.querySelector(".status");

  if (clickedElement.classList.contains("interview")) {
    status.innerText = "Interviewed";
    interviewContainer.appendChild(card);
    updateStat();
  }

  if (clickedElement.classList.contains("rejected")) {
    status.innerText = "Rejected";
    rejectContainer.appendChild(card);
    updateStat();
  }
});

// Dedicated Delete Function
function deleteJob(buttonElement) {
  const card = buttonElement.closest(".card");
  
  if (card) {
    card.remove(); 
    updateStat();  
  }
}

// Stat Update Function
function updateStat() {
  totalStat.innerText = allContainer.children.length;
  interviewStat.innerText = interviewContainer.children.length;
  rejectStat.innerText = rejectContainer.children.length;
}

// Initial Stat Update
updateStat();

