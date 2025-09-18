import { Router } from "express"
import { body, param } from "express-validator"
import { createProduct, deleteProduct, getProductById, getProducts, updateAvailability, updateProduct } from "./handlers/product"
import { handleInputErrors } from "./middleware"

const router = Router()
/**
 * @swagger
 * components:
 *      schemas:
 *          Producto:
 *              type: object
 *              properties:
 *                  id:
 *                      type: integer
 *                      description: El ID del producto
 *                      example: 1
 *                  name:
 *                      type: string
 *                      description: El nombre del producto
 *                      example: Monitor curvo de 49 pulgadas
 *                  price:
 *                      type: number
 *                      description: El precio del producto
 *                      example: 300
 *                  availability:
 *                      type: boolean
 *                      description: La disponibilidad del producto
 *                      example: true
 */

/**
 * @swagger
 * /api/products:
 *      get:
 *          summary: Obtiene una lista de productos
 *          tags:
 *              - Productos
 *          description: Devuelve una lista de productos
 *          responses:
 *              200:
 *                  description: Respuesta correcta
 *                  content:
 *                      application/json:
 *                          schema:
 *                              type: array
 *                              items:
 *                                  $ref: '#/components/schemas/Producto'
 */
router.get('/', getProducts)

/**
 * @swagger
 * /api/products/{id}:
 *      get:
 *          summary: Obtiene un producto por su Id
 *          tags:
 *              - Productos
 *          description: Retorna un producto basado en su Id único
 *          parameters:
 *            - in: path
 *              name: id
 *              description: El Id del producto que queremos obtener
 *              required: true
 *              schema:
 *                  type: integer
 *          responses:
 *              200:
 *                  description: Respuesta correcta
 *                  content:
 *                      application/json:
 *                          schema:
 *                              $ref: '#/components/schemas/Producto'
 * 
 *              404:
 *                  description: Producto no encontrado
 * 
 *              400:
 *                  description: Id no válido
 */

router.get('/:id',
    param('id').isInt().withMessage('ID no válido'),
    handleInputErrors,
    getProductById)

/**
 * @swagger
 * /api/products:
 *      post:
 *          summary: Crea un nuevo producto
 *          tags:
 *              - Productos
 *          description: Agrega un nuevo registro a la Base de Datos
 *          requestBody:
 *              required: true
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: object
 *                          properties:
 *                              name:
 *                                  type: string
 *                                  example: "Monitor curvo de 30 pulgadas"
 *                              price:
 *                                  type: number
 *                                  example: 299
 *          responses:
 *              201:
 *                  description: Producto creado correctamente
 *                  content:
 *                      application/json:
 *                          schema:
 *                              $ref: '#/components/schemas/Producto'
 *              400:
 *                  description: Bad Request - Datos inválidos
 */


router.post('/',
    // Validación
    body('name')
        .notEmpty().withMessage('El nombre del producto no puede ir vacío'),

    body('price')
        .isNumeric().withMessage('Valor no válido')
        .notEmpty().withMessage('El precio del producto no puede ir vacío')
        .custom( value => value > 0).withMessage('Precio no válido'),
    handleInputErrors,
    createProduct
)

/**
 * @swagger
 * /api/products/{id}:
 *      put:
 *          summary: Actualiza un producto seleccionado por el usuario
 *          tags:
 *              - Productos
 *          description: Retorna un producto actualizado
 *          parameters:
 *            - in: path
 *              name: id
 *              description: El Id del producto que queremos obtener
 *              required: true
 *              schema:
 *                  type: integer
 *          requestBody:
 *              required: true
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: object
 *                          properties:
 *                              name:
 *                                  type: string
 *                                  example: "Monitor curvo de 30 pulgadas"
 *                              price:
 *                                  type: number
 *                                  example: 299
 *                              availability:
 *                                  type: boolean
 *                                  example: true
 *          responses:
 *              200:
 *                  description: Respuesta correcta
 *                  content:
 *                      application/json:
 *                          schema:
 *                              $ref: '#/components/schemas/Producto'
 * 
 *              404:
 *                  description: Producto no encontrado
 * 
 *              400:
 *                  description: Id no válido o datos inválidos
 * 
 * 
 * 
 */

router.put('/:id',
    // Validación
    body('name')
        .notEmpty().withMessage('El nombre del producto no puede ir vacío'),

    body('price')
        .isNumeric().withMessage('Valor no válido')
        .notEmpty().withMessage('El precio del producto no puede ir vacío')
        .custom( value => value > 0).withMessage('Precio no válido'),

    body('availability')
        .isBoolean().withMessage('Valor para disponibilidad no válido'),
    param('id').isInt().withMessage('ID no válido'),
    handleInputErrors,
    updateProduct
)

/**
 * @swagger
 * /api/products/{id}:
 *      patch:
 *          summary: Actualiza la disponibilidad del producto
 *          tags:
 *              - Productos
 *          description: Retorna la disponibilidad actualizada
 *          parameters:
 *            - in: path
 *              name: id
 *              description: El Id del producto que queremos obtener
 *              required: true
 *              schema:
 *                  type: integer
 *          responses:
 *              200:
 *                  description: Respuesta correcta
 *                  content:
 *                      application/json:
 *                          schema:
 *                              $ref: '#/components/schemas/Producto'
 * 
 *              404:
 *                  description: Producto no encontrado
 * 
 *              400:
 *                  description: Id no válido
 */

router.patch('/:id',
    param('id').isInt().withMessage('ID no válido'),
    handleInputErrors,
    updateAvailability
)

/**
 * @swagger
 * /api/products/{id}:
 *      delete:
 *          summary: Elimina un producto de la Base de Datos
 *          tags:
 *              - Productos
 *          description: Elimina un producto seleccionado por el usuario
 *          parameters:
 *            - in: path
 *              name: id
 *              description: El Id del producto a eliminar
 *              required: true
 *              schema:
 *                  type: integer
 *          responses:
 *              200:
 *                  description: Respuesta correcta
 *                  content:
 *                      application/json:
 *                          schema:
 *                              type: string
 *                              value: 'Producto eliminado'
 * 
 *              404:
 *                  description: Producto no encontrado
 * 
 *              400:
 *                  description: Id no válido
 */

router.delete('/:id',
    param('id').isInt().withMessage('ID no válido'),
    handleInputErrors,
    deleteProduct
)

export default router