// Lista de usuarios en memoria (solo para ejemplo)
let users = [];

// Controlador para obtener todos los usuarios
exports.getAllUsers = (req, res) => {
    res.status(200).json(users);
};

// Controlador para crear un nuevo usuario
exports.createUser = (req, res) => {
    const { name, age } = req.body;

    if (!name || !age) {
        return res.status(400).json({ error: "Se requiere 'name' y 'age'" });
    }

    const newUser = { id: users.length + 1, name, age };
    users.push(newUser);

    res.status(201).json(newUser);
};

// Controlador para saludar
exports.saludar = (req, res) => {
    res.status(200).json({ mensaje: "¡Hola, bienvenido a nuestro servicio!" });
};
