function logar(){
    let email = document.getElementById('Email').value;
    let senha = document.getElementById('Password').value;
    if(email === "" || senha === ""){
        alert("campo em branco");
    }else{
        if(email === "jose@gmail.com" && senha === "123"){
           
            window.location.href="../www/admin.html";
            alert("Login realizado com Sucesso!!!");

        }
        if(email != "jose@gmail.com"){
            alert("Email incorreto!!!");
        }
        if(senha != "123"){
            alert("Senha incorreta!!!");
        }
    }
}