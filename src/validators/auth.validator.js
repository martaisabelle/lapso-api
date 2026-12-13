import { body } from 'express-validator';

export const registerValidator = [
  body('nome')
    .isString()
    .bail()
    .trim()
    .isLength({ min: 3 })
    .withMessage('Nome deve ter pelo menos 3 caracteres.'),

  body('email')
    .isEmail()
    .withMessage('Email invalido.')
    .normalizeEmail({ gmail_remove_dots: false, gmail_remove_subaddress: false, outlookdotcom_remove_subaddress: false, yahoo_remove_subaddress: false, icloud_remove_subaddress: false }),

  body('senha')
    .isString()
    .bail()
    .isLength({ min: 8 })
    .withMessage('Senha deve ter pelo menos 8 caracteres.')
    .custom(value => Buffer.byteLength(value, 'utf8') <= 72)
    .withMessage('Senha excede o limite permitido.')
];

export const loginValidator = [
  body('email')
    .isEmail()
    .withMessage('Email invalido.')
    .normalizeEmail({ gmail_remove_dots: false, gmail_remove_subaddress: false, outlookdotcom_remove_subaddress: false, yahoo_remove_subaddress: false, icloud_remove_subaddress: false }),

  body('senha')
    .isString()
    .bail()
    .notEmpty()
    .withMessage('Senha obrigatoria.')
];
