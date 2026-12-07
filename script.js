const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('closeBtn');
const dialog = document.getElementById('myDialog');
const submitBtn = document.getElementById('submit');
// Open dialog
openBtn.addEventListener('click', () => {
    dialog.showModal();
});

// Close dialog
closeBtn.addEventListener('click', () => {
    dialog.close();
});

const form = document.getElementById('myForm');

submitBtn.addEventListener('click', (event)=>{
    event.preventDefault();

    let amount = document.getElementById('amount').value;
    let note = document.getElementById('note').value;
    let expense_type = document.getElementById('expense-type').value;
    let date = document.getElementById('date').value;
    console.log(amount);
    console.log(note);
    console.log(expense_type);
    console.log(date);
    
})

