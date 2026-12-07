class Message {
    constructor(nom, email, msg) {
        this.nom = nom
        this.email = email
        this.message = msg
    }
}

function ajoutMsg() {
    const formMsg = document.getElementById('formContact');

    if (formMsg) {
        formMsg.addEventListener("submit", async function (Event) {
        Event.preventDefault()  
        
        let nom = document.getElementById('name').value;
        let email = document.getElementById('email').value;
        let message = document.getElementById('message').value;
                
    let objetMsg = new Message(nom, email, message);

            
            try {
                const nouveauMsg = await ajouterMsgAPI(objetMsg);

                formMsg.reset();
                
                alert("Message envoyé !")
            } catch (error) {
                console.log(error);
                alert("Erreur lors de l'envoi du message !")
                
            }

    })
    }

    
}
ajoutMsg()