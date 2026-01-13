import express from "express";

const authRouter = express.Router();

/**
 * @openapi
 * /login:
 *  post:
 *      description: Logs in a user with their credentials.
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                username:
 *                  type: string
 *                password:
 *                  type: string
 *      responses:
 *        200:
 *          description: Successful login
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                          id:
 *                              type: string
 *                          username:
 *                              type: string
 *                          token:
 *                              type: string
 *                          expires_at:
 *                              type: string
 *                              format: date-time
 *        401:
 *          description: Unauthorized
 *
 */
authRouter.post("/login", (req, res) => {
  throw Error("Not implemented. Should use grpc client to auth service");
});

/**
 * @openapi
 * /register:
 *  post:
 *     description: Registers a new user.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: User created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 username:
 *                   type: string
 *       400:
 *         description: Bad request
 */
authRouter.post("/register", (req, res) => {
  throw Error("Not implemented. Should use grpc client to auth service");
});

authRouter.post("/logout", (req, res) => {
  throw Error("Not implemented. Should use grpc client to auth service");
});

export default authRouter;
