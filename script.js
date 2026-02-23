const inputBox = document.getElementById("inputBox");
const characterCount = document.getElementById("charCount");
const wordCount = document.getElementById("wordCount");
const sentenceCount = document.getElementById("SenteceCount");
const excludeSpace = document.getElementById("excludeSpace");
const charLimit = document.getElementById("charLimit");
const limitBox = document.getElementById("limitBox");
const alt = document.querySelector(".alert");
const altTxt = document.getElementById("alertText");
const listCon = document.querySelector(".listContainer");
const smText = document.getElementById("smText");
let smtxt = true;

let theme = true;

let show = false;
charLimit.addEventListener("click", () => {
  if (!show) {
    limitBox.style.display = "flex";
    show = true;
  } else {
    limitBox.style.display = "none";
    show = false;
  }
});

let cOver;
let c;

inputBox.addEventListener("input", () => {
  let text = inputBox.value.toUpperCase();

  function charOver() {
    if (charLimit.checked && limitBox.value < text.length) {
      inputBox.style.boxShadow = "0px 0px 5px 2px #FE8159";
      inputBox.style.border = "1px solid #FE8159";
      alt.style.display = "flex";
      altTxt.innerText = `Limit reached! Your text exceeds ${limitBox.value} characters`;
      inputBox.setAttribute("readonly", "");
    } else {
      inputBox.style.removeProperty("box-shadow");
      inputBox.style.removeProperty("border");
      alt.style.display = "none";
      inputBox.removeAttribute("readonly");
    }
  }
  charOver();
  cOver = charOver;

  function char() {
    let excludeText = "";
    if (excludeSpace.checked) {
      text.split("").forEach((e) => {
        if (e !== " ") {
          excludeText += e;
        }
      });
      characterCount.innerText = excludeText.length;
    } else {
      characterCount.innerText = text.split("").length;
    }
  }
  char();
  c = char;

// word count
  let word = [];
  text.split(" ").forEach((e) => {
    if (e.length > 0) {
      word.push(e);
    }
  });
  wordCount.innerText = word.length;

// sentence count
  sentenceCount.innerText = text.trim().split(". ").length;
  if (text.length < 1) {
    sentenceCount.innerText = "0";
  }

// reading Time
const readingtime = document.querySelector(".readingTime")
if(word.length < 100){
  readingtime.textContent = "Approx. reading time: < 1 minute"
}else if(word.length <200){
  readingtime.textContent = "Approx. reading time: < 2 minute"
}else if(word.length <300){
  readingtime.textContent = "Approx. reading time: < 3 minute"
}else if(word.length <400){
  readingtime.textContent = "Approx. reading time: < 4 minute"
}else if(word.length <500){
  readingtime.textContent = "Approx. reading time: < 5 minute"
}else{
  readingtime.textContent = "Approx. reading time: > 5 minute"
}

  // Density section

  // remove number,space,special char,dote(.)
  let onlychar = text.replace(/[\d\W\s\.]/g, "");

  // count the char
  let countObj = {};
  for (const element of onlychar) {
    countObj[element] = (countObj[element] || 0) + 1;
  }

  //density ber sorted
  const sortedArr = Object.entries(countObj).sort((a, b) => b[1] - a[1]);
  const sortedObj = Object.fromEntries(sortedArr);

  //density ber added
  listCon.innerHTML = "";
  for (const key in sortedObj) {
    let parcentage = ((sortedObj[key] / onlychar.length) * 100).toFixed(2);

    listCon.innerHTML += `<div class="list-item">
          <span class="letter">${key.toUpperCase()}</span>
          <div class="bar">
            <div class="fill" style="width: ${parcentage}%"></div>
          </div>
          <span class="percentage">${sortedObj[key]}(${parcentage}%)</span>
        </div>`;
  }

//   ber color change
  if(!theme){
    document.querySelectorAll(".bar").forEach((item) => {
      item.style.background = "#F2F2F7";
    });
  }

  // extra density ber section

  //whithout ber text show or hide
  const densityText = document.querySelector(".text");
  if (listCon.childElementCount > 0) {
    densityText.style.display = "none";
  } else {
    densityText.style.display = "flex";
  }

  // extra density ber show or hide
  const more = document.querySelector(".more");
  if (listCon.childElementCount > 5) {
    more.style.display = "flex";
    let items = document.getElementsByClassName("list-item");
    for (let i = 5; i < items.length; i++) {
      items[i].classList.add("extra");
    }
  } else {
    more.style.display = "none";
  }

  // seemore some part
  smText.innerText = "See More";
  smtxt = true;
});

excludeSpace.addEventListener("click", () => {
  c();
});

limitBox.addEventListener("input", () => {
  if (cOver !== undefined) {
    cOver();
  }
});

charLimit.addEventListener("click", () => {
  if (!charLimit.checked && cOver !== undefined) {
    cOver();
    limitBox.value = "";
  }
});

// seeMore Section
const seeMore = document.getElementById("seeMore");
const upDownIcon = document.getElementById("upDownIcon")
seeMore.addEventListener("click", () => {
  const extraItem = document.querySelectorAll(".extra");
  if (smtxt) {
    extraItem.forEach((item) => {
      item.style.display = "flex";
    });
    smText.innerText = "See less";
    upDownIcon.setAttribute("class","fa-solid fa-angle-up")
    smtxt = false;
  } else {
    smText.innerText = "See More";
    upDownIcon.setAttribute("class","fa-solid fa-angle-down")
    extraItem.forEach((item) => {
      item.style.display = "none";
    });
    smtxt = true;
  }
});

// theme section

const themeBox = document.querySelector(".themeBox");
const themeImg = document.getElementById("themeImg");
const ber = document.querySelector(".ber");

themeBox.addEventListener("click", () => {
  if (theme) {
    themeImg.src = "image/light.png";
    theme = false;
    document.body.style.backgroundColor = "#FFFFFF";
    document.body.style.color = "#12131A";
    themeBox.style.backgroundColor = "#F2F2F7";
    inputBox.style.backgroundColor = "#F2F2F7";
    inputBox.style.color = "#2A2B37";
    inputBox.style.border = "2px solid #E4E4EF";
    limitBox.style.backgroundColor = "#F2F2F7";
    limitBox.style.color = "#12131A";
  } else {
    themeImg.src = "image/dark.png";
    theme = true;
    document.body.style.backgroundColor = "#12131A";
    document.body.style.color = "#E4E4EF";
    themeBox.style.backgroundColor = "#2A2B37";
    inputBox.style.backgroundColor = "#21222C";
    inputBox.style.color = "#E4E4EF";
    inputBox.style.border = "none";
    limitBox.style.backgroundColor = "#12131A";
    limitBox.style.color = "#FFFFFF";
  }
  //   ber color change
  if (listCon.childElementCount > 0 && !theme) {
    document.querySelectorAll(".bar").forEach((item) => {
      item.style.background = "#F2F2F7";
    });
  } else {
    document.querySelectorAll(".bar").forEach((item) => {
      item.style.background = "#21222C";
    });
  }
});
