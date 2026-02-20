let numSelected = null;
const tileSelected = null;

let error = 0;
const board = [
  "--74916-5",
  "2---6-3-9",
  "-----7-1-",
  "-586----4",
  "--3----9-",
  "--62--187",
  "9-4-7---2",
  "67-83----",
  "81--45---",
];
const solution = [
  "387491625",
  "241568379",
  "569327418",
  "758619234",
  "123784596",
  "496253187",
  "934176852",
  "675832941",
  "812945763",
];
window.onload = function () {
  setGame();
};

function setGame() {
  //digit 1-9
  for (let i = 1; i <= 9; i++) {
    let number = document.createElement("div");
    number.id = i;
    number.innerText = i;
    number.classList.add("number");
    number.addEventListener("click", selectNumber);
    document.getElementById("digits").appendChild(number);
  }
  //board 9x9
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      let tile = document.createElement("div");
      tile.id = r.toString() + "-" + c.toString();
      tile.classList.add("tile");
      if (board[r][c] != "-") {
        tile.innerText = board[r][c];
        tile.style.backgroundColor = "#48424274";
      }
      if (r == 2 || r == 5) {
        tile.style.borderBottom = "2px solid black";
      }
      if (c == 2 || c == 5) {
        tile.style.borderRight = "2px solid black";
      }
      tile.addEventListener("click", selectTile);
      document.getElementById("board").appendChild(tile);
    }
  }
}

function selectNumber() {
  if (numSelected != null) {
    numSelected.classList.remove("number-selected");
  }
  numSelected = this;
  numSelected.classList.add("number-selected");
}

function selectTile() {
  if (numSelected) {
    let coords=this.id.split("-");//["0","0"]
    let r=parseInt(coords[0])
    let c=parseInt(coords[1])
    if(solution[r][c]!=numSelected.id){
        error+=1;
        document.getElementById("errors").innerText=error;
    }else{
        this.innerText=numSelected.id;
    }
  }
}
