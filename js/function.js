function printMembersDom() {
  cardList.innerHTML = "";

  for (const currentMember of teamMembers) {
    const { name, role, email, img } = currentMember;

    cardList.innerHTML += `
  <li class="card-item">
    <img class="card-image" src="${img}" alt="${name}" />
    <div class="card-text">
      <p class="card-name margin-0">${name}</p>
      <p class="card-role margin-0">${role}</p>
      <a href="mailto:${email}" class="card-email">${email}</a>
    </div>
  </li>
  `;
  }
}

function handleNewMemberForm(e) {
  e.preventDefault();

  const name = newMemberName.value;
  const role = newMemberRole.value;
  const email = newMemberEmail.value;
  const img = newMemberImage.value;

  const newMember = { name, role, email, img };

  teamMembers.push(newMember);

  newMemberName.value = "";
  newMemberRole.value = "";
  newMemberEmail.value = "";
  newMemberImage.value = "";

  printMembersDom();
}
