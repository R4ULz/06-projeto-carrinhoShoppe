//quais ações meu carrinho pode fazer?


//CASOS DE USO
//✅adicionar item
async function addItem(userCart, item){
    userCart.push(item)
}

//✅calcular valor total
async function calculateTotal(userCart){
    console.log('\n Shopee cart total is:')
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0)
    console.log(`Total: R$ ${result.toFixed(2)}`)
}

//✅deletar item
async function deleteItem(userCart, name){
    const index = userCart.findIndex((item) => item.name === name)

    if(index !== -1){
        userCart.splice(index, 1)
    }
}

//✅remover item
async function removeItem(userCart, item){
    // //transforma o indice visual no indice do backends
    // const deleteIndex = index - 1

    // //verifica se o index é maior que zero e menor que o tamanho do carrinho
    // if(index >= 0 && index < userCart.length){
    //     userCart.splice(deleteIndex, 1)
    // 

    //1. encontrar o indice do item
    const indexFound = userCart.findIndex((p) => p.name === item.name)

    //2. verificar se o item existe
    if(indexFound == -1){
        console.log(`Item ${item.name} not found in the cart.`)
        return
    }

    //3. item > 1 subtrair um item, 
    if(userCart[indexFound].quantity > 1){
        userCart[indexFound].quantity -= 1
        return
    }

    //4. caso item = 1 deletar item
    if(userCart[indexFound].quantity === 1){
        userCart.splice(indexFound, 1)
        return
    }

}
//✅listar carrinho
async function displayCart(userCart){
    console.log('\n Shopee cart list:')
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price.toFixed(2)} | ${item.quantity} | SubTotal = R$ ${item.subtotal().toFixed(2)}`)
    })
}

export {
    addItem,
    calculateTotal,
    deleteItem,
    removeItem,
    displayCart
}
