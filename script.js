
window.onload = function () {
    const canvas = document.getElementById('snowflake-canvas');
    const ctx = canvas.getContext('2d');
    const catButton = document.getElementById('circle');

    // Настройки снегопада
    const config = {
        count: 75,          // Количество снежинок на экране
        minRadius: 1,       // Минимальный размер снежинки (px)
        maxRadius: 4,       // Максимальный размер снежинки (px)
        minSpeed: 0.5,      // Минимальная скорость падения
        maxSpeed: 2.0,      // Максимальная скорость падения
        color: 'rgba(255, 255, 255, 0.8)' // Цвет снежинок
    };

    let snowflakes = [];
    let width = window.innerWidth;
    let height = window.innerHeight;

    let catAngle = 0;
    let catIsPlaying = false;
    let catAnimId = null;

    function toggleMusic() {
        const catButton = document.getElementById('circle');
        const catImg = document.getElementById('cat-img');
        const music = document.getElementById('bg-music');

        // Функция, которая крутит картинку покадрово
        function doRotation() {
            if (!catIsPlaying) return;
            catAngle += 0.2; // Скорость вращения
            if (catAngle >= 360) catAngle = 0;
            catImg.style.transform = `rotate(${catAngle}deg)`;
            catAnimId = requestAnimationFrame(doRotation);
        }

        // Логика переключения по клику
        if (music.paused) {
            music.play().catch(err => console.log("Браузер заблокировал звук:", err));
            catIsPlaying = true;
            catButton.classList.add('playing');
            doRotation();
        } else {
            music.pause();
            catIsPlaying = false;
            catButton.classList.remove('playing');
            cancelAnimationFrame(catAnimId);
        }
    }

    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }

    class Snowflake {
        constructor() {
            this.reset();
            this.y = Math.random() * height; // Случайная начальная высота при первой загрузке
        }

        reset() {
            this.x = Math.random() * width;
            this.y = -Math.random() * 20;
            this.radius = Math.random() * (config.maxRadius - config.minRadius) + config.minRadius;
            this.speed = Math.random() * (config.maxSpeed - config.minSpeed) + config.minSpeed;
            this.density = Math.random() * 2; // Эффект «покачивания» ветра
        }

        update() {
            this.y += this.speed;
            this.x += Math.sin(this.y / 30) * 0.5; // Плавное смещение влево/вправо

            // Если снежинка упала за экран, генерируем её заново сверху
            if (this.y > height + 5 || this.x > width + 5 || this.x < -5) {
                this.reset();
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = config.color;
            ctx.fill();
        }
    }

    function init() {
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        for (let i = 0; i < config.count; i++) {
            snowflakes.push(new Snowflake());
        }

        animate();
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < snowflakes.length; i++) {
            snowflakes[i].update();
            snowflakes[i].draw();
        }

        requestAnimationFrame(animate);
    }

    // Запуск после полной загрузки DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    catButton.addEventListener('click', toggleMusic);

}
