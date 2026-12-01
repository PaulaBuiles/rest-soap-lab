exports.MyService = {
    UserService: {
        UserPort: {
            GetUser: function (args, callback) {
                // Aquí se debe verificar que recibimos el argumento correcto
                console.log("Argumentos recibidos en GetUser:", args);

                const response = {
                    name: "Juan",
                    age: 30,
                };

                // Utiliza el callback para devolver la respuesta SOAP
                callback({
                    name: response.name,
                    age: response.age,
                });
            },
            CreateUser: function (args, callback) {
                // Aquí verificamos los argumentos recibidos para crear el usuario
                console.log("Argumentos recibidos en CreateUser:", args);

                if (!args.name || !args.age) {
                    callback({
                        status: "Error",
                        message: "Los argumentos 'name' y 'age' son obligatorios.",
                    });
                } else {
                    const response = {
                        status: "Usuario creado exitosamente",
                        id: Math.floor(Math.random() * 1000),
                    };

                    // Utiliza el callback para devolver la respuesta SOAP
                    callback({
                        status: response.status,
                        id: response.id,
                    });
                }
            },
        },
    },
};
