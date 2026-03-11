var siteNameInput = document.getElementById("siteName");
var siteUrlInput = document.getElementById("siteUrl");
var submitBtn = document.getElementById("submitBtn");

var bookmarkList = [];

if(localStorage.getItem("bookmarks") != null){
    bookmarkList = JSON.parse(localStorage.getItem("bookmarks"));
    displayBookmarks();
}

submitBtn.addEventListener("click", addBookmark);

function addBookmark(){

    if(validateName() && validateUrl()){

        var bookmark = {
            name: siteNameInput.value,
            url: siteUrlInput.value
        };

        bookmarkList.push(bookmark);

        localStorage.setItem("bookmarks", JSON.stringify(bookmarkList));

        displayBookmarks();
        clearForm();
    }
    else{
        alert("Please enter valid data!");
    }
}

function displayBookmarks(){

    var cartona = "";

    for(var i=0; i<bookmarkList.length; i++){

        cartona += `
        <tr>
            <td>${i+1}</td>
            <td>${bookmarkList[i].name}</td>
            <td>
                <a href="${bookmarkList[i].url}" target="_blank">
                    <button class="btn btn-success">Visit</button>
                </a>
            </td>
            <td>
                <button onclick="deleteBookmark(${i})" class="btn btn-danger">
                    Delete
                </button>
            </td>
        </tr>
        `;
    }

    document.getElementById("tableBody").innerHTML = cartona;
}

function deleteBookmark(index){

    bookmarkList.splice(index,1);

    localStorage.setItem("bookmarks", JSON.stringify(bookmarkList));

    displayBookmarks();
}

function clearForm(){
    siteNameInput.value = "";
    siteUrlInput.value = "";
    siteNameInput.classList.remove("is-valid");
    siteUrlInput.classList.remove("is-valid");
}

function validateName(){

    var regex = /^[A-Za-z0-9 ]{3,20}$/;

    if(regex.test(siteNameInput.value)){
        siteNameInput.classList.remove("is-invalid");
        siteNameInput.classList.add("is-valid");
        return true;
    }
    else{
        siteNameInput.classList.add("is-invalid");
        return false;
    }
}

function validateUrl(){

    var regex = /^(https?:\/\/)(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(\/\S*)?$/;

    if(regex.test(siteUrlInput.value)){
        siteUrlInput.classList.remove("is-invalid");
        siteUrlInput.classList.add("is-valid");
        return true;
    }
    else{
        siteUrlInput.classList.add("is-invalid");
        return false;
    }
}