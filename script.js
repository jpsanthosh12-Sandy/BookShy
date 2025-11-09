var popup_overlay1 = document.querySelector(".popup_overlay")

var information1 = document.querySelector(".information")

var plusbutton = document.getElementById("popup-page")

plusbutton.addEventListener("click", function()
    {
        popup_overlay1.style.display ="block"

        information1.style.display = "block"
    }
)

var cancel_button1 = document.querySelector(".Cancel_button")

cancel_button1.addEventListener("click", function(event)
{
    event.preventDefault()

    popup_overlay1.style.display ="none"

        information1.style.display = "none"
})

var container1 = document.querySelector(".container")

var Add_button1 = document.querySelector(".Add_button")

var Book_Title1 = document.getElementById("Book_Title")

var Author_Name1 = document.getElementById("Author_Name")

var Short_Description1 = document.getElementById("Short_Description")


Add_button1.addEventListener("click", function(event)
{

    event.preventDefault()

var div = document.createElement("div")

div.setAttribute("class","firstbox")

div.innerHTML=`<h1>${Book_Title1.value }</h1>

<h4>${Author_Name1.value}</h4>

        <p>${Short_Description1.value}</p>
        
        <button onclick="deletebox1(event)">Delete</button>`

container1.append (div)

popup_overlay1.style.display ="none"

        information1.style.display = "none"
})

function deletebox1(event)
{
    event.target.parentElement.remove()
}