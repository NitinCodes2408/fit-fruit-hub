//Subscription Confirmation


const confirmBtn = document.querySelector('.confirm-btn');

confirmBtn.addEventListener('click', () => {
    const selected = 
    document.querySelector(
        'input[name="subsrciption"]:checked'
    );

    if(!selected) {
        alert("Please Select a Subscription Option");
        return;
    }

    confirmBtn.innerText = "Subscription Confirmed 👍🏻";

    confirmBtn.style.background = "green";
    confirmBtn.disabled = true;
});

