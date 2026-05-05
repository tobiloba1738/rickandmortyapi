var allCharacters = [];

function loadCharacters() {
  var search = document.getElementById("searchBox").value;

  if (search == "") {
    search = "rick";
  }

  var url = "https://rickandmortyapi.com/api/character/?name=" + search;

  fetch(url)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      allCharacters = data.results;
      showCharacters(allCharacters);
    })
    .catch(function(error) {
      document.getElementById("characters").innerHTML =
        "<p class='text-danger'>No characters found.</p>";
    });
}

function showCharacters(characters) {
  var output = "";

  for (var i = 0; i < characters.length; i++) {
    output += "<div class='col-md-4 mb-3'>";
    output += "<div class='card h-100'>";
    output += "<img src='" + characters[i].image + "' class='card-img-top'>";
    output += "<div class='card-body'>";
    output += "<h5>" + characters[i].name + "</h5>";
    output += "<p>Status: " + characters[i].status + "</p>";
    output += "<p>Species: " + characters[i].species + "</p>";
    output += "<p>Gender: " + characters[i].gender + "</p>";
    output += "</div>";
    output += "</div>";
    output += "</div>";
  }

  document.getElementById("characters").innerHTML = output;
}

function filterAndSort() {
  var status = document.getElementById("statusFilter").value;
  var sort = document.getElementById("sortBox").value;

  var newList = [];

  for (var i = 0; i < allCharacters.length; i++) {
    if (status == "" || allCharacters[i].status == status) {
      newList.push(allCharacters[i]);
    }
  }

  if (sort == "az") {
    newList.sort(function(a, b) {
      return a.name.localeCompare(b.name);
    });
  }

  if (sort == "za") {
    newList.sort(function(a, b) {
      return b.name.localeCompare(a.name);
    });
  }

  showCharacters(newList);
}

function loadEpisodes() {
  var search = document.getElementById("episodeSearch").value;

  if (search == "") {
    search = "pilot";
  }

  var url = "https://rickandmortyapi.com/api/episode/?name=" + search;

  fetch(url)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      var output = "";

      for (var i = 0; i < data.results.length; i++) {
        output += "<div class='col-md-4 mb-3'>";
        output += "<div class='card h-100'>";
        output += "<div class='card-body'>";
        output += "<h5>" + data.results[i].name + "</h5>";
        output += "<p>Episode: " + data.results[i].episode + "</p>";
        output += "<p>Air Date: " + data.results[i].air_date + "</p>";
        output += "</div>";
        output += "</div>";
        output += "</div>";
      }

      document.getElementById("episodes").innerHTML = output;
    })
    .catch(function(error) {
      document.getElementById("episodes").innerHTML =
        "<p class='text-danger'>No episodes found.</p>";
    });
}