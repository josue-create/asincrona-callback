function promesa(){
	console.log('People number 1 ');
	const peoplePromise = new Promise ((resolver) => setTimeout(() => resolver(), 3000));
	peoplePromise.then(() => alert('People numbre 2 '));
	console.log('People number 3');
	console.log('People number 4');

	const peopledos = new Promise ((resolver) => setTimeout(() => resolver(), 5000));
	peoplePromise.then(() => alert('People numbre 5'));

	console.log('People number 6');
	console.log('People number 7');
	console.log('People number 8');

}
	function limpiar() {
	console.log("promesa").reset();}
