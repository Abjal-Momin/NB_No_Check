document.querySelectorAll('.clickToCallAnchor').forEach(element => {
    let hashedValue = element.getAttribute('data-hashedphone');
    if (hashedValue) {
        try {
            // Decodes the Base64 value and replaces the mask text
            element.textContent = atob(hashedValue); 
        } catch (e) {
            console.error("Could not decode number for element:", element);
        }
    }
});
