let getdata = document.getElementById("getdata");
getdata.addEventListener("click",()=>{
    // alert(1)
    let xhr = new XMLHttpRequest();
    xhr.open("GET","https://fakestoreapi.com/products",true);
    xhr.onload = function(){
        xhr.onreadystatechange = function(){
            console.log("Ready state is" + xhr.readyState);
            
        }
        if(this.status === 200){
     let objectData = JSON.parse(this.responseText)
     console.log(objectData);
     let table_data = document.getElementById("table_data");
     data=`
     <thead class="table-dark">
    <tr>
      <th scope="col">Title</th>  
      <th scope="col">price</th>
      <th scope="col">image</th>
    </tr>
  </thead>
     `;
    
     for(value in objectData){
       data+=`<tr>
       <td>${objectData[value].title}</td>
        <td>${objectData[value].price}</td>
         <td>${objectData[value].description}</td>
         <td><img src='${objectData[value].image}'/></td>
       </tr>
       ` ;
     } 
     table_data.innerHTML = data;
        }
        else{
            console.log("Api link not accessable");
            
        }
    }
    xhr.send()
})
