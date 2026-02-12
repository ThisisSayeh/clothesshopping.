function add(id) {
    let pricetext = document.getElementById('price' + id).innerText;
    let price = +pricetext.replace('$', '');

    let body = document.getElementById('buypanel').getElementsByTagName('tbody')[0];

    for (let row of body.rows) {
        if (row.innerHTML.includes('product' + id + '.jpg')) {
            let countspan = row.children[1].children[0];
            let count = +countspan.innerText + 1;

            countspan.innerText = count;
            row.children[2].innerText = (price * count).toFixed(1) + ' $';

            hesabjam();
            return;
        }
    }

    let newrow =
        '<tr>' +
            '<td><img src="assets/image/products/product' + id + '.jpg" width="40" height="40"></td>' +
            '<td><span>1</span></td>' +
            '<td>' + price.toFixed(1) + ' $</td>' +
            '<td><button class="btn btn-close bg-danger btn-sm" onclick="kam(this)"></button></td>' +
        '</tr>';

    body.innerHTML += newrow;

    hesabjam();
}

function kam(btn) {
    let row = btn.parentElement.parentElement;
    let countspan = row.children[1].children[0];
    let count = +countspan.innerText;

    if (count > 1) {
        count = count - 1;
        countspan.innerText = count;

        let text = row.children[2].innerText.replace('$', '');
        let totalprice = +text;
        let oneprice = totalprice / (count + 1);

        row.children[2].innerText = (oneprice * count).toFixed(1) + ' $';
    } else {
        row.remove();
    }

    hesabjam();
}

function hesabjam() {
    let body = document.getElementById('buypanel').getElementsByTagName('tbody')[0];
    let sum = 0;

    for (let row of body.rows) {
        let text = row.children[2].innerText.replace('$', '');
        sum = sum + (+text || 0);
    }

    let off = sum * 0.1;
    let final = sum - off;

    document.getElementById('totalprice').innerText   = sum.toFixed(2)   + ' $';
    document.getElementById('takhfifprice').innerText = off.toFixed(2)   + ' $';
    document.getElementById('allprice').innerText     = final.toFixed(2) + ' $';
}

hesabjam();
