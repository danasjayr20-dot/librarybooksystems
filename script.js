const defaultBooks = [

    {
        id:1,
        title:"I Love You Since 1892",
        img:"book.jpg",
        status:"Available",
        author:"Binibining Mia",
        genre:"Historical Fiction / Romance",
        description:"Carmela travels back to 1892 and falls in love during the Spanish era in the Philippines."
    },

    {
        id:2,
        title:"He's into Her Season 1",
        img:"photo2.jpg",
        status:"Available",
        author:"Maxinejiji",
        genre:"Teen Fiction / Romance",
        description:"Deib bullies Max at first, but unexpected feelings slowly grow between them."
    },

    {
        id:3,
        title:"He's into Her Season 2",
        img:"photo3.jpg",
        status:"Available",
        author:"Maxinejiji",
        genre:"Romance / Drama",
        description:"Deib tries to ignore his feelings for Max while dealing with jealousy and drama."
    },

    {
        id:4,
        title:"He's into Her Season 3",
        img:"photo4.jpg",
        status:"Available",
        author:"Maxinejiji",
        genre:"Romance / Drama / Action",
        description:"Deib protects Max from dangerous enemies threatening their relationship."
    },

    {
        id:5,
        title:"Moon",
        img:"photo5.jpg",
        status:"Available",
        author:"Maxinejiji",
        genre:"Romance / Drama / Mystery",
        description:"A deeper story about Max and the mysterious Moon family."
    },

    {
        id:6,
        title:"Made of Ruins",
        img:"book6.jpg",
        status:"Available",
        author:"Jonaxx",
        genre:"Romance / Action",
        description:"Captain Cameron and Naya constantly clash while feelings slowly develop."
    },

    {
        id:7,
        title:"Ripped",
        img:"book7.jpg",
        status:"Available",
        author:"Jonaxx",
        genre:"Romance / Drama",
        description:"Freya gets involved with the school's notorious playboy Leon."
    },

    {
        id:8,
        title:"Whipped",
        img:"book8.jpg",
        status:"Available",
        author:"Jonaxx",
        genre:"Romance / Drama",
        description:"Entice tries hard to win Knoxx but ends up getting hurt."
    },

    {
        id:9,
        title:"Never Just Skin Deep",
        img:"photo9.jpg",
        status:"Available",
        author:"Jonaxx",
        genre:"Romance / Drama",
        description:"A slow-burn romance between Ryuji Mori and Enya Tuazon."
    },

    {
        id:10,
        title:"A Call To Your Arms",
        img:"photo10.jpg",
        status:"Available",
        author:"Jonaxx",
        genre:"Romance / Thriller",
        description:"Raica and Real fight dangerous enemies while falling in love."
    },

    {
        id:11,
        title:"Rushing Through My Veins",
        img:"photo11.jpg",
        status:"Available",
        author:"Jonaxx",
        genre:"Romance / Action / Mystery",
        description:"Aeris and Erik meet in a world filled with danger and secrets."
    },

    {
        id:12,
        title:"No Perfect Prince",
        img:"photo12.jpg",
        status:"Available",
        author:"Jonaxx",
        genre:"Romance / Hate-to-Love",
        description:"Childhood rivals Denise and Bench slowly fall for each other."
    }
];

/* ========================= */
/* STORAGE */
/* ========================= */

let books = JSON.parse(localStorage.getItem("books") || "null");

if(!books || books.length === 0){

    books = defaultBooks;

    localStorage.setItem("books", JSON.stringify(books));
}

function saveBooks(){

    localStorage.setItem("books", JSON.stringify(books));
}

/* ========================= */
/* DISPLAY BOOKS */
/* ========================= */

function displayBooks(data = books){

    const list = document.getElementById("bookList");

    const total = document.getElementById("totalBooks");

    if(!list) return;

    list.innerHTML = "";

    if(total){

        total.innerText = "Total Books: " + data.length;
    }

    data.forEach(b => {

        list.innerHTML += `

        <div class="card">

            <img src="${b.img}" onerror="this.src='photo1.jpg'">

            <h3>${b.title}</h3>

            <p><b>Author:</b> ${b.author}</p>

            <p><b>Genre:</b> ${b.genre}</p>

            <p>${b.description}</p>

            <p><b>Status:</b> ${b.status}</p>

            ${b.borrower ? `

            <div class="borrow-info">

                <p><b>Name:</b> ${b.borrower.name}</p>

                <p><b>Phone:</b> ${b.borrower.phone}</p>

                <p><b>Borrowed:</b> ${b.borrower.date}</p>

                <p><b>Return:</b> ${b.borrower.due}</p>

            </div>

            ` : ""}

            <button onclick="openBorrowForm(${b.id}, this)">
                Borrow
            </button>

            <button onclick="returnBook(${b.id})">
                Return
            </button>

        </div>
        `;
    });
}

