var productNameInput = document.getElementById('productName')
var productPriceInput = document.getElementById('productPrice')
var productCategoryInput = document.getElementById('productCategory')
var productDescriptionInput = document.getElementById('productDescription')
var productImageInput = document.getElementById('productImage')
var searchProductInput = document.getElementById('searchProduct')


var productList = []
if(localStorage.getItem('productList')!=null){
    productList = JSON.parse(localStorage.getItem('productList'))
    display()

}

function addProduct(){
    if(validateName()){
    var imgName = productImageInput.files[0]? productImageInput.files[0]?.name:'WhatsApp-Image1.jpg';
    var product ={
        name : productNameInput.value,
        price: productPriceInput.value,
        category :productCategoryInput.value,
        description:productDescriptionInput.value,
        image:`../imgs/${imgName}`
    };
    productList.push(product)
    localStorage.setItem('productList' , JSON.stringify(productList))
    display()
    clear()
    }
    
    
}

function clear(){
    productNameInput.value='';
    productPriceInput.value='';
    productCategoryInput.value='';
    productDescriptionInput.value='';
    productImageInput.value='';
}

function display(){
    var box = ''
    for(  var i = 0 ; i<productList.length    ;   i++){
        box+=`
        <div class="col-md-4 ">
            <div class="card shadow" style="width: 18rem;">
            <img src="${productList[i].image}" class="card-img-top" alt="...">
                <div class="card-body">
                    <span class="bg-info w-25 border border-1 rounded text-white">index:${i}</span>
                <h5 class="card-title">Product Name:${productList[i].name} </h5>
                <p class="card-text">Price:${productList[i].price}</p>
                <p class="card-text">Category:${productList[i].category} </p>
                <p class="card-text">Description:${productList[i].description} </p>
                <div class="d-flex justify-content-between align-items-center">
                <button  type="button" class="btn btn-warning" " >Update</button>
                <button onclick="deleteProduct(${i})" type="button" class="btn btn-danger">Delete</button>
                </div>
                </div>
        </div>
        </div>
        `
    }

    document.getElementById('rowData').innerHTML=box
}

function deleteProduct(index){
    productList.splice( index ,1 )
    localStorage.setItem('productList',JSON.stringify(productList))
    display()

}

function searchProd(){
    var searchValue =searchProductInput.value
    var box = ''
    for(  var i = 0 ; i<productList.length    ;   i++){
        if(productList[i].name.toLowerCase().includes(searchValue.toLowerCase())){
            box+=`
        <div class="col-md-4 ">
            <div class="card shadow" style="width: 18rem;">
            <img src="${productList[i].image}" class="card-img-top" alt="...">
                <div class="card-body">
                    <span class="bg-info w-25 border border-1 rounded text-white">index:${i}</span>
                <h5 class="card-title">Product Name:${productList[i].name} </h5>
                <p class="card-text">Price:${productList[i].price}</p>
                <p class="card-text">Category:${productList[i].category} </p>
                <p class="card-text">Description:${productList[i].description} </p>
                <div class="d-flex justify-content-between align-items-center">
                <button  type="button" class="btn btn-warning" " >Update</button>
                <button onclick="deleteProduct(${i})" type="button" class="btn btn-danger">Delete</button>
                </div>
                </div>
        </div>
        </div>
        `
        }
    }
    document.getElementById('rowData').innerHTML=box
}

function validateName(){
    var alertMsg =document.getElementById('alertMsg')
    var regex = /^[A-Z][a-z]{2,10}$/
    if(regex.test(productNameInput.value)){
        productNameInput.classList.remove('is-invalid')
        productNameInput.classList.add('is-valid')
        alertMsg.classList.add('d-none')
        return true

    }
    else{
        productNameInput.classList.remove('is-valid')
        productNameInput.classList.add('is-invalid')
        alertMsg.classList.remove('d-none')
        return false

    }
}