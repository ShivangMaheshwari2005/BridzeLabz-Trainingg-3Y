const API = "http://localhost:3001/products";
let timer;
$("#search").on("input", function () {
  clearTimeout(timer);
  const value = $(this).val().trim();
  $("#loading").prop("hidden", false);
  timer = setTimeout(function () {
    $.ajax({
      url: API, method: "GET", data: { q: value },
      success: function (products) {
        $("#results").empty();
        if (!products.length) { $("#results").text("No products found"); return; }
        products.forEach(p => $("#results").append(
          `<div class="product"><img src="${p.image}" alt="${p.name}">
           <div><h3>${p.name}</h3><p class="price">₹${p.price}</p></div></div>`
        ));
      },
      error: function () { $("#results").text("Could not load products."); },
      complete: function () { $("#loading").prop("hidden", true); }
    });
  }, 200);
});
// Load all products when the page first opens.
$("#search").trigger("input");