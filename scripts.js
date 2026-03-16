function init() {
  const submitButton = document.getElementById('submit');
  const resetButton = document.getElementById('reset');

  if (submitButton) {
    submitButton.addEventListener('click', function () {
      submitButton.disabled = true;

      const allCheckboxes = document.querySelectorAll('input[type="checkbox"]');
      const answers = Array.from(allCheckboxes)
        .slice(1)
        .map(function (checkbox) {
          return checkbox.checked ? 1 : 0;
        });

      if (answers.length !== 100) {
        console.warn('Warning: answer array is not 100 long!', answers.length);
      }

      const sins = answers.reduce(function (sum, answer) {
        return sum + answer;
      }, 0);

      const purity = 100 - sins;

      window.location.href = `score/index.html?result=${purity}`;
    });
  }

  if (resetButton) {
    resetButton.addEventListener('click', function () {
      const checkboxes = document.querySelectorAll(
        'input[type="checkbox"]:not([disabled])'
      );

      checkboxes.forEach(function (checkbox) {
        checkbox.checked = false;
      });
    });
  }
}

init();