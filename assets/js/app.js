const cl =console.log;

function snackBar(msg,icon) {
    Swal.fire({
        title : msg, 
        icon : icon,
        timer : 3000
    })   
}


 //API Call :: Asyns :: Non-Blocking
function hrCall(){
    const promise = new Promise((resolve,reject) =>{
        setTimeout (() =>{
            let success = Math.random() >= .2;
            if (success){
                let data =`Candidate is shortlisted for 1st round`;
                resolve(data)
            }else{
                let err =`Looking for candidate`;
                reject(err)
            }
        },1000)
    })
    return promise
}


//API Call :: Asyns :: Non-Blocking
function firstRound(){
    const promise = new Promise((resolve,reject) =>{
        setTimeout (() =>{
            let success = Math.random() >= .2;
            if (success){
                let data =`Candidate is shortlisted for 2nd round`;
                resolve(data)
            }else{
                let err =`candidaate is verry poor in basics`;
                reject(err)
            }
        },900)
    })
    return promise
}


//API Call :: Asyns :: Non-Blocking
function secoundRound(){
    return new Promise((resolve,reject) =>{
        setTimeout (() =>{
            let success = Math.random() >= .2;
            if (success){
                let data =`Candidate is shortlisted for 3rd round`;
                resolve(data)
            }else{
                let err =`candidaate is not able to write code.`;
                reject(err)
            }
        },800)
    })
     
}



//API Call :: Asyns :: Non-Blocking
function thirdRound(){
    return new Promise((resolve,reject) =>{
        setTimeout (() =>{
            let success = Math.random() >= .2;
            if (success){
                let data =`Candidate is selected for given profile`;
                resolve(data)
            }else{
                let err =`candidaate is not able to his / her per project.`;
                reject(err)
            }
        },600)
    })
     
}


hrCall()
    .then (res => {
        cl (res);
        return firstRound()
    })
    .then (res => {
        cl(res)
        return secoundRound()
    })
    .then (res => {
        cl(res)
        return thirdRound()
    })
    .then(res => {
        snacBbar(res , 'success')
    })
    .catch (err =>{
        snackBar (err , 'error')
    })











