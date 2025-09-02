function evall(expr) {
  if (typeof expr === "string") {
    return expr;
  }

  const operator = expr[0];
  const left = evall(expr[1])
  const right = evall(expr[2])
  return `(${left} ${operator} ${right})`; ;

}
expression = ["OR", ["<", "a", "b"], ["AND", ["==", "c", "d"], ["!=", "e", "f"]]]
const a = evall(expression)
console.log(a)