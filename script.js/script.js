/*
EDABIT
Seven BOOM
Créez une fonction qui prend un tableau de nombres et renvoie vrai "Boom!"
si le chiffre 7 apparaît dans le tableau. 
Sinon, renvoyez faux "there is no 7 in the array".
*/

function sevenBoom(arr) {
for (i = 0; i < arr.length; i++) {
if (String(arr[i]).includes("7")) {
return "Boom!"
}
}
return "there is no 7 in the array"
}
