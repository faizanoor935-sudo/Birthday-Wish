/* =========================================
   SCREENS
========================================= */

const openingScreen =
    document.getElementById("openingScreen");

const balloonsScreen =
    document.getElementById("balloonsScreen");

const cakeScreen =
    document.getElementById("cakeScreen");

const messageScreen =
    document.getElementById("messageScreen");

const reasonsScreen =
    document.getElementById("reasonsScreen");

const photosScreen =
    document.getElementById("photosScreen");

const finalScreen =
    document.getElementById("finalScreen");


/* =========================================
   BUTTONS
========================================= */

const openButton =
    document.getElementById("openButton");

const cakeContinueButton =
    document.getElementById(
        "cakeContinueButton"
    );

const loveButton =
    document.getElementById("loveButton");

const reasonsButton =
    document.getElementById("reasonsButton");

const finalButton =
    document.getElementById("finalButton");


/* =========================================
   OPEN SURPRISE
========================================= */

openButton.addEventListener(
    "click",
    function () {

        openingScreen.style.display =
            "none";

        balloonsScreen.style.display =
            "block";

        window.scrollTo(0, 0);

    }
);


/* =========================================
   BALLOONS
========================================= */

const balloons =
    document.querySelectorAll(".balloon");

const balloonMessage =
    document.getElementById(
        "balloonMessage"
    );


let poppedBalloons = 0;

const totalBalloons =
    balloons.length;


balloons.forEach(
    function (balloon) {

        balloon.addEventListener(
            "click",
            function () {

                if (
                    balloon.classList.contains(
                        "popped"
                    )
                ) {
                    return;
                }


                balloon.classList.add(
                    "popped"
                );


                poppedBalloons++;


                const remaining =
                    totalBalloons -
                    poppedBalloons;


                if (remaining > 0) {

                    balloonMessage.textContent =
                        remaining +
                        " balloons left 🎈";

                }


                if (
                    poppedBalloons ===
                    totalBalloons
                ) {

                    balloonMessage.textContent =
                        "All balloons popped! 🎉❤️";


                    setTimeout(
                        function () {

                            balloonsScreen.style.display =
                                "none";

                            cakeScreen.style.display =
                                "block";

                            window.scrollTo(
                                0,
                                0
                            );

                        },
                        900
                    );

                }

            }
        );

    }
);


/* =========================================
   CANDLES
========================================= */

const candles =
    document.querySelectorAll(".candle");

const candleMessage =
    document.getElementById(
        "candleMessage"
    );


let blownCandles = 0;

const totalCandles =
    candles.length;


candles.forEach(
    function (candle) {

        candle.addEventListener(
            "click",
            function () {

                if (
                    candle.classList.contains(
                        "off"
                    )
                ) {
                    return;
                }


                candle.classList.add(
                    "off"
                );


                blownCandles++;


                const remaining =
                    totalCandles -
                    blownCandles;


                if (remaining > 0) {

                    candleMessage.textContent =
                        remaining +
                        " candles left... 🕯️";

                }


                if (
                    blownCandles ===
                    totalCandles
                ) {

                    candleMessage.textContent =
                        "Wish made! 🎂✨❤️";


                    cakeContinueButton.classList.add(
                        "show"
                    );

                }

            }
        );

    }
);


/* =========================================
   CAKE → MESSAGE
========================================= */

cakeContinueButton.addEventListener(
    "click",
    function () {

        cakeScreen.style.display =
            "none";

        messageScreen.style.display =
            "block";

        window.scrollTo(0, 0);

    }
);


/* =========================================
   MESSAGE → REASONS
========================================= */

loveButton.addEventListener(
    "click",
    function () {

        messageScreen.style.display =
            "none";

        reasonsScreen.style.display =
            "block";

        window.scrollTo(0, 0);

    }
);


/* =========================================
   REASONS → PHOTOS
========================================= */

reasonsButton.addEventListener(
    "click",
    function () {

        reasonsScreen.style.display =
            "none";

        photosScreen.style.display =
            "block";

        window.scrollTo(0, 0);

    }
);


/* =========================================
   PHOTOS → FINAL
========================================= */

finalButton.addEventListener(
    "click",
    function () {

        photosScreen.style.display =
            "none";

        finalScreen.style.display =
            "block";

        window.scrollTo(0, 0);

    }
);


/* =========================================
   SMART PHOTO LOADER
========================================= */

function loadPhoto(
    imageId,
    photoNumber
) {

    const image =
        document.getElementById(imageId);


    /*
       Different possible locations
       are checked automatically.
    */

    const possiblePaths = [

        "images/photo" +
            photoNumber +
            ".jpg",

        "images/photo" +
            photoNumber +
            ".jpeg",

        "images/photo" +
            photoNumber +
            ".png",

        "images/photo" +
            photoNumber +
            ".webp",

        "photo" +
            photoNumber +
            ".jpg",

        "photo" +
            photoNumber +
            ".jpeg",

        "photo" +
            photoNumber +
            ".png",

        "photo" +
            photoNumber +
            ".webp"

    ];


    let pathIndex = 0;


    function tryNextImage() {

        if (
            pathIndex >=
            possiblePaths.length
        ) {

            image.alt =
                "Photo not found";

            image.style.display =
                "none";

            return;

        }


        image.src =
            possiblePaths[pathIndex];

        pathIndex++;

    }


    image.onerror =
        function () {

            tryNextImage();

        };


    image.onload =
        function () {

            image.style.display =
                "block";

        };


    tryNextImage();

}


/* =========================================
   LOAD ALL 5 MEMORIES
========================================= */

loadPhoto(
    "photo1",
    1
);

loadPhoto(
    "photo2",
    2
);

loadPhoto(
    "photo3",
    3
);

loadPhoto(
    "photo4",
    4
);

loadPhoto(
    "photo5",
    5
);