// Horloge à part : un « worker » n'est pas ralenti comme la page quand l'écran s'éteint
setInterval(() => postMessage(0), 250);
