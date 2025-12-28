// Conatct Form validation 
const form = document.querySelector("form");

form.addEventListener("submit", (event) => {
    // prevent the page refresh 
    event.preventDefault();
    console.log("submitted");

    // get name , email , message 
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");
    const successMessage = document.getElementById("success-message");

    //Errors divs 
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");

    nameError.textContent =" ";
    emailError.textContent =" ";
    messageError.textContent =" ";

    let isValid = true;
    // verify if the name feild is empty 
    if (nameInput.value.trim() === '') {
        nameError.textContent = "Name is required";
        isValid = false;
    }
    // verify if the email  feild is empty 
    if (emailInput.value.trim() === '') {
        emailError.textContent = "Email is required";
        isValid = false;
    }
    // verify if the message feild is empty 
    if (messageInput.value.trim() === '') {
        messageError.textContent = "Message is required";
        isValid = false;
    }

    if (!isValid) {
        return;
    } else {
        console.log("form sent");
    }

    // Green success message validation 

    if(isValid){

        //-> Save messages in localStorage
        const messageData = {
            name:nameInput.value,
            email:emailInput.value,
            message:messageInput.value,
            date: new Date().toLocaleString(),
            read:false
        }

        // Get existing array messages otherwise create a new one 
        const messages = JSON.parse(localStorage.getItem("messages")) || [];
        console.log(messages);
        // save  the message in localStorage 
        messages.push(messageData);

        localStorage.setItem("messages",JSON.stringify(messages));


        // -> Green success message validation
        successMessage.textContent = "You message has been sent successfuly 👌 " ;

        form.reset();

        // Hide success message after 3 seconds 
        setTimeout(()=>{
            successMessage.textContent  ="";
        },3000);
    }

});


