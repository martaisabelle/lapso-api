// Aula 17: documentação Swagger
// Aula 18: rotas de autenticação
import { Router } from 'express';
import AuthController from '../controllers/auth.controller.js';

import { registerValidator, loginValidator } from '../validators/auth.validator.js';
import { handleValidationErrors } from '../middlewares/validation.middleware.js';

const router = Router();

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Registra um novo usuário
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nome, email, senha]
 *             properties:
 *               nome:
 *                 type: string
 *                 example: Usuario Lapso
 *               email:
 *                 type: string
 *                 example: usuario@example.com
 *               senha:
 *                 type: string
 *                 example: SuaSenhaSegura123
 *     responses:
 *       201:
 *         description: Usuário criado com sucesso
 *       400:
 *         description: Dados inválidos
 *       409:
 *         description: Email já cadastrado
 */
router.post('/register', registerValidator, handleValidationErrors, AuthController.register);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Realiza login e retorna token JWT
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, senha]
 *             properties:
 *               email:
 *                 type: string
 *                 example: usuario@example.com
 *               senha:
 *                 type: string
 *                 example: SuaSenhaSegura123
 *     responses:
 *       200:
 *         description: Login realizado com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Credenciais inválidas
 */
router.post('/login', loginValidator, handleValidationErrors, AuthController.login);

export default router;