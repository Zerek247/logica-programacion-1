function iniciarPrograma() {
    const num1 = parseFloat(prompt("Ingresa el primer número:"));
    const num2 = parseFloat(prompt("Ingresa el segundo número:"));
    const num3 = parseFloat(prompt("Ingresa el tercer número:"));
    const resultadoDiv = document.getElementById('resultado');
    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
        alert("Error: Debes ingresar tres números válidos.");
        resultadoDiv.innerHTML = "<p style='color: red;'>Ingresa solo números.</p>";
        return;
    }
    if (num1 === num2 && num2 === num3) {
        const mensaje = "Los tres números son iguales.";
        console.log(mensaje);
        resultadoDiv.innerHTML = `<p>${mensaje}</p>`;
        return;
    }
    const numeros = [num1, num2, num3];
    const ordenMayorMenor = [...numeros].sort((a, b) => b - a);
    const ordenMenorMayor = [...numeros].sort((a, b) => a - b);
    console.log("Ordenados de mayor a menor:", ordenMayorMenor.join(', '));
    console.log("Ordenados de menor a mayor:", ordenMenorMayor.join(', '));
    resultadoDiv.innerHTML = `
        <p>Números ordenados de mayor a menor: ${ordenMayorMenor.join(', ')}</p>
        <p>Números ordenados de menor a mayor: ${ordenMenorMayor.join(', ')}</p>
    `;
}