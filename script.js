var form = document.getElementById("dream-form");
const descEl   = document.getElementById('dream-description');
const countEl  = document.getElementById('desc-count');
const MAX = Number(descEl.getAttribute('maxlength')) 

function updateDescCount() {
    const remaining = Math.max(0, MAX - descEl.value.length);
    countEl.textContent = `${remaining} characters remaining`;
}
updateDescCount();
//add debounce to this function.
descEl.addEventListener('input', updateDescCount);



//add debounce to this function
form.addEventListener("submit", function (event) {
    event.preventDefault(); //cancels the browser's default behavior
    let isValid = true;
    
    const name = document.getElementById('name').value.trim();
    const ageStr = document.getElementById('age').value.trim();
    const description = document.getElementById('dream-description').value.trim();
    
    //validate form
    if (name === '') {
        isValid = false;
        document.getElementById('name-error').hidden = false;
        document.getElementById('name-error').setAttribute('role','alert');
        
    }

    let age;
    if (ageStr === '') {
        isValid = false;
        document.getElementById('age-error').hidden = false;
    } else {
        age = Number(ageStr);
        if (isNaN(age) || !Number.isInteger(age) || age < 0 || age > 120) {
            isValid = false;
            document.getElementById('age-error').hidden = false;
            document.getElementById('age-error').setAttribute('role','alert');
        }
    }
    if (description === '') {
        isValid = false;
        document.getElementById('dream-description-error').hidden = false;
        document.getElementById('dream-description-error').setAttribute('role','alert');
    }
    


    let data;
    if (!isValid) {
        document.getElementById('form-status').textContent = 'Please fix the errors in the form.';
        return;
    } else {
        data = {
            name: name,
            age: age,
            description: description
        };
    } 
    console.log(JSON.parse(JSON.stringify(data)));  
});

    