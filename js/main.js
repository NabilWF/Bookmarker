var bookmarkName = document.getElementById("bookmarkName");
var bookmarkURL = document.getElementById("bookmarkURL");
var tableContent = document.getElementById("tableContent");
var bg = document.querySelector(".bg");
var boxInfo = document.querySelector(".box-info");

var bookmarks = [];

if (localStorage.getItem("bookmarksList") !== null) {
  bookmarks = JSON.parse(localStorage.getItem("bookmarksList"));
  displayBookmark(bookmarks);
}

function submit() {
  if (validateForm(bookmarkName) && validateForm(bookmarkURL)) {
    var addURL = {
      name: bookmarkName.value,
      url: bookmarkURL.value,
    };
    bookmarks.push(addURL);
    localStorage.setItem("bookmarksList", JSON.stringify(bookmarks));
    console.log(bookmarks);
    displayBookmark(bookmarks);
    boxInfo.classList.add("d-none");
    bg.classList.add("d-none");
  } else {
    bg.classList.remove("d-none");
    boxInfo.classList.remove("d-none");
  }
  clearForm();
}

function displayBookmark(table) {
  var cartoona = "";
  for (var i = 1; i < table.length; i++) {
    cartoona += `
    <table class="table mt-4 text-center bg-light table">
      <tbody>
        <tr>
          <td>${i}</td>
          <td>${table[i].name}</td>
          <td>
            <a href="${table[i].url}" target="_blank" class="btn btn-outline-primary">
              <i class="fa-solid fa-eye pe-4"></i>Visit
            </a>
          </td>
          <td>
            <button onclick="deleteSite(${i})" class="btn btn-outline-danger">
              <i class="fa-solid fa-trash-can pe-2"></i>Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>`;
  }
  tableContent.innerHTML = cartoona;
}

function deleteSite(deleteIndex) {
  bookmarks.splice(deleteIndex, 1);
  localStorage.setItem("bookmarksList", JSON.stringify(bookmarks));
  displayBookmark(bookmarks);
}

function clearForm() {
  bookmarkName.value = "";
  bookmarkURL.value = "";
}

function validateForm(element) {
  var regex = {
    bookmarkName: /^[A-Z]\w{2,10}[\s-]?\w{0,10}$/,
    bookmarkURL: /^(https:\/\/)?(https:\/\/www.|www.)?\w{3,20}\.\w{2,5}\/?/,
  };

  if (regex[element.id].test(element.value)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.add("d-none");
    return true;
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");

    element.nextElementSibling.classList.remove("d-none");
    return false;
  }
}

function closeBtn() {
  bg.classList.add("d-none");
  boxInfo.classList.add("d-none");
};