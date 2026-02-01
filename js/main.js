

//////////////////////////////////////////////
//
//	DICHIARAZIONI E INIZIALIZZAZIONI
//
//////////////////////////////////////////////


// Inizializza l'oggetto tooltip di Bootstrap
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))


// Wrapper dei contatti
const contactsWrapper = document.querySelector('#contactsWrapper');


// Buttons
const showContactsBtn = document.querySelector('#showContactsBtn');
const addContactBtn = document.querySelector('#addContactBtn');
const removeContactBtn = document.querySelector('#removeContactBtn');
const restoreContactsBtn = document.querySelector('#restoreContactsBtn');


// Input
const nameInput = document.querySelector('#nameInput');
const numberInput = document.querySelector('#numberInput');


// Variabile d'appoggio
let check = true;


// Inizializza la variabile per il ripristino dei dati
let backupListaContatti;





//////////////////////////////////////////////
//
//	OGGETTO RUBRICA
//
//////////////////////////////////////////////

const rubrica = {

	lista_contatti : [

		{ contact_name : 'Joe', phone_number: '+39 345 6823745' },
		{ contact_name : 'Pedro Ramirez', phone_number: '+44 345 1227745' },
		{ contact_name : 'Sue', phone_number: '+1 999 6880799' },
		{ contact_name : 'Eva', phone_number: '+43 345 4423745' },
		{ contact_name : 'Edi Rossi', phone_number: '+39 338 6823745' },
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
				<a href="#" data-bs-toggle="tooltip" data-bs-title="Modifica">
				<i class="fa-solid fa-pencil icon"></i></a>
			`;
			
			// Assegna i tooltip di Bootstrap
			const newTooltip = div.querySelector('[data-bs-toggle="tooltip"]');
			if (newTooltip) {
    			new bootstrap.Tooltip(newTooltip, {
    				// Sposta a sx, in basso e gli toglie la freccia
					offset: [ -84, -28 ],
					template: '<div class="tooltip" role="tooltip"><div class="tooltip-inner"></div></div>'
    			});
			}

			contactsWrapper.appendChild(div);
		});

		
		// Aggancia tutte le icone
		const icons = document.querySelectorAll('.icon');
		
		// Al click su un'icona
		icons.forEach((icona) => {
			icona.addEventListener('click', () => {


				////////////////////////////////////////////////////////////////
				//
				//	MODIFICA (rende il testo editabile) dei singoli elementi
				//
				////////////////////////////////////////////////////////////////

				// Chiudi tutti gli altri campi editabili
		        document.querySelectorAll('[contenteditable="true"]').forEach( (el) => {
					el.contentEditable = false;
					el.classList.remove('editable-text');
				});

				// Apri il box corrente
				const box = icona.closest('.box');
				const name = box.querySelector('.name');
				const phone = box.querySelector('.phone');

				// Aggancia la classe agli span
				[name, phone].forEach( (el) => {
					el.contentEditable = true;
					el.classList.add('editable-text');
				});

				// Fa partire il cursore sul primo span
				name.focus();
			});
		});

		
		// Listener globale per chiudere i campi se si clicca fuori dal box selezionato
		document.addEventListener('click', (e) => {

			// Se il click non è dentro alcun box con campi editabili 
			// allora tutti i campi diventano non editabili
			document.querySelectorAll('.box').forEach( (box) => {
				if (!box.contains(e.target)) {
					box.querySelectorAll('[contenteditable="true"]').forEach( (el) => {
						el.contentEditable = false;
						el.classList.remove('editable-text');
					});
				}
			});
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



// Elimina lettere caratteri non propri di numeri telefonici
numberInput.addEventListener('input', () => {
			
	let value = numberInput.value;

	// Permette + solo all'inizio
	if (value.startsWith('+')) {
		value = '+' + value.slice(1).replace(/[^0-9\s\-()]/g, '');
	} else {
		value = value.replace(/[^0-9\s\-()]/g, '');
	}

	numberInput.value = value;
});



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



// Restore dei dati
function restoreRubrica() {
	rubrica.lista_contatti = structuredClone(backupListaContatti);
}

// Backup
backupListaContatti = structuredClone(rubrica.lista_contatti);

// Assegno il listener per il restore
restoreContactsBtn.addEventListener('click', () => {
	rubrica.lista_contatti = structuredClone(backupListaContatti);
	nameInput.value = '';
	numberInput.value = '';
	check = true;
	showContactsBtn.innerHTML = `<i class="fa-solid fa-eye-slash"></i> &nbsp; Nascondi i contatti`;
	rubrica.showContacts();
});










