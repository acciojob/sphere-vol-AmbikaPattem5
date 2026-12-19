function volume_sphere() {
    //Write your code here
	let radius = document.getElementById("radius").value;
	if(radius >=0 typeof(radius) == Number){
	let volume = document.getElementById("volume");
	voume.textContent = Number(Math.floor((4/3)*3.14*(radius ** 3)).tofixed(4));
	}
	else{
		voume.textContent = "NaN"
	}
  
} 

window.onload = document.getElementById('MyForm').onsubmit = volume_sphere;
