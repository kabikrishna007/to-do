const ibox=document.getElementById("ibox")
const listOrder=document.getElementById("listOrder")

function AddTask() {
    if (ibox.value.trim() === '') {
        alert("Write something!");
    } else {
        let li = document.createElement("li");
        li.innerHTML = ibox.value;
        listOrder.appendChild(li);
        let span= document.createElement("span")
        span.innerHTML = "\u00d7";
        ibox.value = "";
        li.appendChild(span)
        ;

        li.addEventListener("click", function () {
            li.classList.toggle("done");
        });
    }
    ibox.value=" ";
    savepoint();
}

listOrder.addEventListener("click",function(e){
    if (e.target.tagName === "LI"){
        e.target.classList.toggle("done");
        savepoint()
    }
    else if(e.target.tagName==="SPAN"){
        e.target.parentElement.remove();
        savepoint()
    }
}, false)
function savepoint(){
    localStorage.setItem("data", listOrder.innerHTML)
}

function showpoint(){
    listOrder.innerHTML=localStorage.getItem("data")
}
showpoint()

const submit = document.getElementById("submit");

submit.addEventListener("click", function () {
    const tasks = document.querySelectorAll("#listOrder li");
    const allChecked = Array.from(tasks).every(task => task.classList.contains("done"));

    if (tasks.length === 0) {
        alert("No tasks available!");
    } else if (!allChecked) {
        alert("Do the check points and hit submit");
    } else {
        const content = "the day is over\nJinga la la";
        const blob = new Blob([content], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        window.open(url, "_blank");
    }
});

