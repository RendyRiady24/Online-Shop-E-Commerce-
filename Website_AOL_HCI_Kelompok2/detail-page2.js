document.getElementById('add-to-cart2').addEventListener('click', function() {
    const item2 = {
        name: 'Macbook 2017 Pertamax',
        price: 5300,
        quantity: 1
    };

    const storedItem2 = JSON.parse(localStorage.getItem('cartItem2'));
    
    if (storedItem2) {
        item2.quantity = storedItem2.quantity + 1;
    }    
    
    localStorage.setItem('cartItem2', JSON.stringify(item2));
});