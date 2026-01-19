const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png",
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png",
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png",
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png",
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png",
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png",
  },
];

//? DOM ELEMENTS
const cardList = document.getElementById("card-list");
const newMemberForm = document.getElementById("new-member-form");
const newMemberName = document.getElementById("name-input");
const newMemberRole = document.getElementById("role-input");
const newMemberEmail = document.getElementById("email-input");
const newMemberImage = document.getElementById("img-input");

// PRINT MEMBERS ON DOM
printMembersDom();

// SEND NEW MEMBER FORM
newMemberForm.addEventListener("submit", handleNewMemberForm);
