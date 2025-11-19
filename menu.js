var Menu = {
    preload: function(){
        // Aquí podrías cargar una imagen de fondo para el menú si quieres
        juego.load.image('fondoMenu', 'img/fondo-menu.png'); 
        //juego.stage.backgroundColor = '#2c3e50'; // Color de fondo elegante
    },

    create: function(){
        // 2. MOSTRAR EL FONDO (¡IMPORTANTE: Esto va primero!)
        // (x=0, y=0, ancho, alto, clave_imagen)
        juego.add.sprite(0, 0, 'fondoMenu');

        // 3. Título del juego (se pintará ENCIMA del fondo)
        var titulo = juego.add.text(juego.width/2, 100, "CARRERA!!!", {font: "bold 32px Arial", fill: "#000000ff", align: "center"});
        titulo.anchor.setTo(0.5);
        
        // 4. Tu Nombre y Apellido
        var nombre = juego.add.text(juego.width/2, 200, "Por: Diego Gallardo", {font: "bold 18px Arial", fill: "#684209ff", align: "center"});
        nombre.anchor.setTo(0.5);

        // 5. Instrucción para jugar
        var textoIniciar = juego.add.text(juego.width/2, 400, "Haz Click para Iniciar", {font: "20px Arial", fill: "#000000ff", align: "center"});
        textoIniciar.anchor.setTo(0.5);

        // Efecto de parpadeo
        juego.add.tween(textoIniciar).to({alpha: 0}, 800, Phaser.Easing.Linear.None, true, 0, 1000, true);

        // 6. Detectar el clic
        juego.input.onDown.addOnce(this.iniciarJuego, this);
    },

    iniciarJuego: function(){
        // Al hacer clic aquí, el navegador ya permite el audio
        juego.state.start('Juego');
    }
};