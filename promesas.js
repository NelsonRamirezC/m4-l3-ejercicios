function getData(){
    return new Promise((resolve, reject) => {

        setTimeout(()=> {
            // return reject("Algo salió mal.");
            return resolve("Todo ok!");
        }, 2000);

    });
};


getData()
    .then(response => {
    console.log(response);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Promesa finalizada.")
    });

console.log("resto del programa.");
