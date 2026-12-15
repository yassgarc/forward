// FUNCTIONS

// Replicate all elements of the area input

function createArea(Area) {
    const li = document.createElement("li");
    li.classList.add("areas-elements");

    const AreaIcons = document.createElement("div");
    AreaIcons.classList.add("area-icons");
    
    const AreaExpand = document.createElement("div");
    AreaExpand.classList.add("area-expand");

    const expandIcon = document.createElement("img");

    expandIcon.src = "dropdown-arrow.svg" ;
    expandIcon.alt = "expand-btn";
    expandIcon.classList.add("expand-btn");
    expandIcon.height = 15;
    expandIcon.style.width = "auto";

    const H3Element = document.createElement("h3");
    H3Element.classList.add("area-title");
    H3Element.append(Area);

    const deleteIcon = document.createElement("img");

    deleteIcon.src = "delete-icon.svg";
    deleteIcon.alt = "delete-btn";
    deleteIcon.classList.add("delete-btn");
    deleteIcon.height = 15;
    deleteIcon.style.width = "auto";

    const IdentityList = document.createElement("ul");
    IdentityList.classList.add("identity-list");

    const Form = document.createElement("form");
    Form.classList.add("identity-form");

    const Input = document.createElement("input");
    
    Input.type = "text";
    Input.classList.add("add-identity");
    Input.required = "true";
    Input.placeholder = "What is your new identity?"

    const Button = document.createElement("button");
    Button.type = "submit";
    Button.classList.add("add-identity-btn")
    Button.innerText = "Add identity";

    li.append(AreaIcons, IdentityList);
    AreaIcons.append(AreaExpand, deleteIcon);
    AreaExpand.append(expandIcon, H3Element);
    Form.append(Input, Button);
    IdentityList.append(Form);

    return li; 
};

// Create identity 

function createIdentity(text) {
    const li = document.createElement("li");
    li.classList.add("identity-elements");

    const p = document.createElement("p");
    p.classList.add("identity-text");

    const deleteIcon = document.createElement("img");

    deleteIcon.src = "delete-icon.svg";
    deleteIcon.alt = "delete-btn";
    deleteIcon.classList.add("delete-btn");
    deleteIcon.height = 15;
    deleteIcon.style.width = "auto";

    p.append(`${text}`);
    li.append(p, deleteIcon);
    return li;
    
}


const AreaList = document.querySelector("#areas-list");

AreaList.addEventListener("submit", function(e){
    e.preventDefault();

    const selectedIdentityList = e.target.closest("ul");
    const textArea = selectedIdentityList.querySelector("input");

 
        const text = textArea.value.trim();
        if (text === "") return;

        selectedIdentityList.appendChild(createIdentity(text));
        textArea.value = "";
 
    
});



// Show sub class list

function toggleBtn(IdentityList){
    if(IdentityList.classList.contains("visible")){
        IdentityList.classList.remove("visible")
    } else {
        IdentityList.classList.add("visible")
    }
};


// ADDING AREAS

// const AreaList = document.querySelector("#areas-list");
const AreaForm = document.querySelector("#areas-form");
const AreaInput = document.querySelector("#add-area");

AreaForm.addEventListener("submit", function(e){
    e.preventDefault();

    const Area = AreaInput.value.trim();
    if (Area === "") return;
    
    AreaList.appendChild(createArea(Area));
    AreaInput.value = "";

});

//EXPAND AREAS

AreaList.addEventListener("click", function(e){

    if(e.target.classList.contains("expand-btn")) {
        const AreaElements = e.target.closest("li");
        const IdentityList = AreaElements.querySelector(".identity-list");
        toggleBtn(IdentityList);
    }
    
});

//DELETE BUTTON

document.querySelector("main").addEventListener("click", function(e){
    if(e.target.classList.contains("delete-btn")) {
        e.target.closest("li").remove();
    }
});

//CREATE A GOAL

function createGoal(Goal) {
    const li = document.createElement("li");
    li.classList.add("goal-elements");
    
    const p = document.createElement("p");
    p.classList.add("goal-text");

    const goalTools = document.createElement("div");
    goalTools.classList.add("goal-priority");
    
    const prioritySelector = document.createElement("select");
    prioritySelector.classList.add("priority-selector");

    const optionHigh = document.createElement("option");
    optionHigh.value = "high";
    optionHigh.classList.add("high");
    optionHigh.innerText = "High";


    const optionMedium = document.createElement("option");
    optionMedium.value = "medium";
    optionMedium.classList.add("medium");
    optionMedium.innerText = "Medium";
    
    const optionLow = document.createElement("option");
    optionLow.value = "low";
    optionLow.classList.add("low");
    optionLow.innerText = "Low";
    
    const date = document.createElement("input");
    date.type = "date";
    date.classList.add("date");

    const deleteIcon = document.createElement("img");

    deleteIcon.src = "delete-icon.svg";
    deleteIcon.alt = "delete-btn";
    deleteIcon.classList.add("delete-btn");
    deleteIcon.height = 15;
    deleteIcon.style.width = "auto";
    
    prioritySelector.append(optionHigh, optionMedium, optionLow);
    goalTools.append(prioritySelector, date, deleteIcon);
    p.append(Goal);
    li.append(p, goalTools);

    return li;
}


const goalsForm = document.querySelector("#goals-form");

goalsForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const goalsList = document.querySelector("#goals-list");
    const Goal = document.querySelector("#add-goal").value.trim();
    if (Goal === "") return;

    goalsList.append((createGoal(Goal)));
    document.querySelector("#add-goal").value = "";
    
})

// CREATE A TASK LIST ON THE SIDE AND THE SCROLLER

// const TasklistList = document.querySelector("#tasklist-list");

// TasklistList.addEventListener("submit",)

// CREATE A SCROLLER


const scroller = document.querySelector('#scroller');
let isDown = false, startX = 0, startScroll = 0;

scroller.addEventListener('pointerdown', (e) => {
  isDown = true;
  startX = e.clientX;
  startScroll = scroller.scrollLeft;
  scroller.classList.add('dragging');
  scroller.setPointerCapture(e.pointerId);
});

scroller.addEventListener('pointermove', (e) => {
  if (!isDown) return;
  scroller.scrollLeft = startScroll - (e.clientX - startX);
});

const stop = () => {
  isDown = false;
  scroller.classList.remove('dragging');
};
scroller.addEventListener('pointerup', stop);
scroller.addEventListener('pointercancel', stop);









