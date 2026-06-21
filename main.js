const body = document.querySelector("body")
const container = document.querySelector("div")
const button = document.querySelector("button")

let squares;

function createSquare(numOfSquares) {
    const containerSize = 500;
    const squareSize = containerSize / numOfSquares;

    for (let i = 0; i < numOfSquares ** 2; i++) {
        let square = document.createElement("div");
        square.classList.add("square");

        square.style.width = squareSize + "px";
        square.style.height = squareSize + "px";
        square.style.backgroundColor = "black";
        container.appendChild(square);
    }

    squares = document.querySelectorAll(".square")

    container.addEventListener("mouseover", (e) => {
        if (e.target.className === "square") {
            e.target.style.backgroundColor = "white"
        }
    })
}

function removeSquare(square) {
    square.forEach(element => {
        element.remove();
    });
}

createSquare(16)

button.addEventListener("click", (e) => {
    numOfSquares = prompt("Enter number of squares: ")
    while (numOfSquares > 100) {
        alert("Over 100, try again.")
        numOfSquares = prompt("Enter number of squares: ")
    }
    removeSquare(squares)
    createSquare(numOfSquares)
})