/* ========================= */
/* BORROW FORM */
/* ========================= */

function openBorrowForm(id, btn){

    const book = books.find(b => b.id === id);

    const oldError = btn.parentElement.querySelector(".borrow-error");

    if(oldError){

        oldError.remove();
    }

    if(book.status === "Borrowed"){

        const error = document.createElement("p");

        error.className = "borrow-error";

        error.innerText = "This book is already borrowed.";

        error.style.color = "red";

        error.style.fontWeight = "bold";

        error.style.textAlign = "center";

        btn.parentElement.appendChild(error);

        return;
    }

    const existing = document.getElementById("borrowModal");

    if(existing){

        existing.remove();
    }

    const modal = document.createElement("div");

    modal.id = "borrowModal";

    modal.className = "modal";

    modal.style.display = "flex";

    modal.innerHTML = `

        <div class="modal-box">

            <h2>Borrow Book</h2>

            <input id="bName" placeholder="Full Name">

            <input id="bPhone" placeholder="Phone Number">

            <button
                onclick="confirmBorrow(${id})"
                style="background:#2563eb;"
            >
                Confirm Borrow
            </button>

            <button
                onclick="document.getElementById('borrowModal').remove()"
                style="background:red;"
            >
                Cancel
            </button>

        </div>
    `;

    document.body.appendChild(modal);
}

/* ========================= */
/* CONFIRM BORROW */
/* ========================= */

function confirmBorrow(id){

    const selectedBook = books.find(b => b.id === id);

    if(selectedBook.status === "Borrowed"){

        return;
    }

    const name = document.getElementById("bName").value.trim();

    const phone = document.getElementById("bPhone").value.trim();

    const oldError = document.querySelector(".phoneError");

    if(oldError){

        oldError.remove();
    }

    /* EMPTY */

    if(name === "" || phone === ""){

        const error = document.createElement("p");

        error.className = "phoneError";

        error.innerText = "Fill the Blank";

        error.style.color = "red";

        error.style.fontSize = "18px";

        error.style.fontWeight = "bold";

        error.style.textAlign = "center";

        error.style.marginTop = "10px";

        document
        .querySelector(".modal-box")
        .appendChild(error);

        return;
    }

    /* PHONE VALIDATION */

    const phoneValid =

        phone.startsWith("09") &&
        phone.length === 11 &&
        /^[0-9]+$/.test(phone);

    if(!phoneValid){

        const error = document.createElement("p");

        error.className = "phoneError";

        error.innerText = "Invalid Phone Number";

        error.style.color = "Red";

        error.style.fontSize = "18px";

        error.style.fontWeight = "bold";

        error.style.textAlign = "center";

        error.style.marginTop = "10px";

        document
        .querySelector(".modal-box")
        .appendChild(error);

        return;
    }

    const now = new Date();

    const due = new Date();

    due.setDate(now.getDate() + 7);

    books = books.map(b =>

        b.id === id

        ? {

            ...b,

            status:"Borrowed",

            borrower:{

                name:name,

                phone:phone,

                date:now.toLocaleDateString(),

                due:due.toLocaleDateString()
            }

        }

        : b
    );

    saveBooks();

    displayBooks();

    loadProfileBooks();

    document.getElementById("borrowModal").remove();
}

/* ========================= */
/* RETURN */
/* ========================= */

function returnBook(id){

    books = books.map(b =>

        b.id === id

        ? {

            ...b,

            status:"Available",

            borrower:null
        }

        : b
    );

    saveBooks();

    displayBooks();

    loadProfileBooks();
}

/* ========================= */
/* SEARCH */
/* ========================= */

function searchBook(){

    const input = document.getElementById("search");

    if(!input) return;

    const s = input.value.toLowerCase();

    const filtered = books.filter(b =>

        b.title.toLowerCase().includes(s)
    );

    displayBooks(filtered);
}

/* ========================= */
/* SORT */
/* ========================= */

