function volume_sphere() {
    //Write your code here
	let radiusInput = document.getElementById("radius").value;
	let radius = Number(radiusInput);
	let volume = document.getElementById("volume");
	if(radius === "" || !Number.isFinite(radius) || radius<0){
		volume.value = "NaN";
		return;
	}
	let result = (4/3)*Math.PI*(radius ** 3);
	volume.value = result.toFixed(4);
	
  
} 

window.onload = document.getElementById('MyForm').onsubmit = volume_sphere;
