// Form Validation
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill out all fields!");
        return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
        alert("Please enter a valid email!");
        return;
    }

    alert("Form submitted successfully!");
    this.reset();
});

// To-Do List
function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = taskText;

    // Delete button for TO-Do List
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(deleteBtn);
    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}

// Image Gallery 
function addImage() {
    const imgURL = document.getElementById("imgURL").value.trim();

    if (imgURL === "") {
        alert("Please enter an image URL!");
        return;
    }

    const wrapper = document.createElement("div");
    wrapper.className = "image-wrapper";

    const img = document.createElement("img");
    img.src = imgURL;
    img.alt = "User Image";

    // Delete button for image
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.onclick = function () {
        wrapper.remove();
    };

    wrapper.appendChild(img);
    wrapper.appendChild(deleteBtn);
    document.getElementById("gallery").appendChild(wrapper);

    document.getElementById("imgURL").value = "";
}
