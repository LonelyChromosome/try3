function upDate(previewPic){
    console.log("Mouse over image");

    let imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
    imageDiv.innerHTML = "";
}

function unDo(){
    console.log("Mouse leave image");

    let imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('')";
    imageDiv.innerHTML = "Hover over an image below to display here.";
}

function addTabFocus(){
    console.log("Page loaded");

    let images = document.querySelectorAll(".preview");

    for(let i = 0; i < images.length; i++){
        console.log("Adding tabindex to image " + i);

        images[i].setAttribute("tabindex","0");

        images[i].addEventListener("focus", function(){
            console.log("Image focused");
            upDate(this);
        });

        images[i].addEventListener("blur", function(){
            console.log("Image lost focus");
            unDo();
        });

        images[i].addEventListener("mouseover", function(){
            upDate(this);
        });

        images[i].addEventListener("mouseleave", function(){
            unDo();
        });
    }
}

window.onload = addTabFocus;