function sortBooks(){

    books.sort((a,b) =>

        a.title.localeCompare(b.title)
    );

    saveBooks();

    displayBooks();
}

/* ========================= */
/* LOGIN */
/* ========================= */

function loginUser(){

    const usernameInput = document.getElementById("username");

    const passwordInput = document.getElementById("password");

    if(!usernameInput || !passwordInput){

        return;
    }

    const oldError = document.querySelector(".loginError");

    if(oldError){

        oldError.remove();
    }

    const username = usernameInput.value.trim();

    const password = passwordInput.value.trim();

    if(username === "" || password === ""){

        const error = document.createElement("p");

        error.className = "loginError";

        error.innerText = "Fill the Blank";

        error.style.color = "Red";

        error.style.fontSize = "18px";

        error.style.fontWeight = "bold";

        error.style.textAlign = "center";

        error.style.marginTop = "10px";

        document
        .querySelector(".simple-box")
        .appendChild(error);

        return;
    }

    localStorage.setItem("currentUser", username);

    window.location.href = "home.html";
}

/* ========================= */
/* REGISTER */
/* ========================= */

function registerUser(){

    const input = document.getElementById("registerName");

    const error = document.getElementById("registerError");

    if(!input || !error){

        return;
    }

    const name = input.value.trim();

    if(name === ""){

        error.style.color = "limegreen";

        error.innerText = "Fill the Blank";

        return;
    }

    localStorage.setItem("currentUser", name);

    error.style.color = "limegreen";

    error.innerText = "Registered Successfully!";

    setTimeout(() => {

        window.location.href = "login.html";

    }, 1500);
}

/* ========================= */
/* PROFILE */
/* ========================= */

function loadProfile(){

    const el = document.getElementById("profileName");

    if(!el) return;

    const user = localStorage.getItem("currentUser");

    el.innerText = user
    ? user + "'s Profile"
    : "Profile";
}

/* ========================= */
/* PROFILE BOOKS */
/* ========================= */

function loadProfileBooks(){

    const box = document.getElementById("userBooks");

    if(!box) return;

    const borrowed = books.filter(

        b => b.status === "Borrowed"
    );

    box.innerHTML = "";

    borrowed.forEach(b => {

        box.innerHTML += `

        <div class="card">

            <img src="${b.img}">

            <h3>${b.title}</h3>

            <p><b>Name:</b> ${b.borrower?.name}</p>

            <p><b>Phone:</b> ${b.borrower?.phone}</p>

            <p><b>Return:</b> ${b.borrower?.due}</p>

        </div>
        `;
    });
}

/* ========================= */
/* CONTACT */
/* ========================= */

function sendMessage(){

    const name = document.getElementById("contactName");

    const email = document.getElementById("contactEmail");

    const message = document.getElementById("contactMessage");

    const success = document.getElementById("successMessage");

    if(!name || !email || !message || !success){

        return;
    }

    /* EMPTY CHECK */

    if(
        name.value.trim() === "" ||
        email.value.trim() === "" ||
        message.value.trim() === ""
    ){

        success.style.color = "red";

        success.innerText = "Please fill up all fields.";

        return;
    }

    /* EMAIL VALIDATION */

    const emailValue = email.value.trim();

    if(!emailValue.endsWith("@gmail.com")){

        success.style.color = "red";

        success.innerText = "Invalid Email";

        return;
    }

    /* SUCCESS */

    success.style.color = "limegreen";

    success.innerText = "Success";

    name.value = "";

    email.value = "";

    message.value = "";
}

/* ========================= */
/* MENU */
/* ========================= */

function toggleMenu(){

    document
    .getElementById("navMenu")
    ?.classList.toggle("show");
}

/* ========================= */
/* LOGOUT */
/* ========================= */

function logoutUser(){

    localStorage.removeItem("currentUser");

    window.location.href = "login.html";
}

/* ========================= */
/* LOAD */
/* ========================= */

window.onload = function(){

    /* CHECK LOGIN */

    const currentUser =
    localStorage.getItem("currentUser");

    const currentPage =
    window.location.pathname;

    /* PROTECT PAGES */

    if(
        !currentUser &&
        !currentPage.includes("login.html") &&
        !currentPage.includes("register.html")
    ){

        window.location.href = "login.html";

        return;
    }

    displayBooks();

    loadProfile();

    loadProfileBooks();
};