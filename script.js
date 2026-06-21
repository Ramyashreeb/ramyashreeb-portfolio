let participants = [];

function addPerson(){

    const name =
    document.getElementById("name").value.trim();

    const amount =
    parseFloat(document.getElementById("amount").value);

    if(name === "" || isNaN(amount) || amount < 0){
        alert("Please enter valid details");
        return;
    }

    participants.push({
        name:name,
        amount:amount
    });

    displayParticipants();

    document.getElementById("name").value="";
    document.getElementById("amount").value="";
}

function displayParticipants(){

    const list =
    document.getElementById("participantList");

    list.innerHTML="";

    participants.forEach((person)=>{

        const li =
        document.createElement("li");

        li.innerHTML =
        `${person.name} paid ₹${person.amount.toFixed(2)}`;

        list.appendChild(li);
    });
}

function calculateSplit(){

    if(participants.length < 2){
        alert("Add at least 2 participants");
        return;
    }

    let total = 0;

    participants.forEach(person=>{
        total += person.amount;
    });

    const share =
    total / participants.length;

    let resultHTML = `
    <div class="result-card">
    <h2>Expense Summary</h2>
    <br>
    <p><strong>Total Expense:</strong> ₹${total.toFixed(2)}</p>
    <p><strong>Equal Share:</strong> ₹${share.toFixed(2)}</p>
    <br>
    <h3>Settlement Details</h3>
    <br>
    `;

    participants.forEach(person=>{

        const difference =
        person.amount - share;

        if(Math.abs(difference) < 1){

            resultHTML += `
            <p class="settled">
            ${person.name} → Settled
            </p>
            `;
        }

        else if(difference > 0){

            resultHTML += `
            <p class="get">
            ${person.name} → Gets ₹${difference.toFixed(2)}
            </p>
            `;
        }

        else{

            resultHTML += `
            <p class="owe">
            ${person.name} → Owes ₹${Math.abs(difference).toFixed(2)}
            </p>
            `;
        }
    });

    resultHTML += `</div>`;

    document.getElementById("result").innerHTML =
    resultHTML;
}

function resetAll(){

    participants=[];

    document.getElementById("participantList").innerHTML="";

    document.getElementById("result").innerHTML="";

    document.getElementById("name").value="";

    document.getElementById("amount").value="";
}