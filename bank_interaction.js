class BankAccount {
    #id;
    #blance;
    #name;
    constructor (id, name, balance) {
        this.#id = id;
        this.#name = name;
        this.#blance = balance;
    }
    deposit(amount) {
        if (!Number.isFinite(amount) || amount<0) {
            return "Số tiền nạp không hợp lệ";
        }
        this.#blance += amount;
        return `Nạp thành công ${amount} VNĐ`;
    }
    withdraw(amount) {
        if(!Number.isFinite(amount) || amount<0) {
            return "Số tiền rút không hợp lệ";
        }
        if(amount>this.#blance) {
            return "Số dư không đủ";
        }
        this.#blance -= amount;
        return `Rút thành công ${amount} VNĐ`;
    }
    transferTo(targetAccount, amount) {
        if (!(targetAccount instanceof BankAccount)) {
            return "Tài khoản nhận không hợp lệ";
        }
        if (targetAccount === this) {
            return "Không thể chuyển tiền cho chính mình";
        }
        if (!Number.isFinite(amount) || amount<0) {
            return "Số tiền chuyển không hợp lệ";
        }
        this.withdraw(amount);
        targetAccount.deposit(amount);
        return `Chuyển ${amount} VNĐ thành công`;
    }
    getBalance() {
        return this.#blance;
    }
}
const bankaccount1 = new BankAccount ("A01", "alice", 500000);
const bankaccount2 = new BankAccount ("B01", "bob", 500000);
const bankaccount3 = new BankAccount ("C01", "charlie", 500000);
const hacker = {
    deposit(amount) {
        console.log("Đã nhận", amount);
    }
};
bankaccount1.transferTo(bankaccount2, Infinity);
console.log(bankaccount1.transferTo(bankaccount2, Infinity));
console.log(bankaccount1.getBalance());
console.log(bankaccount2.getBalance());