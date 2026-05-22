const taskInput =
    document.getElementById("taskInput");

const addBtn =
    document.getElementById("addBtn");

const taskList =
    document.getElementById("taskList");

const aiSuggestion =
    document.getElementById("aiSuggestion");


// AI Suggestions

const suggestions = [

    "Start with the hardest task first.",

    "Complete small tasks quickly.",

    "Take short breaks after studying.",

    "Focus on one task at a time.",

    "Stay consistent and productive."
];


// Add Button Event

addBtn.addEventListener("click", function(){

    // Get input value

    const taskText = taskInput.value;

    // Empty input check

    if(taskText === ""){

        alert("Please enter a task");

        return;
    }

    // Create list item

    const li = document.createElement("li");

    li.classList.add("task");

    // Add task text + delete button

    li.innerHTML = `
        <span>${taskText}</span>

        <button class="deleteBtn">
            Delete
        </button>
    `;

    // Complete task

    li.querySelector("span").addEventListener("click", function(){

        li.classList.toggle("completed");

    });

    // Delete task

    li.querySelector(".deleteBtn").addEventListener("click", function(){

        li.remove();

    });

    // Add task to list

    taskList.appendChild(li);

    // Clear input

    taskInput.value = "";

    // Random AI Suggestion

    const randomSuggestion =
        suggestions[Math.floor(Math.random() * suggestions.length)];

    aiSuggestion.innerText = randomSuggestion;

});