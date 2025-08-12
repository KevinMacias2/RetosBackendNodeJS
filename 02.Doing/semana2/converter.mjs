import inquirer from "inquirer";
import boxen from "boxen";
import chalk from "chalk";
import { exportCelsiusToFahrenheit, exportFahrenheitToCelsius } from "./temperatura.js";

async function iniciar() {


    while (true) {
        
        const respuestas = await inquirer.prompt([
            {
                type: "list",
                name: "tipo",
                message: chalk.green("¿Qué conversión deseas realizar?"),
                choices: ['Celsius a Fahrenheit', 'Fahrenheit a Celsius', 'Salir']
            },
            {
                type: "number",
                name: "grados",
                message: chalk.blue("Ingresa el valor a convertir:"),

                when: (answers) => answers.tipo !== 'Salir'
            }
        ]);

        const { tipo, grados } = respuestas;

        if (tipo === 'Salir') {
            console.log(chalk.yellow(boxen('¡Hasta luego!', {padding: 1, borderStyle: 'double', title: 'Salida'})));
            break; 
        }

        let msg = '';
        if (tipo === 'Celsius a Fahrenheit') {
            const resultado = exportCelsiusToFahrenheit(grados).toFixed(2);
            msg = `${grados}°C son ${resultado}°F`;
        } else {
            const resultado = exportFahrenheitToCelsius(grados).toFixed(2);
            msg = `${grados}°F son ${resultado}°C`;
        }
        
        mostrarResultado(msg);

        console.log('\n' + chalk.cyan('-'.repeat(40)) + '\n'); 
    }
}

function mostrarResultado(mensaje) {
    console.log(
        chalk.bgHex('#6B6863').bold(
            boxen(mensaje, { padding: 1, borderStyle: 'double', title: 'Resultado' })
        )
    );
}


iniciar();