const message = `
Wake up to reality,
yeah whatever dude.
`;



function createUserCard(user) {
  return `
    <div class="user-card">
      <img src="${user.avatar}" alt="${user.name}'s avatar" class="avatar">
      <h2>${user.name}</h2>
      <p>Email: <a href="mailto:${user.email}">${user.email}</a></p>
      <p>Joined: ${new Date(user.joined).toLocaleDateString()}</p>
    </div>
  `;
}



function greet(name) {
  return `Hello, ${name}!`;
}
const greet = (name) => `Hello, ${name}!`;



const numbers = [10, 20, 30, 40, 50];

const squares = numbers.map(num => num * num);

console.log(squares);