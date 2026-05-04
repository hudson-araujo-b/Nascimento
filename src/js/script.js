    // Definir imagem do signo
const imagensSignos = {
    "Áries": "aries.png",
    "Touro": "touro.png",
    "Gêmeos": "gemeos.png",
    "Câncer": "cancer.png",
    "Leão": "leao.png",
    "Virgem": "virgem.png",
    "Libra": "libra.png",
    "Escorpião": "escorpiao.png",
    "Sagitário": "sagitario.png",
    "Capricórnio": "capricornio.png",
    "Aquário": "aquario.png",
    "Peixes": "peixes.png",
    "Desconhecido": "indefinido.png"
};

// Lista de dias da semana
const diasSemana = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];

    document.getElementById('formularioNascimento').addEventListener('submit', function(calculo) {
    calculo.preventDefault();
    
    let diaValor = document.getElementById('dia').value;
    let mesValor = document.getElementById('mes').value;
    let anoValor = document.getElementById('ano').value;
    
    // Validação de campos vazios
    if (diaValor === '' || mesValor === '' || anoValor === '') {
        alert('Por favor, preencha todos os campos.');
        return;
    }
    
    // Converter para número
    let dia = parseInt(diaValor);
    let mes = parseInt(mesValor);
    let ano = parseInt(anoValor);
    
    // Validação de data existente
    let dataNascimento = new Date(ano, mes - 1, dia);
    if (dataNascimento.getFullYear() !== ano || 
        dataNascimento.getMonth() !== mes - 1 || 
        dataNascimento.getDate() !== dia) {
        alert('A data informada não existe. Verifique o dia para o mês selecionado.');
        document.getElementById('dia').focus();
        return;
    }
    
    // Se passou em todas as validações, calcular
    let hoje = new Date();
    let idade = hoje.getFullYear() - ano;
    
    if (hoje.getMonth() < mes - 1 || (hoje.getMonth() === mes - 1 && hoje.getDate() < dia)) {
        idade--;
    }
    
    // Calcular signo
    let signo = obterSigno(dia, mes);
    
    // Obter dia da semana
    let diaSemanaIndex = dataNascimento.getDay();
    let diaSemanaTexto = diasSemana[diaSemanaIndex];
    
    // Exibir imagem
    let imagem = imagensSignos[signo] || "indefinido.png";
    document.getElementById('imagemSigno').src = `./src/assets/img/${imagem}`;
    
    // Exibir resultados
    document.getElementById('idade').value = idade;
    document.getElementById('signo').value = signo;
    document.getElementById('diaSemana').value = diaSemanaTexto;
});

function obterSigno(dia, mes) {
    if ((mes === 3 && dia >= 21) || (mes === 4 && dia <= 19)) return "Áries";
    if ((mes === 4 && dia >= 20) || (mes === 5 && dia <= 20)) return "Touro";
    if ((mes === 5 && dia >= 21) || (mes === 6 && dia <= 20)) return "Gêmeos";
    if ((mes === 6 && dia >= 21) || (mes === 7 && dia <= 22)) return "Câncer";
    if ((mes === 7 && dia >= 23) || (mes === 8 && dia <= 22)) return "Leão";
    if ((mes === 8 && dia >= 23) || (mes === 9 && dia <= 22)) return "Virgem";
    if ((mes === 9 && dia >= 23) || (mes === 10 && dia <= 22)) return "Libra";
    if ((mes === 10 && dia >= 23) || (mes === 11 && dia <= 21)) return "Escorpião";
    if ((mes === 11 && dia >= 22) || (mes === 12 && dia <= 21)) return "Sagitário";
    if ((mes === 12 && dia >= 22) || (mes === 1 && dia <= 19)) return "Capricórnio";
    if ((mes === 1 && dia >= 20) || (mes === 2 && dia <= 18)) return "Aquário";
    if ((mes === 2 && dia >= 19) || (mes === 3 && dia <= 20)) return "Peixes";
    return "Desconhecido";
}