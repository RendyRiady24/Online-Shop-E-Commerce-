document.getElementById('add-to-cart3').addEventListener('click', function() {
    const item3 = {
        name: 'PC RTX 3070 Pertamax',
        price: 800,
        quantity: 1
    };

    const storedItem3 = JSON.parse(localStorage.getItem('cartItem3'));
    
    if (storedItem3) {
        item3.quantity = storedItem3.quantity + 1;
    }    
    
    localStorage.setItem('cartItem3', JSON.stringify(item3));
});