export default function disableButtons() {
    const inputsList = document.querySelectorAll('input');
    inputsList.forEach((input) => {

        const disabled = input.getAttribute('disabled');
        if(!disabled) input.setAttribute('disabled', true);
        else input.removeAttribute('disabled');
        
    })
}