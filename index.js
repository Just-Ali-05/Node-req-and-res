const express = require('express');
const app = express();

const mehsullar = [
    {id: 1, ad: 'Sud', qiymet: 1.8, miqdar: 10},
    {id: 2, ad: 'Kofe', qiymet: 0.5, miqdar: 30},
    {id: 3, ad: 'Cay', qiymet: 2.5, miqdar: 10},
    {id: 4, ad: 'Corek', qiymet: 0.6, miqdar: 40},
    {id: 5, ad: 'Lavas', qiymet: 1.2, miqdar: 15},
    {id: 6, ad: 'Kola', qiymet: 2.1, miqdar: 20},
    {id: 7, ad: 'Sprite', qiymet: 2.1, miqdar: 20},
    {id: 8, ad: 'Fanta', qiymet: 2.1, miqdar: 20},
    {id: 9, ad: 'Pepsi', qiymet: 2.1, miqdar: 20},
    {id: 10, ad: 'Su', qiymet: 1.2, miqdar: 30},
];

app.get('/mehsul', (req, res) => {
    res.json(mehsullar);
});

app.get('/mehsul/:id', (req, res) => {
    const mehsulId = Number(req.params.id);
    const birMehsul = mehsullar.find(p => p.id === mehsulId);
    if(birMehsul){
        res.json(birMehsul);
    } else {
        res.status(404).send("Məhsul yoxdur");
    }
});

app.listen(3000, () => {
    console.log("Server calisir.");
});