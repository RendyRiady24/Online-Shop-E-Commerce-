document.getElementById('add-to-cart1').addEventListener('click', function() {
    const item1 = {
        name: 'Airpods Pertamax',
        price: 600,
        quantity: 1
    };

    const storedItem1 = JSON.parse(localStorage.getItem('cartItem1'));
    
    if (storedItem1) {
        item1.quantity = storedItem1.quantity + 1;
    }    
    
    localStorage.setItem('cartItem1', JSON.stringify(item1));
});