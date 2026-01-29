
document.addEventListener('DOMContentLoaded', function () {
  const listItems = Array.from(document.querySelectorAll('.dynamic-texts li span'))
    .map(s => s.textContent.trim())
    .filter(Boolean);

  const output = document.getElementById('dynamic');
  const cursor = document.querySelector('.cursor');
  if (!output || !listItems.length) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const TYPING_SPEED = 80;
  const DELETING_SPEED = 40;
  const DELAY_AFTER_COMPLETE = 1000; 

  function tick() {
    const current = listItems[phraseIndex];

    if (!deleting) {

      charIndex++;
      output.textContent = current.slice(0, charIndex);
      if (charIndex >= current.length) {
   
        deleting = true;
        setTimeout(tick, DELAY_AFTER_COMPLETE);
        return;
      }
      setTimeout(tick, TYPING_SPEED);
    } else {
     
      charIndex--;
      output.textContent = current.slice(0, charIndex);
      if (charIndex <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % listItems.length;
        setTimeout(tick, TYPING_SPEED);
        return;
      }
      setTimeout(tick, DELETING_SPEED);
    }
  }

  tick();
});
