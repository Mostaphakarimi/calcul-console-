const prompt = require('prompt-sync')({ sigint: true });
while (1) {
    var a = Number(prompt("entre nomber a:"));
    var b = Number(prompt("entre nomber b:"));
    var operation = Number(prompt("donner opreration 1+,2-,3*,4/,5sqrt,6pow,7quiter:"));


    switch (operation) {
        case 1:
            console.log(a + b);
            break;
        case 2:
            console.log(a - b);
            break;
        case 3:
            console.log(a * b);
            break;
        case 4:
            if (b != 0) {
                console.log(a / b);
            } else {
                console.log(" ne pas devision avec 0");
            }
            break;
        case 5:
            let f = Math.sqrt(a);
            console.log(f);
            break;
        case 6:
            let result = Math.pow(a, 2);
            console.log(result);
            break;
        default:
            return 1;
            break;
    }

}
