var fondo;
var carro;
var cursores;
var enemigos;
var timer;

var gasolinas;
var timerGasolina;
// Variables para los sonidos
var musicaFondo;
var sonidoChoque;
var sonidoPuntos;

var puntos;
var vidas;
var txtPuntos;
var txtVidas;
// NUEVO: Variables para controlar la dificultad
var velocidadEnemigo = 200; // Velocidad inicial
var nivel = 1;

var Juego = {

    preload: function(){
        juego.load.image('bg', 'img/bg.png');
        juego.load.image('carro', 'img/carro.png');
        juego.load.image('carroMalo', 'img/carroMalo.png');
        juego.load.image('gasolina', 'img/gas.png');
        // Audios
        juego.load.audio('musicaFondo', 'sounds/musica-fondo.mp3'); 
        juego.load.audio('sonidoChoque', 'sounds/choque.mp3');
        juego.load.audio('sonidoPuntos', 'sounds/coin.mp3');

        juego.forceSingleUpdate = true;
    },
    create: function(){
        fondo = juego.add.tileSprite(0, 0, 290, 540, 'bg');

        carro = juego.add.sprite(juego.width/2, 496, 'carro');
        carro.anchor.setTo(0.5);
        
        juego.physics.arcade.enable(carro);

        enemigos = juego.add.group();
        juego.physics.arcade.enable(enemigos, true);
        enemigos.enableBody = true;
        enemigos.createMultiple(20, 'carroMalo');
        enemigos.setAll('anchor.x', 0.5);
        enemigos.setAll('anchor.y', 0.5);
        enemigos.setAll('outOfBoundsKill', true);
        enemigos.setAll('checkWorldBounds', true);

        gasolinas = juego.add.group();
        juego.physics.arcade.enable(gasolinas, true);
        gasolinas.enableBody = true;
        gasolinas.createMultiple(20, 'gasolina');
        gasolinas.setAll('anchor.x', 0.5);
        gasolinas.setAll('anchor.y', 0.5);
        gasolinas.setAll('outOfBoundsKill', true);
        gasolinas.setAll('checkWorldBounds', true);

        timer = juego.time.events.loop(1500, this.crearCarroMalo, this);

        timerGasolina = juego.time.events.loop(2000, this.crearGasolina, this);

        cursores=juego.input.keyboard.createCursorKeys();
        // NUEVO: Configurar e iniciar la música de fondo
        musicaFondo = juego.add.audio('musicaFondo');
        musicaFondo.loop = true; // Para que se repita infinitamente
        musicaFondo.play();

        // Inicializar sonidos de efectos
        sonidoChoque = juego.add.audio('sonidoChoque');
        sonidoPuntos = juego.add.audio('sonidoPuntos');

        // NUEVO: Inicializamos los valores
        puntos = 0;
        vidas = 3;

        // NUEVO: Ponemos los textos en pantalla
        txtPuntos = juego.add.text(20, 20, "Puntos: 0", {font: "14px Arial", fill: "#ffffff"});
        txtVidas = juego.add.text(200, 20, "Vidas: 3", {font: "14px Arial", fill: "#ffffff"});
    },
    update: function(){
        fondo.tilePosition.y += 3;
        // NUEVO: Detección de colisiones
        // overlap(quien, conQuien, funcionLlamada, processCallback, contexto)
        juego.physics.arcade.overlap(carro, enemigos, this.chocarEnemigo, null, this);
        juego.physics.arcade.overlap(carro, gasolinas, this.cogerGasolina, null, this);
        if (cursores.right.isDown && carro.position.x<245)
        {
            carro.position.x += 5;
        }
        else if (cursores.left.isDown && carro.position.x>45)
        {
            carro.position.x -= 5;
        }
    },
    crearCarroMalo: function(){
        var position = Math.floor(Math.random()*3)+1;
        var enemigo = enemigos.getFirstDead();
        
        if (enemigo) {
            enemigo.physicsBodyType = Phaser.Physics.ARCADE;
            enemigo.reset(position*73, 0);
            
            // MODIFICADO: Ahora usa la variable velocidadEnemigo
            enemigo.body.velocity.y = velocidadEnemigo; 
            enemigo.anchor.setTo(0.5);

            // NUEVO: Si es Nivel 2, los pintamos de rojo para que sean "diferentes"
            if (nivel == 2) {
                enemigo.tint = 0xff0000; // Tinte Rojo
            } else {
                enemigo.tint = 0xffffff; // Color normal (blanco/original)
            }
        }
    },
    crearGasolina: function(){
        var position = Math.floor(Math.random()*3)+1;
        var gasolina = gasolinas.getFirstDead();
        // Verificar si hay gasolina disponible antes de configurar
        if (gasolina) {
            gasolina.physicsBodyType = Phaser.Physics.ARCADE;
            gasolina.reset(position*73, 0);
            gasolina.body.velocity.y = 200;
            gasolina.anchor.setTo(0.5);
        }
    },
    // NUEVO: Función que se activa al chocar con un enemigo
    chocarEnemigo: function(b, m){
        m.kill(); 
        sonidoChoque.play(); 
        
        // NUEVO: Restar vida y actualizar texto
        vidas -= 1;
        txtVidas.text = "Vidas: " + vidas;

        // Efecto visual simple (parpadeo rojo) para reemplazar el shake que fallaba
        juego.stage.backgroundColor = "#ff0000";
        juego.time.events.add(100, function() { juego.stage.backgroundColor = "#000000"; }, this);

        // Verificar si perdió
        if(vidas <= 0){
            juego.state.start('Terminado'); // Te manda a la pantalla de fin (si la tienes)
            // Si no tienes el archivo 'Terminado' aún, usa esto temporalmente:
            // alert("PERDISTE");
            // location.reload();
        }
    },

    // NUEVO: Función que se activa al tocar la gasolina
    cogerGasolina: function(b, g){
        g.kill(); 
        sonidoPuntos.play(); 
        
        puntos += 1; 
        txtPuntos.text = "Puntos: " + puntos;

        // LÓGICA DE NIVELES
        // Si llegamos a 3 puntos y estamos en nivel 1...
        if(puntos == 3 && nivel == 1){
            nivel = 2;
            velocidadEnemigo = 450; // ¡Aumentamos la velocidad! (antes era 200)
            
            // Opcional: Hacer que aparezcan más rápido también
            timer.delay = 1000; 

            // Mensaje visual temporal
            var txtNivel = juego.add.text(juego.width/2, juego.height/2, "¡NIVEL 2!", {font: "bold 40px Arial", fill: "#ff0000", align: "center"});
            txtNivel.anchor.setTo(0.5);
            // Desaparecer el texto después de 2 segundos
            juego.time.events.add(2000, function() { txtNivel.destroy(); }, this);
        }

        // Si llegamos a 6 puntos (por ejemplo), GANASTE
        if(puntos == 6){
             // Aquí luego pondremos la pantalla de "Ganaste"
             alert("¡GANASTE EL JUEGO!");
             location.reload(); 
        }
    }
};