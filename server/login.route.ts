import {Request, Response} from 'express';
import {authenticate} from "./db-data";




export function loginUser(req: Request, res: Response) {

  console.log("User login attempt ...");

  const {email, password} = req.body ?? {};

  if (typeof email !== 'string' || typeof password !== 'string') {
    res.sendStatus(400);
    return;
  }

  const user = authenticate(email, password);

  if (user) {
    res.status(200).json({email: user.email,pictureUrl: user.pictureUrl});
  }
  else {
    res.sendStatus(403);
  }

}
