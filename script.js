// Module Pattern (scope protected)
const moodApp = (function () {
  const colors = ["lightblue", "lightgreen", "lightcoral", "lightyellow"]; // PRIVATE
  let index = 0;

  function changeColor() {
    document.body.style.backgroundColor = colors[index];
    index = (index + 1) % colors.length;
  }

  return {
    init: function () {
      document.getElementById("btn").addEventListener("click", changeColor);
    }
  };
})();

// Start app
moodApp.init();