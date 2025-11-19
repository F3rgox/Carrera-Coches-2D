var Terminado = {
    create: function(){
        // Fondo de color rojo
        juego.stage.backgroundColor = "#990000";
        
        // Mensaje de Game Over
        var mensaje = juego.add.text(juego.width/2, 150, "¡PERDISTE!", {font: "bold 32px Arial", fill: "#ffffff", align: "center"});
        mensaje.anchor.setTo(0.5);
        
        // Mensaje de Vuelve a intentarlo
        var submensaje = juego.add.text(juego.width/2, 350, "Vuelve a intentarlo\n\nClick para reiniciar", {font: "20px Arial", fill: "#ffffff", align: "center"});
        submensaje.anchor.setTo(0.5);
        // Efecto de parpadeo
        juego.add.tween(submensaje).to({alpha: 0}, 800, Phaser.Easing.Linear.None, true, 0, 1000, true);

        // Detectar click para volver a jugar
        juego.input.onDown.addOnce(this.reiniciar, this);
    },

    reiniciar: function(){
        // Reiniciamos las variables globales importantes
        puntos = 0;
        vidas = 3;
        nivel = 1;
        velocidadEnemigo = 200;
        
        // Volvemos a cargar el juego
        juego.state.start('Juego');
    }
};