function calculatePayment(amount, feePercentage) {
    const fee = (amount * feePercentage) / 100;
    const total = amount + fee;

    return {
        amount: amount,
        fee: fee,
        total: total
    };
}

const payment = calculatePayment(1000, 2);

console.log("Payment Amount:", payment.amount);
console.log("Transaction Fee:", payment.fee);
console.log("Total Amountsssss:", payment.total);