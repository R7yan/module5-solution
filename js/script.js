document.addEventListener("DOMContentLoaded", function() {

  // Load all categories from server
  $ajaxUtils.sendGetRequest(
    "https://davids-restaurant.herokuapp.com/categories.json",
    function(categories) {

      // Find Specials tile link
      var specialsTile = document.querySelector("#specials-tile");
      if (!specialsTile) return;

      // Choose a random category
      var randomIndex = Math.floor(Math.random() * categories.length);
      var randomCategory = categories[randomIndex];

      // Replace onclick to load random category
      specialsTile.setAttribute(
        "onclick",
        "$dc.loadMenuItems('" + randomCategory.short_name + "');"
      );

    },
    true // parse JSON automatically
  );

});
