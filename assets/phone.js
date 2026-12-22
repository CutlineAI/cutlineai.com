/* "Send it to my Mac": the phone's share sheet with this page's address. Without one, the link stays an email with no recipient. */
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest("a.to-mac");
  if (!a || !navigator.share) return;
  e.preventDefault();
  navigator.share({ title: "Cutline for my Mac", url: a.getAttribute("data-url") }).catch(function (err) {
    if (err.name !== "AbortError") location.href = a.href;
  });
});
