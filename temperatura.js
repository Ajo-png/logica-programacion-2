const getTemperature = () => {
  const input = prompt("Ingresa temperatura en Celsius");
  const celsius = Number(input);
  
  if (isNaN(celsius)) {
    alert("Error: Debes ingresar un número válido");
    return getTemperature();
  }
  
  return celsius;
};

const celsius = getTemperature();

const farenheit = (celsius) => (celsius * 1.8) + 32;

const kelvin = (celsius) => celsius + 273.15;

console.log(`${celsius} ºC = ${farenheit(celsius)} ºF = ${kelvin(celsius)} K`);