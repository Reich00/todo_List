
$(document).ready(function() {
  const saved = JSON.parse(localStorage.getItem("tasks") || "[]");
  saved.forEach(taskHtml => {
    $("ul").append("<li class='contenu'>" + taskHtml + "</li>");
  });
});


const taskAdded = [];
let inputTask;
/*
$("#task-input").keydown(function(event){
    
    console.log(event.key);
     inputTask = $("#task-input").val();
     if (event.key === "Enter" && inputTask !== "" ){
       
    $("ul").append("<li>"+ inputTask + "<span><i class='fa-solid fa-square-check check'></i><i class='fa-solid fa-trash trash'></i></span></li>");
    //$("#task-input").val("");
    }
    
});
*/
 
$(".button").on("click", function(){
    inputTask = $("#task-input").val();
    if (inputTask !== ""){
        taskAdded.push(inputTask);
    $("ul").append("<li class='contenu'><i class='fa-regular fa-square square uncheck'></i>"+ inputTask +"<i class='fa-solid fa-trash trash'></i></li>");

    $("#task-input").val("");
    saveTasks();
    } 
});

$("ul").on("click", function(event){
    // console.log(event.target);
    if (event.target.matches(".trash")){
        $(event.target).closest("li").remove();
    }
   
    saveTasks();
})
/*
$("ul").on("click", function(event){
   
    if (event.target.matches(".uncheck")){
        $(event.target).closest("li").toggleClass("checked-task");
        //$(event.target).closest("li").html("<i class='fa-solid fa-square-check .uncheck'></i></i>"+ inputTask +"<i class='fa-solid fa-trash trash'></i>");
        
    }
   
})*/


$("ul").on("click", ".uncheck", function() {
  $(this)
    .toggleClass("fa-square fa-square-check")
    .toggleClass("fa-regular fa-solid");
  $(this).closest("li").toggleClass("checked");
  saveTasks();
});


function saveTasks() {
  const tasks = [];
  $("ul li").each(function() {
    tasks.push($(this).html());
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


