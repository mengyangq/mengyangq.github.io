/* Publications page: topic filters, the Cite panel and "Copy citation".
   Presentations page: the Description panel. */
(function () {
  var filters = document.querySelectorAll(".pub-filter");

  function show(topic) {
    filters.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.topic === topic));
    });
    document.querySelectorAll(".pub-year").forEach(function (year) {
      var lastMonth = "";
      year.querySelectorAll(".pub").forEach(function (pub) {
        var on = !topic || pub.dataset.topics.split(" ").indexOf(topic) !== -1;
        pub.hidden = !on;
        if (!on) return;
        /* Show each month once, on the first visible paper of that month. */
        pub.querySelector(".pub__month").textContent = pub.dataset.month === lastMonth ? "" : pub.dataset.month;
        lastMonth = pub.dataset.month;
      });
      year.hidden = !lastMonth;
    });
  }

  filters.forEach(function (b) {
    b.addEventListener("click", function () { show(b.dataset.topic); });
  });

  document.querySelectorAll("[data-cite], [data-description]").forEach(function (b) {
    b.addEventListener("click", function () {
      var panel = document.getElementById(b.getAttribute("aria-controls"));
      panel.hidden = !panel.hidden;
      b.setAttribute("aria-expanded", String(!panel.hidden));
    });
  });

  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var apa = b.closest(".pub__cite").querySelector(".pub__apa");
      function done(text) {
        b.textContent = text;
        setTimeout(function () { b.textContent = "Copy citation"; }, 2000);
      }
      function select() {   /* no clipboard access: select the text so it can be copied by hand */
        var range = document.createRange();
        range.selectNodeContents(apa);
        var s = window.getSelection();
        s.removeAllRanges();
        s.addRange(range);
        done("Text selected");
      }
      if (!navigator.clipboard) return select();
      navigator.clipboard.writeText(apa.textContent.trim()).then(function () { done("Copied"); }, select);
    });
  });
})();
