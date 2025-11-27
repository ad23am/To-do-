document.querySelectorAll("button").forEach(function(items) {

        items.onclick = function() {
            document.querySelector("#text").style.color = items.dataset.color
        }
    })
    // ============================================
    // ============================================
document.querySelector(".toDo").addEventListener("submit", function(event) {
    var work = document.querySelector(".works").value;
    var myLi = document.createElement("li");
    if (work == "") {
        alert("invalid data");
        return false

    }
    myLi.innerHTML = work;
    document.querySelector("ol").append(myLi);
    event.preventDefault();
    document.querySelector(".works").value = ""
});