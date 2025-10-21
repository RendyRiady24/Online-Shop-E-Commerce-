document.getElementById('add-to-cart4').addEventListener('click', function() {
    const item4 = {
        name: 'PS 5 Pertamax',
        price: 700,
        quantity: 1
    };

    const storedItem4 = JSON.parse(localStorage.getItem('cartItem4'));
    
    if (storedItem4) {
        item4.quantity = storedItem4.quantity + 1;
    }    
    
    localStorage.setItem('cartItem4', JSON.stringify(item4));
});
