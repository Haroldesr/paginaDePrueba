document.getElementById('saludoBtn').addEventListener('click', function () {
  const p = document.getElementById('saludo');
  const fecha = new Date();
  p.textContent = `Hola — hoy es ${fecha.toLocaleDateString()} y son las ${fecha.toLocaleTimeString()}. ¡Gracias por visitar!`;
});
