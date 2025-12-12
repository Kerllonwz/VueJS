const { createApp } = Vue;

createApp({
    data() {
        return {
            number1: 0,
            number2: 0,
            operation: 'add'
        }
    },
    computed: {
        result() {
            const num1 = parseFloat(this.number1) || 0;
            const num2 = parseFloat(this.number2) || 0;

            switch(this.operation) {
                case 'add':
                    return num1 + num2;
                case 'subtract':
                    return num1 - num2;
                case 'multiply':
                    return num1 * num2;
                case 'divide':
                    if (num2 === 0) {
                        return 'Erro: Divisão por zero';
                    }
                    return num1 / num2;
                default:
                    return 0;
            }
        },
        formattedResult() {
            if (typeof this.result === 'string') {
                return this.result;
            }
            return this.result.toLocaleString('pt-BR', {
                minimumFractionDigits: 0,
                maximumFractionDigits: 2
            });
        }
    }
}).mount('#app');
