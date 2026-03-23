const scenes=["scene1","scene2","scene3","scene4","scene5"];
let index=0;
function nextScene(){
if(index<scenes.length-1){
document.getElementById(scenes[index]).classList.add("hidden");
index++;
document.getElementById(scenes[index]).classList.remove("hidden");
}}
setInterval(nextScene,5000);
