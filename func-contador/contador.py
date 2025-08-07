def contadora(frase):
    contador = {}
    for palavra in frase:
        if palavra in contador:
            contador[palavra] += 1
        else:
            contador[palavra] = 1
    return contador

frase = input('digite uma frase:').lower().split()
print(contadora(frase))

        