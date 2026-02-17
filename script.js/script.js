/*
EDABIT
Exercice Difficile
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


/*
EDABIT
Exercice Difficile
Impair contre Pair
Créez une fonction qui détermine si un nombre est impair ou pair . 
Un nombre est impair si la somme de ses chiffres est impaire, et un nombre est pair si la somme de ses chiffres est paire.
Si le nombre est impair , retournez vrai "Oddish". Sinon, retournez faux "Evenish".
Par exemple, oddishOrEvenish(121)devrait renvoyer "Evenish", puisque 1 + 2 + 1 = 4. oddishOrEvenish(41)devrait renvoyer "Oddish", puisque 4 + 1 = 5.
*/

function oddishOrEvenish(num) {
let total = 0
let ntostr = num.toString()
for(i=0; i<ntostr.length; i+=1)
{total=total+Number(ntostr[i])}
if (total%2==0){
return "Evenish"
}
else{
return "Oddish"
}
}

