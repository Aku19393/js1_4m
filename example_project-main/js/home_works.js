// 1) Используя регулярные выражения сделать проверку на валидность gmail почты внутри проекта.
// Вёрстка уже есть в проекте, надо только добавить фукнционал
const gmailInput = document.querySelector('#gmail_input');
const gmailButton = document.querySelector('#gmail_button');
const gmailResult = document.querySelector('#gmail_result');
  const gmailRegExp = /^[a-zA-Z0-9._%+-]+@gmail\.com$/; //const emailRegExp = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+$/;любой почтовый адрес
gmailButton.onclick = () => {
     if (gmailRegExp.test(gmailInput.value)) {
         gmailResult.innerHTML = "Valid Gmail!";
         gmailResult.style.color = "green";
    } 
    else {
        gmailResult.innerHTML = "Incorrect input!";
        gmailResult.style.color = "red";
    }
};

// 2) Используя рекурсию необходимо заставить маленький блок двигаться по родительскому блоку вправо.
// И изменяйте параметр позиции малого блока (.style.left=${переменная}px).
// Нужно чтобы маленький блок подвинулся слева на право внутри большого блока и остановился. 
const parentBlock = document.querySelector('.parent_block');
const childBlock = document.querySelector('.child_block');
    let position = 0;
    const maxPosition = parentBlock.clientWidth - childBlock.clientWidth; 
function moveRight() {
    position++;
    childBlock.style.left = `${position}px`;
    if (position < maxPosition) {
        requestAnimationFrame(moveRight); 
  }
}
moveRight();
