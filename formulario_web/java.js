var botaoAdicionar = document.querySelector("#btAdicionar");

botaoAdicionar.addEventListener("click", function(e){
    e.preventDefault();

   let nome = document.getElementById("nome").value;
   let peso = document.getElementById("peso").value;
   let altura = document.getElementById("altura").value;
   let gordura = document.getElementById("gordura").value;

   let imc = Math.round(peso / (altura*altura));
   
   /*cria e preenche as linhas */ 
   let novaLinha = document.createElement("tr");
   let celula1 = document.createElement("td");
   celula1.innerHTML=nome;
   let celula2 = document.createElement("td");
   celula2.innerHTML=peso;
   let celula3 = document.createElement("td");
   celula3.innerHTML=altura;
   let celula4 = document.createElement("td");
   celula4.innerHTML=gordura;
   let celula5 = document.createElement("td");
   celula5.innerHTML=imc;
/* incorporação das linhas */ 
   novaLinha.appendChild(celula1);
   novaLinha.appendChild(celula2);
   novaLinha.appendChild(celula3);
   novaLinha.appendChild(celula4);
   novaLinha.appendChild(celula5);

   document.getElementById("ze").append(novaLinha);

})