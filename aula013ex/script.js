alert("Olá")

function verificar(){
    var data = new Date()
    var ano = data.getFullYear()
    var fAno = document.getElementById('txtano')
    var res = document.querySelector('div#res')
    if (fAno.value.length == 0 || Number(fAno.value) > ano){
        window.alert('[ERRO] Verifique os dados e tente novamente')
    }
    else {
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fAno.value)
        var genero = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')
        if(fsex[0].checked){
            genero = 'homem' 
            if (idade >= 0 && idade < 10){
                //criança
                img.setAttribute('src', 'bebehomem.png')
            }else if (idade < 21){
                //jovem
                img.setAttribute('src', 'jovemhomem.png')
            } else if (idade < 50){
                //adulto
                img.setAttribute('src', 'adultohomem.png')
            }else {
                //idoso
                img.setAttribute('src', 'idosohomem.png')
            }
        }else if(fsex[1].checked){
            genero = 'mulher'
            if (idade >= 0 && idade < 10){
                //criança
                img.setAttribute('src', 'bebemulher.png')
            }else if (idade < 21){
                //jovem
                img.setAttribute('src', 'jovemmulher.png')
            } else if (idade < 50){
                //adulto
                img.setAttribute('src', 'adultamulher.png')
            }else{
                //idoso
                img.setAttribute('src', 'idosamulher.png')

            }
        }
        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${genero} com ${idade} anos`
        res.appendChild(img)
    }
}