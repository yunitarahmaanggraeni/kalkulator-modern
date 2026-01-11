class Calculator {
  constructor(previousOperandTextElement, currentOperandTextElement) {
    this.previousOperandTextElement = previousOperandTextElement;
    this.currentOperandTextElement = currentOperandTextElement;
    this.clear();
  }

  // Fungsi Reset (AC)
  clear() {
    this.currentOperand = "0";
    this.previousOperand = "";
    this.operation = undefined;
  }

  // Fungsi Hapus Satu Karakter (DEL)
  delete() {
    if (this.currentOperand === "0") return;

    this.currentOperand = this.currentOperand.toString().slice(0, -1);

    // Jika kosong setelah dihapus, kembalikan ke '0'
    if (this.currentOperand === "" || this.currentOperand === "-") {
      this.currentOperand = "0";
    }
  }

  // Menambah Angka ke Layar
  appendNumber(number) {
    // Mencegah input titik desimal lebih dari satu
    if (number === "." && this.currentOperand.includes(".")) return;

    // Handling angka 0 di awal
    if (this.currentOperand === "0" && number !== ".") {
      this.currentOperand = number.toString();
    } else {
      this.currentOperand = this.currentOperand.toString() + number.toString();
    }
  }

  // Memilih Operator (+ - x /)
  chooseOperation(operation) {
    if (this.currentOperand === "") return;

    // Jika ada operasi sebelumnya yang belum di-equals, hitung dulu
    if (this.previousOperand !== "") {
      this.compute();
    }

    this.operation = operation;
    this.previousOperand = this.currentOperand;
    this.currentOperand = "";
  }

  // Logika Perhitungan Utama
  compute() {
    let computation;
    const prev = parseFloat(this.previousOperand);
    const current = parseFloat(this.currentOperand);

    if (isNaN(prev) || isNaN(current)) return;

    switch (this.operation) {
      case "+":
        computation = prev + current;
        break;
      case "−":
        computation = prev - current;
        break;
      case "×":
        computation = prev * current;
        break;
      case "÷":
        if (current === 0) {
          alert("Error: Tidak bisa membagi dengan nol");
          this.clear();
          return;
        }
        computation = prev / current;
        break;
      default:
        return;
    }

    // Membatasi desimal panjang jika hasilnya bukan bilangan bulat
    // Math.round trick untuk menghindari floating point error javascript (ex: 0.1 + 0.2)
    this.currentOperand = Math.round(computation * 100000000) / 100000000;
    this.operation = undefined;
    this.previousOperand = "";
  }

  // Mempercantik Tampilan Angka (Format Ribuan)
  getDisplayNumber(number) {
    const stringNumber = number.toString();
    const integerDigits = parseFloat(stringNumber.split(".")[0]);
    const decimalDigits = stringNumber.split(".")[1];

    let integerDisplay;
    if (isNaN(integerDigits)) {
      integerDisplay = "";
    } else {
      // Format Indonesia/German (1.000) atau US (1,000)
      // Disini pakai 'en' agar koma jadi pemisah ribuan standar programming
      integerDisplay = integerDigits.toLocaleString("en", {
        maximumFractionDigits: 0,
      });
    }

    if (decimalDigits != null) {
      return `${integerDisplay}.${decimalDigits}`;
    } else {
      return integerDisplay;
    }
  }

  // Update Tampilan UI
  updateDisplay() {
    this.currentOperandTextElement.innerText = this.getDisplayNumber(
      this.currentOperand
    );

    if (this.operation != null) {
      this.previousOperandTextElement.innerText = `${this.getDisplayNumber(
        this.previousOperand
      )} ${this.operation}`;
    } else {
      this.previousOperandTextElement.innerText = "";
    }
  }
}

// --- Inisialisasi Elemen DOM ---
const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operation]");
const equalsButton = document.querySelector('[data-action="compute"]');
const deleteButton = document.querySelector('[data-action="delete"]');
const allClearButton = document.querySelector('[data-action="clear"]');
const previousOperandTextElement = document.querySelector(
  "[data-previous-operand]"
);
const currentOperandTextElement = document.querySelector(
  "[data-current-operand]"
);

// Membuat Objek Kalkulator
const calculator = new Calculator(
  previousOperandTextElement,
  currentOperandTextElement
);

// Event Listeners (Menangkap Klik User)
numberButtons.forEach((button) => {
  button.addEventListener("click", () => {
    calculator.appendNumber(button.innerText);
    calculator.updateDisplay();
  });
});

operationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    calculator.chooseOperation(button.innerText);
    calculator.updateDisplay();
  });
});

equalsButton.addEventListener("click", () => {
  calculator.compute();
  calculator.updateDisplay();
});

allClearButton.addEventListener("click", () => {
  calculator.clear();
  calculator.updateDisplay();
});

deleteButton.addEventListener("click", () => {
  calculator.delete();
  calculator.updateDisplay();
});
