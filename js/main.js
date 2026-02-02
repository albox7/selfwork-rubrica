

//////////////////////////////////////////////
//
//	DICHIARAZIONI E INIZIALIZZAZIONI
//
//////////////////////////////////////////////


// Wrapper dei contatti
const contactsWrapper = document.querySelector('#contactsWrapper');


// Buttons
const showContactsBtn = document.querySelector('#showContactsBtn');
const addContactBtn = document.querySelector('#addContactBtn');
const removeContactBtn = document.querySelector('#removeContactBtn');
const editContactBtn = document.querySelector('#editContactBtn');


// Input
const nameInput = document.querySelector('#nameInput');
const numberInput = document.querySelector('#numberInput');


// Variabile d'appoggio
let check = true;



//////////////////////////////////////////////
//
//	OGGETTO RUBRICA
//
//////////////////////////////////////////////

const rubrica = {

	lista_contatti : [

		{ contact_name : 'Joe', phone_number: 111111111 },
		{ contact_name : 'Sue', phone_number: 222222222 },
		{ contact_name : 'Eva', phone_number: 333333333 },
		{ contact_name : 'Bob', phone_number: 444444444 },
	],

	// Mostra i contatti
	showContacts : function() {
		contactsWrapper.innerHTML = '';
		
		this.lista_contatti.forEach( (contatto) => {
			const div = document.createElement('div');
			div.classList.add('box');
			div.innerHTML = `
				<span class="name">${contatto.contact_name}</span>
				<span class="phone">${contatto.phone_number}</span>
			`;
			
			contactsWrapper.appendChild(div);
		});				
	},


	// Aggiunge un contatto
	addContact : function(newName, newNumber) {
		if(newName && newNumber) {
			this.lista_contatti.push({ contact_name : newName, phone_number : newNumber });
			this.showContacts();
			if(check == false) {
				check = true;
				showContactsBtn.innerHTML = `<i class="fa-solid fa-eye-slash"></i> &nbsp; Nascondi i contatti`;
			} 
		} else {
			alert('Compila tutti i campi per inserire un nuovo contatto.');
		}
	},


	// Rimuove un contatto
	removeContact : function(removedName) {
		let names = this.lista_contatti.map( (contatto) => contatto.contact_name );
		let index = names.indexOf(removedName);

		if(index >= 0) {
			this.lista_contatti.splice(index, 1);
			rubrica.showContacts();

			if(check == false) {
				check = true;
				showContactsBtn.innerHTML = `<i class="fa-solid fa-eye-slash"></i> &nbsp; Nascondi i contatti`;
			}
			
		} else if(nameInput.value != '') {
			check = true;
			showContactsBtn.innerHTML = `<i class="fa-solid fa-eye-slash"></i> &nbsp; Nascondi i contatti`;
			alert(`"${nameInput.value}" non è presente in rubrica e non può essere cancellato.`);
		
		} else {
			check = true;
			showContactsBtn.innerHTML = `<i class="fa-solid fa-eye-slash"></i> &nbsp; Nascondi i contatti`;			
			alert('Compila il campo "Nome del contatto" per rimuoverlo dalla rubrica.');
		}
	},

	// Modifica un contatto
	editContact : function(nomeCercato, numeroModificato) {

		let nomeEsistente = false;

		this.lista_contatti.forEach( (contatto) => {
		 	
			if(contatto.contact_name == nomeCercato) {
				contatto.phone_number = numeroModificato;
				nomeEsistente = true;
			}
		});

		if(!nomeEsistente) {
			alert(`"${nomeCercato} non è presente nella rubrica e non può essere modificato."`);
		}

		nameInput.value = '';
		numberInput.value = '';
	}
};




//////////////////////////////////////////////
//
//	OPERAZIONI
//
//////////////////////////////////////////////


// Mostra l'elenco dei contatti all'onLoad
rubrica.showContacts();


// Stampa il titolo della lista dei contatti
showContactsBtn.innerHTML = `<i class="fa-solid fa-eye-slash"></i> &nbsp; Nascondi i contatti`;



// Pulsante Mostra/Nascondi contatti
showContactsBtn.addEventListener('click', () => {
	if(check == false) {
		rubrica.showContacts();
		nameInput.value = '';
		numberInput.value = '';
		check = true;
		showContactsBtn.innerHTML = `<i class="fa-solid fa-eye-slash"></i> &nbsp; Nascondi i contatti`;
	} else {
		contactsWrapper.innerHTML = '';
		nameInput.value = '';
		numberInput.value = '';
		check = false;
		showContactsBtn.innerHTML = `<i class="fa-solid fa-eye"></i> &nbsp; Mostra i contatti`;
	}
});



// Pulsante aggiungi contatto
addContactBtn.addEventListener('click', () => {
	rubrica.addContact(nameInput.value, numberInput.value);

	nameInput.value = '';
	numberInput.value = '';
});



// Pulsante rimuovi contatto
removeContactBtn.addEventListener('click', () => {
	rubrica.removeContact(nameInput.value);
	nameInput.value = '';
	numberInput.value = '';
	rubrica.showContacts();
});


// Pulsante modifica contatto
editContactBtn.addEventListener('click', () => {	
	if(nameInput.value) {
		rubrica.editContact(nameInput.value, numberInput.value);
		rubrica.showContacts();
	}
});











