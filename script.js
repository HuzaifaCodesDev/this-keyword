let form = document.querySelector("form");
let username = document.querySelector("#name");
let roleInput = document.querySelector("#role");
let bio = document.querySelector("#bio");
let img = document.querySelector("#img");

const userManager = {
  users: [],

  init: function () {
    form.addEventListener("submit", this.submitUser.bind(this));
  },

  submitUser: function (e) {
    e.preventDefault();
    this.addUser();
  },

  addUser: function () {
    this.users.push({
      username: username.value,
      role: roleInput.value,
      bio: bio.value,
      img: img.value
    });

    form.reset();
    this.renderUi();
  },

  renderUi: function () {
    // Remove old cards before re-rendering
    document.querySelectorAll(".card").forEach(card => card.remove());

    this.users.forEach(user => {

      const card = document.createElement("div");
      card.className = "card";
      card.style.background = "#fff";
      card.style.padding = "20px";
      card.style.margin = "20px";
      card.style.borderRadius = "10px";
      card.style.width = "300px";

      const nameEl = document.createElement("h2");
      nameEl.textContent = user.username;

      const roleEl = document.createElement("p");
      roleEl.textContent = user.role;

      const bioEl = document.createElement("p");
      bioEl.textContent = user.bio;

    const img = document.createElement("img");
img.src = user.img;   // use the correct property
img.alt = user.username;
img.style.width = "100px";
img.style.height = "100px";
img.style.borderRadius = "50%";
img.style.objectFit = "cover";



      card.appendChild(nameEl);
      card.appendChild(roleEl);
      card.appendChild(bioEl);
      card.appendChild(img);

      document.querySelector(".cards-container").appendChild(card);
    });
  },

  removeUser: function () {}
};

userManager.init();