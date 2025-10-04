var cardapios = [
  {
    photo: "img/frango-grelhado.png",
    name: "Frango Grelhado com Legumes",
    price: 22.90,
    active: false,
    quantity: 1
  },
  {
    photo: "img/strogonoff.png",
    name: "Strogonoff de Frango",
    price: 24.50,
    active: false,
    quantity: 1
  },
  {
    photo: "img/lasanha.png",
    name: "Lasanha à Bolonhesa",
    price: 27.90,
    active: false,
    quantity: 1
  },
  {
    photo: "img/salmao.png",
    name: "Salmão Grelhado com Arroz Integral",
    price: 34.00,
    active: false,
    quantity: 1
  },
  {
    photo: "img/feijoada.png",
    name: "Feijoada Completa",
    price: 29.90,
    active: false,
    quantity: 1
  },
];


// aqui estamos criando um objeto
const cardapioDigital = {

  data() {
    return {
      message: "Olá, seja bem vindo(a) ao nosso restaurante!",
      cardapios: window.cardapios
    }
  },

  methods: {
    // método (total) para calcular o total do pedido
    total: function () {
      let total = 0;
      // aqui acessamos o array de produtos usando this.cardapios e usamos o forEach para iterar sobre cada item
      // o item passado como parâmetro na função anônima referencia cada produto do array
      this.cardapios.forEach(function (item) {
        if (item.active) {
          total += item.price * item.quantity;
        }
      });
      return total.toFixed(2);
    }
  }
};

Vue.createApp(cardapioDigital).mount("#app");