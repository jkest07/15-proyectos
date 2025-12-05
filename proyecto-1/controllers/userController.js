const FileManager = require('../utils/fileManager');

// Crear instancia del gestor de usuarios
const userManager = new FileManager('users.json');

class UserController {

    async getAllUsers(req, res, next) {
        try {
            const users = await userManager.leerDatos();
            res.json({
                success: true,
                count: users.length,
                data: users
            });
        } catch (error) {
            next(error);
        }
    }

    async getUserById(req, res, next) {
        try {
            const id = req.params.id;
            const user = await userManager.buscarPorId(id);

            if (!user) {
                const error = new Error('Usuario no encontrado');
                error.status = 404;
                throw error;
            }

            res.json({
                success: true,
                data: user
            });
        } catch (error) {
            next(error);
        }
    }

    async createUser(req, res, next) {
        try {
            const { name, email, password } = req.body;

            if (!name || !email || !password) {
                const error = new Error('Nombre, email y contraseña son requeridos');
                error.status = 400;
                throw error;
            }

            const users = await userManager.leerDatos();
            const existingUser = users.find(u => u.email === email);

            if (existingUser) {
                const error = new Error('El email ya está registrado');
                error.status = 400;
                throw error;
            }

            const newUser = await userManager.crear({ name, email, password });

            res.status(201).json({
                success: true,
                message: 'Usuario creado exitosamente',
                data: newUser
            });
        } catch (error) {
            next(error);
        }
    }

    async updateUser(req, res, next) {
        try {
            const id = req.params.id;
            const updates = req.body;

            delete updates.id;

            const updatedUser = await userManager.actualizar(id, updates);

            if (!updatedUser) {
                const error = new Error('Usuario no encontrado');
                error.status = 404;
                throw error;
            }

            res.json({
                success: true,
                message: 'Usuario actualizado exitosamente',
                data: updatedUser
            });
        } catch (error) {
            next(error);
        }
    }

    async deleteUser(req, res, next) {
        try {
            const id = req.params.id;
            const deleted = await userManager.eliminar(id);

            if (!deleted) {
                const error = new Error('Usuario no encontrado');
                error.status = 404;
                throw error;
            }

            res.json({
                success: true,
                message: 'Usuario eliminado exitosamente'
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new UserController();
