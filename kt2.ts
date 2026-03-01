//Типы
type Currency = "RUB";
type Money = {amount: number; currency: Currency}
type InvoiceStatus = "draft"|"issued"|"paid"|"void"

interface Billable{
    title: string;
    total(): Money;
}

abstract class InvoiceLine implements Billable{
    public readonly title: string;

    protected constructor(title: string, protected readonly qty: number){
        this.title = title
    }

    protected abstract uniPrice(): Money

    public total(): Money {
        const price = this.uniPrice()
        return {amount: price.amount * this.qty, currency: price.currency}
    }
}

class LaborLine extends InvoiceLine {
    constructor(title: string, qtyHours: number, private readonly rubPerHour: number){
        super(title, qtyHours)
    }
    protected uniPrice(): Money{
        return {amount: this.rubPerHour, currency: "RUB"}
    }
}

class Invoice{
    private status: InvoiceStatus = "draft"
    public customerType: "individual" | "company"; 

    constructor(public readonly id: string, private readonly lines: Billable[], customerType: "individual" | "company"){
        this.customerType = customerType; 
    }

    public issue(): void{
        if (this.status !== "draft") throw new Error("Can issue only from draft")
        this.status = "issued"
    }

    public markPaid(): void{
        if(this.status !== "issued") throw new Error("Can pay only issue Invoice")
        this.status = "paid"
    }

    public getStatus(): InvoiceStatus{
        return this.status
    }

    public getLines(): readonly Billable[]{
        return this.lines
    }

    public getCustomerType(): "individual" | "company" { // геттер для типа клиента
        return this.customerType;
    }
}

class InvoiceCalc {
    public sum(lines: readonly Billable[]): Money{
        return lines.reduce(
            (acc, line) => ({amount: acc.amount + line.total().amount, currency: "RUB"}),
        {amount: 0, currency: "RUB"})
    }
}

type PaymentResult =
    | {ok:true; paidAt: string; method: string}
    | {ok: false; reason: "declined" | "network_error"; method: string};

interface PaymentMethod {
    methodName: string
    pay(invoice: Invoice, amount: Money): PaymentResult
}

class CashPayment implements PaymentMethod{
    public readonly methodName = "cash";

    pay(invoice: Invoice, amount: Money): PaymentResult{
        if(invoice.getStatus() !== "issued") return {ok: false, reason: "declined", method: this.methodName};
        return {ok:true, paidAt: new Date().toISOString(), method: this.methodName}
    }
}

class BankTransferPayment implements PaymentMethod {
    public readonly methodName = "bank_transfer";

    pay(invoice: Invoice, amount: Money): PaymentResult {
      
        if (invoice.getCustomerType() !== "company") {
            return {ok: false, reason: "declined", method: this.methodName}; // отказываем физлицам!
        }

        if (invoice.getStatus() !== "issued") {
            return {ok: false, reason: "declined", method: this.methodName};
        }

  
        return {ok: true, paidAt: new Date().toISOString(), method: this.methodName};
    }
}

async function demo(){
    const Lines = [
        new LaborLine("Диагностика", 2, 1500),
        new LaborLine("Монтаж", 12, 4000),
        new LaborLine("Выравнивание", 5, 3500),
        new LaborLine("Подготовка", 1, 1000),
    ];

  
    const invoice = new Invoice("INV-2026-0001", Lines, "company");

    invoice.issue(); 

    const calc = new InvoiceCalc();
    const total = calc.sum(invoice.getLines());
    console.log(`Общая сумма: ${total.amount} ${total.currency}`);

    const bankTransfer = new BankTransferPayment();

    const result = bankTransfer.pay(invoice, total);
    console.
    log(`Результат оплаты:`, result);

    return invoice;
}

demo().then(invoice => {
    console.log('создан:', invoice);
});