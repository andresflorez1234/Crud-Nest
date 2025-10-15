export let name = "Andres";
export const age: number = 18;
export const isValid: boolean = true;

name = "Felipe";
// name = 123; // Error
// name = true // Error


export const templateString = `Esto es 
un String multimedia que puede tener 
"dobles", 
'simples',
inyectar valores: ${name}
expresiones ${1 + 1}
numeros ${age}
boleanos ${isValid}`

console.log(templateString);
